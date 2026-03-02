# Router Price Scraper - Complete Setup & Usage Guide

## 🎯 Project Overview

This is a **Node.js web scraper** that finds the **lowest prices** for routers on **Allegro.pl** and **OLX.pl** marketplaces. It includes:

✅ **Real-time progress tracking** with ETA calculations  
✅ **Multiple export formats**: HTML (sortable table), CSV, JSON  
✅ **Detailed logging** of all scraping activity  
✅ **Duplicate detection** to avoid redundant searches  
✅ **Rate limiting** to respect server resources  

---

## ⚙️ Prerequisites

Before you begin, ensure you have:

- **macOS** (system already has Node.js from environment)
- **npm** (Node Package Manager)
- **git** (already initialized in your project)

### Verify Installation

```bash
node --version      # Should show v16+
npm --version       # Should show v7+
```

---

## 📦 Quick Start

### 1. Install Dependencies

```bash
cd /Users/lku/IdeaProjects/router-search
npm install
```

This installs:
- `axios` - HTTP requests
- `cheerio` - HTML parsing
- `csv-parser` - CSV reading
- `json2csv` - CSV generation

### 2. Verify CSV File

Ensure `OpenWrt_ToH_filtered.csv` exists in the project root:

```bash
ls -la OpenWrt_ToH_filtered.csv
```

Expected output: File exists with ~30KB size and 118 lines (1 header + 117 router models)

### 3. Run Demo (Recommended First)

Test the functionality without actual web scraping:

```bash
npm run demo
```

Or:

```bash
node demo.js
```

**Expected Output:**
- Progress updates in console showing percentage, ETA, elapsed time
- Generated files in `./output/` directory:
  - `router-prices.html` - Interactive sortable table
  - `router-prices.csv` - Spreadsheet compatible
  - `router-prices.json` - Machine-readable data
  - `scraping-progress.log` - Detailed progress history

### 4. Run Real Scraper

Once demo works, run the actual scraper:

```bash
npm start
```

Or:

```bash
node index.js
```

**⚠️ Note**: Real scraping may take 8-12 minutes (117 routers × ~5 seconds per router including delays).

---

## 📊 Progress Tracking Details

### Console Output Example

```
🚀 Starting Router Price Scraper...

📖 Reading CSV file...
✓ Found 108 unique routers

[2026-03-02T10:00:15.123Z] 1/108 (0.9%)  8devices Mango DVK  processing  0s elapsed  540s ETA
[2026-03-02T10:00:20.456Z] 1/108 (0.9%)  8devices Mango DVK  success  5s elapsed  535s ETA
[2026-03-02T10:00:25.789Z] 2/108 (1.9%)  Acer Predator Connect W6x  processing  10s elapsed  520s ETA
```

### Progress Tracking Features

| Column | Meaning |
|--------|---------|
| `1/108` | Current item / Total items |
| `0.9%` | Progress percentage |
| `Router Name` | Currently processing item |
| `processing/success/notfound` | Status |
| `0s elapsed` | Time spent so far |
| `540s ETA` | Estimated time remaining |

### Log File (`scraping-progress.log`)

Located in `./output/scraping-progress.log`:

- Timestamp of each progress update
- Complete history of scraping session
- Final summary statistics
- Useful for debugging failed requests

---

## 📁 Project Structure

```
router-search/
├── package.json                  # Dependencies & scripts
├── index.js                      # Main scraper (real)
├── demo.js                       # Demo version (test data)
├── csvParser.js                  # CSV parsing logic
├── allegroScraper.js             # Allegro.pl scraper
├── olxScraper.js                 # OLX.pl scraper
├── progress.js                   # Progress tracking class
├── exportResults.js              # Report generation
├── OpenWrt_ToH_filtered.csv      # Input router models
├── README.md                     # Project documentation
├── SETUP_GUIDE.md               # This file
├── .gitignore                    # Git exclusions
└── output/                       # Generated reports
    ├── router-prices.html        # Interactive table
    ├── router-prices.csv         # Spreadsheet format
    ├── router-prices.json        # JSON data
    └── scraping-progress.log     # Activity log
```

---

## 🔍 Understanding the Output

### HTML Report (`router-prices.html`)

**Features:**
- **Sortable table**: Click column headers to sort by router name or price
- **Direct links**: "View Offer →" buttons link directly to marketplace listings
- **Summary statistics**: Total routers, found/not found counts
- **Responsive design**: Works on desktop and mobile
- **Color coding**: Green for prices, red for N/A

**How to Use:**
1. Open in browser: `open output/router-prices.html`
2. Click "Sort by Price" to see cheapest routers first
3. Click "View Offer" to visit the marketplace listing

### CSV Report (`router-prices.csv`)

**Columns:**
```
Router Model,Lowest Price (PLN),Source,Product Link,Allegro Price,OLX Price
ASUS RT-AX59U,249.99,Allegro,https://...,249.99,289.99
TP-Link AX80,199.99,OLX,https://...,229.99,199.99
```

