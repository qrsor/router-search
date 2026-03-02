import path from 'path';
import { fileURLToPath } from 'url';
import { parseRoutersFromCSV } from './utils/csvParser.js';
import { ProgressTracker } from './utils/progressTracker.js';
import {
  generateHTMLTable,
  generateCSV,
  generateJSON,
  RouterResult,
} from './result-export/exportResults.js';
import { getConfig, applyLimit, formatLimitInfo, formatProviderInfo } from './utils/config.js';
import {
  loadExistingResults,
  filterScrapedItems,
  getResumeInfo,
  loadExistingResultsArray,
  mergeResults,
} from './utils/resume.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CSV_PATH = path.join(__dirname, '..', 'OpenWrt_ToH_filtered.csv');
const OUTPUT_DIR = path.join(__dirname, '..', 'output');

// Demo data for testing without actual scraping
const DEMO_DATA: RouterResult[] = [
  {
    routerName: 'ASUS RT-AX59U',
    lowestPrice: '249.99',
    lowestSource: 'Allegro',
    lowestLink: 'https://allegro.pl/example1',
    allegroPrice: '249.99',
    olxPrice: '289.99',
  },
  {
    routerName: 'TP-Link Archer AX80',
    lowestPrice: '199.99',
    lowestSource: 'OLX',
    lowestLink: 'https://olx.pl/example1',
    allegroPrice: '229.99',
    olxPrice: '199.99',
  },
  {
    routerName: 'Linksys E8450',
    lowestPrice: '379.99',
    lowestSource: 'Allegro',
    lowestLink: 'https://allegro.pl/example2',
    allegroPrice: '379.99',
    olxPrice: '399.99',
  },
  {
    routerName: 'NETGEAR RAX120',
    lowestPrice: '649.99',
    lowestSource: 'Allegro',
    lowestLink: 'https://allegro.pl/example3',
    allegroPrice: '649.99',
    olxPrice: 'N/A',
  },
  {
    routerName: 'GL.iNet GL-MT3000',
    lowestPrice: 'N/A',
    lowestSource: '',
    lowestLink: '',
    allegroPrice: 'N/A',
    olxPrice: 'N/A',
  },
];

async function main(): Promise<void> {
  const config = getConfig();

  console.log('🚀 Router Price Scraper - DEMO MODE\n');
  console.log('⚠️  This is a demo showing progress tracking capabilities.');
  console.log('📝 Real scraping would query Allegro.pl and OLX.pl\n');

  // Step 1: Parse CSV
  console.log('📖 Reading CSV file...');
  const routers = await parseRoutersFromCSV(CSV_PATH);
  console.log(`✓ Found ${routers.length} unique routers`);

  // Step 1.5: Apply limit if specified
  let demoData = applyLimit(DEMO_DATA, config.limit);
  console.log(`${formatLimitInfo(demoData.length, config.limit)}`);
  console.log(`${formatProviderInfo(config.providers)}`);

  // Step 1.6: Load existing results and resume if enabled
  const resultsPath = path.join(OUTPUT_DIR, 'router-prices.json');
  const scrapedRouters = config.resume ? loadExistingResults(resultsPath) : new Set<string>();
  const totalBefore = demoData.length;
  demoData = filterScrapedItems(demoData, scrapedRouters);
  console.log(`${getResumeInfo(scrapedRouters.size, totalBefore, config.resume)}\n`);

  // Step 2: Initialize progress tracker
  const progress = new ProgressTracker(demoData.length, OUTPUT_DIR);

  // Step 3: Simulate scraping with demo data
  const results: RouterResult[] = [];

  for (const demoItem of demoData) {
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000));

    results.push(demoItem);

    const status = demoItem.lowestPrice !== 'N/A' ? 'success' : 'notfound';
    progress.updateProgress(demoItem.routerName, status);
  }

  // Step 4: Complete and log summary
  const summary = progress.complete();
  console.log('\n📊 Export Results:');

  // Step 4.5: Merge with existing results if resume was enabled
  let finalResults = results;
  if (config.resume && scrapedRouters.size > 0) {
    const existingResults = loadExistingResultsArray<RouterResult>(resultsPath);
    finalResults = mergeResults(existingResults, results);
    console.log(
      `Merged ${results.length} new results with ${existingResults.length} existing results (total: ${finalResults.length})`
    );
  }

  // Step 5: Generate reports
  const htmlPath = generateHTMLTable(finalResults, OUTPUT_DIR);
  const csvPath = generateCSV(finalResults, OUTPUT_DIR);
  const jsonPath = generateJSON(finalResults, OUTPUT_DIR);

  console.log('\n✅ Demo Complete!');
  console.log(`📁 Output folder: ${OUTPUT_DIR}`);
  console.log(`📊 Reports generated:`);
  console.log(`  - HTML: ${path.basename(htmlPath)}`);
  if (csvPath) console.log(`  - CSV: ${path.basename(csvPath)}`);
  console.log(`  - JSON: ${path.basename(jsonPath)}`);
  console.log(`  - Log: scraping-progress.log`);
  console.log(`\nTo view HTML report, open: ${htmlPath}`);
  console.log('\nTo run real scraping, use: npm start');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
