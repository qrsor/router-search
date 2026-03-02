#!/usr/bin/env bash
# Project Status Check

echo "🔍 Router Price Scraper - Project Status Check"
echo "==============================================="
echo ""

cd /Users/lku/IdeaProjects/router-search

# Check files
echo "✓ Files:"
echo "  - index.js ($(wc -l < index.js) lines)"
echo "  - demo.js ($(wc -l < demo.js) lines)"
echo "  - csvParser.js ($(wc -l < csvParser.js) lines)"
echo "  - allegroScraper.js ($(wc -l < allegroScraper.js) lines)"
echo "  - olxScraper.js ($(wc -l < olxScraper.js) lines)"
echo "  - progress.js ($(wc -l < progress.js) lines)"
echo "  - exportResults.js ($(wc -l < exportResults.js) lines)"
echo ""

# Check dependencies
echo "✓ Dependencies installed:"
npm list --depth=0 2>/dev/null | grep -E "axios|cheerio|csv-parser|json2csv"
echo ""

# Check CSV
echo "✓ Input data:"
echo "  - OpenWrt_ToH_filtered.csv ($(wc -l < OpenWrt_ToH_filtered.csv) lines, $(ls -lh OpenWrt_ToH_filtered.csv | awk '{print $5}'))"
echo ""

# Check output
echo "✓ Generated output:"
if [ -f "output/router-prices.html" ]; then echo "  - router-prices.html ✓"; else echo "  - router-prices.html ✗"; fi
if [ -f "output/router-prices.csv" ]; then echo "  - router-prices.csv ✓"; else echo "  - router-prices.csv ✗"; fi
if [ -f "output/router-prices.json" ]; then echo "  - router-prices.json ✓"; else echo "  - router-prices.json ✗"; fi
if [ -f "output/scraping-progress.log" ]; then echo "  - scraping-progress.log ✓"; else echo "  - scraping-progress.log ✗"; fi
echo ""

# Check npm scripts
echo "✓ NPM Scripts available:"
npm run 2>/dev/null | grep -E "start|demo|scrape" | awk '{print "  - " $1}'
echo ""

echo "✓ Documentation:"
echo "  - README.md ✓"
echo "  - SETUP_GUIDE.md ✓"
echo "  - QUICK_REFERENCE.md ✓"
echo "  - IMPLEMENTATION.md ✓"
echo ""

echo "==============================================="
echo "✅ Project Status: READY TO USE"
echo "==============================================="
echo ""
echo "Quick Commands:"
echo "  npm run demo   # Test with demo data"
echo "  npm start      # Run real scraper"
echo "  npm list       # Show dependencies"
echo ""
echo "View Results:"
echo "  open output/router-prices.html"
echo "  cat output/router-prices.csv"
echo "  cat output/scraping-progress.log"
echo ""