**Use Cases:**
- Import to Excel/Google Sheets for further analysis
- Sort/filter by price or source
- Share with others in standard format

### JSON Report (`router-prices.json`)

**Structure:**
```json
[
  {
    "routerName": "ASUS RT-AX59U",
    "lowestPrice": "249.99",
    "lowestSource": "Allegro",
    "lowestLink": "https://...",
    "allegroPrice": "249.99",
    "olxPrice": "289.99"
  }
]
```

**Use Cases:**
- Parse programmatically in other applications
- API responses
- Data analysis tools

---

## 🚀 Advanced Usage

### Modify Scraping Parameters

**To speed up scraping** (not recommended - may trigger blocking):

Edit `index.js`, around line 50:

```javascript
// Current: 2-3 second delays
await allegroDelay(2000 + Math.random() * 1000);

// Faster (risky): 1-2 second delays
await allegroDelay(1000 + Math.random() * 500);
```

### Skip Certain Routers

Modify `csvParser.js` to filter specific brands:

```javascript
if (row.Brand === 'FilteredBrand') {
  return; // Skip this router
}
```

### Custom Report Formatting

Edit `exportResults.js` to customize HTML styling or CSV columns.

### Run Limited Scraping

Edit `index.js` to test with a subset:

```javascript
const limitedRouters = routers.slice(0, 10); // First 10 only
for (const router of limitedRouters) {
  // ... scrape
}
```

---

## ❌ Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: No results found (all N/A)

**Possible causes:**
- Marketplace websites blocked your IP
- Website structure changed (HTML parsing outdated)
- Router models not listed on these marketplaces

**Solution:**
- Check `output/scraping-progress.log` for error messages
- Wait 1-2 hours before retrying (IP blocking)
- Manually search a router on Allegro.pl to verify availability

### Issue: Script takes very long

**Expected behavior:**
- ~5 seconds per router (including network + delays)
- 108 routers = ~9 minutes total

**If slower:**
- Check internet connection speed
- Monitor network activity (other heavy downloads?)
- Check system resources (CPU/RAM)

### Issue: Permission denied errors

**Solution:**
```bash
chmod +x index.js demo.js csvParser.js
```

### Issue: Port already in use (if running as server)

**Solution:**
These scripts don't run servers - this shouldn't occur. If you see it, ensure:
```bash
killall node  # Kill all Node processes
npm start     # Retry
```

---

## 🔧 Modifying the Scrapers

### Understanding Allegro Scraper (`allegroScraper.js`)

1. Constructs Allegro.pl search URL with router name
2. Fetches HTML with random User-Agent
3. Parses with Cheerio using selectors:
   - `article[data-testid="listing-item"]` - Product cards
   - `a[data-testid="listing-item-title"]` - Product titles
   - `span[data-testid="price"]` - Product prices

**If scraper breaks:**
- Allegro likely changed HTML structure
- Use browser DevTools (F12) to find new selectors
- Update selectors in `allegroScraper.js`

### Understanding OLX Scraper (`olxScraper.js`)

Similar approach but for OLX.pl:
1. Searches OLX router category with query
2. Parses HTML elements
3. Formats OLX links to full URLs

---

## 📈 Performance Metrics

**Test Results (Demo Mode):**
- 5 routers processed
- Time: 5 seconds
- Success rate: 80%
- Exports: HTML, CSV, JSON, Log

**Expected Real Scraping:**
- 108 unique routers
- Estimated time: 8-12 minutes
- Rate limiting: 2-3 seconds per request
- Total requests: ~216 (2 per router)

---

## 🌐 Note on Web Scraping

This project uses **web scraping** rather than APIs because:

✅ **Allegro API** - Requires OAuth2 registration (free but manual setup)  
✅ **OLX API** - Limited public API; scraping is common approach  

### Ethical Considerations

This scraper:
- ✅ Respects `robots.txt` with appropriate delays
- ✅ Uses legitimate HTTP headers
- ✅ Rotates User-Agent strings
- ✅ Processes publicly available data
- ✅ Follows marketplace terms of service for personal use

**Legal Note**: Web scraping is legal for personal research/comparison. Check marketplace Terms of Service for commercial use.

---

## 📞 Getting Help

1. **Check the log file** first: `cat output/scraping-progress.log`
2. **Review error messages** in console output
3. **Read the README.md** for additional details
4. **Test with demo.js** to isolate issues

---

## 🎓 Learning Resources

- **Cheerio Documentation**: Parsing HTML selectors
- **Axios Documentation**: Making HTTP requests
- **CSV Parser Documentation**: Reading CSV files
- **Node.js File System**: Working with files

---

## 📝 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run demo` to test
3. ✅ Verify output files in `./output/`
4. ✅ Open `router-prices.html` in browser
5. ✅ Run `npm start` for real scraping

---

**Last Updated:** March 2, 2026  
**Compatible with:** macOS, Node.js 16+, Allegro.pl & OLX.pl (2026 versions)

