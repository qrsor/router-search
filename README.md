# Router Price Scraper

A Node.js web scraper that finds the lowest prices for routers listed in your CSV file on Allegro.pl and OLX.pl marketplaces. Includes real-time progress tracking and exports results to HTML, CSV, and JSON formats.

## Features

✨ **Multi-source Scraping**: Search both Allegro.pl and OLX.pl simultaneously
📊 **Multiple Export Formats**: HTML (sortable table), CSV, JSON, and detailed logs
⏱️ **Progress Tracking**: Real-time progress with elapsed time, ETA, and detailed logging
🔍 **Duplicate Handling**: Automatically skips duplicate router models
⚡ **Rate Limiting**: Respectful delays between requests (2-3 seconds)
🎯 **Smart Parsing**: Extracts lowest prices and direct links to offers

## Prerequisites

- Node.js 16+ (with ES modules support)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install
```

## Usage

```bash
# Run the scraper
npm start

# Or directly with node
node index.js
```

## How It Works

1. **CSV Parsing**: Reads `OpenWrt_ToH_filtered.csv` and extracts unique router models
2. **Web Scraping**: 
   - Searches Allegro.pl for each router model
   - Searches OLX.pl for each router model
   - Extracts product titles, prices, and links
3. **Price Aggregation**: Identifies the lowest price across both sources
4. **Progress Tracking**:
   - Console output with real-time progress percentages
   - Log file with detailed timestamps and status
   - ETA calculations based on processing speed
5. **Report Generation**:
   - **HTML**: Interactive sortable table with clickable links
   - **CSV**: Spreadsheet-compatible format
   - **JSON**: Machine-readable detailed data
   - **LOG**: Complete scraping history and statistics

## Output

All results are saved to the `./output/` directory:

```
output/
├── router-prices.html          # Interactive HTML table
├── router-prices.csv           # CSV export
├── router-prices.json          # JSON export
└── scraping-progress.log       # Detailed progress log
```

### HTML Report Features

- **Sortable Columns**: Click headers to sort by router name or price
- **Direct Links**: Click "View Offer →" to go directly to the lowest-priced listing
- **Summary Statistics**: Total routers, found prices, not found count
- **Responsive Design**: Works on desktop and mobile browsers

### CSV Columns

- `Router Model`: Full router name (Brand + Model)
- `Lowest Price (PLN)`: Best price found
- `Source`: Which marketplace had the lowest price (Allegro/OLX)
- `Product Link`: Direct link to the lowest-priced offer
- `Allegro Price`: Best price on Allegro (if found)
- `OLX Price`: Best price on OLX (if found)

## Progress Tracking Details

The scraper displays real-time progress in the console:

```
[2025-03-02T10:30:45.123Z] 5/117 (4.3%) | ASUS RT-AX59U | success | 25s elapsed | 565s ETA
[2025-03-02T10:30:48.456Z] 6/117 (5.1%) | TP-Link Archer AX80 | success | 28s elapsed | 520s ETA
```

**Log File**: Complete history saved to `scraping-progress.log` for reference

## Important Notes

⚠️ **Rate Limiting**: The scraper adds 2-3 second delays between requests to:
- Respect server resources
- Avoid IP blocking
- Follow responsible scraping practices

📝 **Marketplace Structure**: These scrapers parse HTML structure from Allegro.pl and OLX.pl as of March 2025. Changes to website structure may require updates.

⏱️ **Expected Runtime**: ~117 routers × 4 seconds average = ~8 minutes for full scrape

## Troubleshooting

### No results found?
- Check if marketplace websites are accessible from your network
- Verify your internet connection
- Check `scraping-progress.log` for specific errors

### Slow scraping?
- Network delays are intentional (2-3 sec between requests)
- To speed up: Edit delay values in `index.js` (line ~50-60)
- **Not recommended** as it may trigger blocking

### Empty prices?
- Some router models may not be listed on these marketplaces
- Check HTML structure changes in `allegroScraper.js` and `olxScraper.js`

## Project Structure

```
router-search/
├── index.js                    # Main entry point
├── csvParser.js               # CSV parsing logic
├── allegroScraper.js          # Allegro marketplace scraper
├── olxScraper.js              # OLX marketplace scraper
├── progress.js                # Progress tracking
├── exportResults.js           # Report generation
├── package.json               # Dependencies
├── OpenWrt_ToH_filtered.csv   # Input data
└── output/                    # Generated reports
    ├── router-prices.html
    ├── router-prices.csv
    ├── router-prices.json
    └── scraping-progress.log
```

## Dependencies

- **axios**: HTTP requests
- **cheerio**: HTML parsing
- **csv-parser**: CSV file reading
- **json2csv**: CSV generation

## License

MIT

## Support

For issues or suggestions, refer to `scraping-progress.log` for detailed error messages.

---

**Last Updated**: March 2, 2025
**Compatible**: Allegro.pl & OLX.pl as of 2025

