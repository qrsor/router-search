import path from 'path';
import { fileURLToPath } from 'url';
import { parseRoutersFromCSV } from './utils/csvParser.js';
import { scrapeAllegro, delay as allegroDelay } from './scrapers/allegroScraper.js';
import { scrapeOLX, delay as olxDelay } from './scrapers/olxScraper.js';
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
  filterScrapedRouters,
  getResumeInfo,
  loadExistingResultsArray,
  mergeResults,
} from './utils/resume.js';
import type { PriceResult as AllegroPriceResult } from './scrapers/allegroScraper.js';
import type { PriceResult as OLXPriceResult } from './scrapers/olxScraper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CSV_PATH = path.join(__dirname, '..', 'OpenWrt_ToH_filtered.csv');
const OUTPUT_DIR = path.join(__dirname, '..', 'output');

async function main(): Promise<void> {
  const config = getConfig();

  console.log('🚀 Starting Router Price Scraper...\n');

  // Step 1: Parse CSV
  console.log('📖 Reading CSV file...');
  let routers = await parseRoutersFromCSV(CSV_PATH);
  console.log(`✓ Found ${routers.length} unique routers`);

  // Step 1.5: Apply limit if specified
  routers = applyLimit(routers, config.limit);
  console.log(`${formatLimitInfo(routers.length, config.limit)}`);
  console.log(`${formatProviderInfo(config.providers)}`);

  // Step 1.6: Load existing results and resume if enabled
  const resultsPath = path.join(OUTPUT_DIR, 'router-prices.json');
  const scrapedRouters = config.resume ? loadExistingResults(resultsPath) : new Set<string>();
  const totalBefore = routers.length;
  routers = filterScrapedRouters<typeof routers[0]>(routers, scrapedRouters);
  console.log(`${getResumeInfo(scrapedRouters.size, totalBefore, config.resume)}\n`);

  // Step 2: Initialize progress tracker
  const progress = new ProgressTracker(routers.length, OUTPUT_DIR);

  // Step 3: Scrape prices
  const results: RouterResult[] = [];
  const seenRouters = new Set<string>();

  for (const router of routers) {
    const routerKey = `${router.brand}|${router.model}`;

    // Skip if we already scraped this exact model
    if (seenRouters.has(routerKey)) {
      progress.updateProgress(router.name, 'processing');
      continue;
    }
    seenRouters.add(routerKey);

    progress.updateProgress(router.name, 'processing');

    try {
      // Scrape only enabled providers
      let allegroResults: AllegroPriceResult[] = [];
      let olxResults: OLXPriceResult[] = [];

      if (config.providers.includes('allegro')) {
        allegroResults = await scrapeAllegro(router.name);
        await allegroDelay(3000 + Math.random() * 2000); // Increased delay: 3-5 seconds
      }

      if (config.providers.includes('olx')) {
        olxResults = await scrapeOLX(router.name);
        await olxDelay(2000 + Math.random() * 1000);
      }

      // Find lowest prices
      let lowestPrice = 'N/A';
      let lowestSource = '';
      let lowestLink = '';
      let allegroPrice = 'N/A';
      let olxPrice = 'N/A';

      if (allegroResults.length > 0) {
        const lowest = allegroResults.reduce((min, curr) =>
          curr.price < min.price ? curr : min
        );
        allegroPrice = lowest.price.toFixed(2);
        if (lowestPrice === 'N/A' || lowest.price < parseFloat(lowestPrice || '999999')) {
          lowestPrice = lowest.price.toFixed(2);
          lowestSource = 'Allegro';
          lowestLink = lowest.link;
        }
      }

      if (olxResults.length > 0) {
        const lowest = olxResults.reduce((min, curr) =>
          curr.price < min.price ? curr : min
        );
        olxPrice = lowest.price.toFixed(2);
        if (lowestPrice === 'N/A' || lowest.price < parseFloat(lowestPrice || '999999')) {
          lowestPrice = lowest.price.toFixed(2);
          lowestSource = 'OLX';
          lowestLink = lowest.link;
        }
      }

      results.push({
        routerName: router.name,
        lowestPrice,
        lowestSource,
        lowestLink,
        allegroPrice,
        olxPrice,
      });

      const status = lowestPrice !== 'N/A' ? 'success' : 'notfound';
      progress.updateProgress(router.name, status);
    } catch (error) {
      if (error instanceof Error) {
        console.error(`Error processing ${router.name}: ${error.message}`);
      }
      results.push({
        routerName: router.name,
        lowestPrice: 'N/A',
        lowestSource: '',
        lowestLink: '',
        allegroPrice: 'N/A',
        olxPrice: 'N/A',
      });
      progress.updateProgress(router.name, 'error');
    }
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

  console.log('\n✅ Scraping Complete!');
  console.log(`📁 Output folder: ${OUTPUT_DIR}`);
  console.log(`📊 Reports generated:`);
  console.log(`  - HTML: ${path.basename(htmlPath)}`);
  if (csvPath) console.log(`  - CSV: ${path.basename(csvPath)}`);
  console.log(`  - JSON: ${path.basename(jsonPath)}`);
  console.log(`  - Log: scraping-progress.log`);
  console.log(`\nTo view HTML report, open: ${htmlPath}`);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
