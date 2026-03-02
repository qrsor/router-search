# File Index & Reference

## 📋 Quick Navigation

### 🚀 Getting Started
1. Start here: **[IMPLEMENTATION.md](IMPLEMENTATION.md)** - Project summary & overview
2. Then read: **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
3. Quick ref: **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Fast commands

### 🔧 Core Application Files

| File | Lines | Purpose | Usage |
|------|-------|---------|-------|
| **index.js** | 130 | Main scraper (production) | `npm start` |
| **demo.js** | 72 | Demo scraper (test mode) | `npm run demo` |
| **csvParser.js** | 30 | Parse router CSV file | Used by index.js & demo.js |
| **allegroScraper.js** | 73 | Scrape Allegro.pl marketplace | Web scraping logic |
| **olxScraper.js** | 80 | Scrape OLX.pl marketplace | Web scraping logic |
| **progress.js** | 73 | Track scraping progress | Real-time updates & ETA |
| **exportResults.js** | 141 | Generate HTML/CSV/JSON reports | Report generation |

**Total Source Code**: 599 lines of well-documented JavaScript

### 📚 Documentation Files

| File | Purpose | When to Read |
|------|---------|--------------|
| **README.md** | Complete project documentation | Overview & features |
| **SETUP_GUIDE.md** | Detailed setup & troubleshooting | When setting up or having issues |
| **QUICK_REFERENCE.md** | Quick commands and reference | When you just need reminders |
| **IMPLEMENTATION.md** | Project summary & status | Understanding what was built |
| **FILE_INDEX.md** | This file! | Navigation & reference |

### 📦 Configuration & Dependencies

| File | Purpose |
|------|---------|
| **package.json** | Node.js dependencies & npm scripts |
| **package-lock.json** | Exact dependency versions (auto-generated) |
| **.gitignore** | Git exclusions |

### 📊 Data Files

| File | Size | Content |
|------|------|---------|
| **OpenWrt_ToH_filtered.csv** | 30KB | Input: 117 unique router models |

### 📁 Output Directory

Generated automatically by the scraper:

| File | Generated | Content |
|------|-----------|---------|
| **output/router-prices.html** | ✓ | Interactive sortable price table |
| **output/router-prices.csv** | ✓ | Spreadsheet export format |
| **output/router-prices.json** | ✓ | JSON data export |
| **output/scraping-progress.log** | ✓ | Detailed progress history |

### 🔨 Utility Files

| File | Purpose |
|------|---------|
| **check-status.sh** | Verify project setup & status |

---

## 🎯 File Relationships

```
package.json (dependencies)
    ↓
index.js or demo.js (main entry)
    ├─→ csvParser.js (read input)
    ├─→ allegroScraper.js (scrape Allegro)
    ├─→ olxScraper.js (scrape OLX)
    ├─→ progress.js (track progress)
    └─→ exportResults.js (generate reports)
            ├─→ output/router-prices.html
            ├─→ output/router-prices.csv
            ├─→ output/router-prices.json
            └─→ output/scraping-progress.log
```

---

## 📖 Documentation Hierarchy

**Level 1: Overview** (Start here!)
- `IMPLEMENTATION.md` - What was built & why

**Level 2: How to Use**
- `README.md` - Features & capabilities
- `QUICK_REFERENCE.md` - Commands & examples

**Level 3: Setup & Troubleshooting**
- `SETUP_GUIDE.md` - Detailed instructions & fixes

**Level 4: Navigation**
- `FILE_INDEX.md` - This file!

---

## 🚀 Typical Workflow

```
1. Read: IMPLEMENTATION.md (what you got)
2. Run: npm install (already done!)
3. Run: npm run demo (test it)
4. Read: SETUP_GUIDE.md (if needed)
5. Run: npm start (real scraping)
6. Open: output/router-prices.html (view results)
```

---

## 📝 Code Overview

### index.js (Main Scraper)
- Parses CSV file
- Scrapes Allegro & OLX for each router
- Tracks progress with ETA
- Generates HTML, CSV, JSON reports
- Logs all activity

### demo.js (Test Version)
- Same as index.js but uses mock data
- Runs in 5 seconds
- Demonstrates all features
- Perfect for testing setup

### csvParser.js
- Reads OpenWrt_ToH_filtered.csv
- Returns array of router objects
- Filters duplicates
- ~30 lines

### allegroScraper.js
- Searches Allegro.pl marketplace
- Extracts product titles, prices, links
- Parses HTML with Cheerio
- Handles errors gracefully
- ~73 lines

### olxScraper.js
- Searches OLX.pl marketplace
- Similar to Allegro scraper
- Returns price & link data
- Format URLs correctly
- ~80 lines

### progress.js
- Tracks total, processed, success, failed items
- Calculates elapsed time & ETA
- Logs to console and file
- Generates summary statistics
- ~73 lines

### exportResults.js
- Generates HTML report with sorting
- Exports CSV with headers
- Exports JSON data
- Sorts results by price automatically
- ~141 lines

---

## 🎓 How to Learn the Code

**Start with:**
1. `index.js` - See the overall flow
2. `progress.js` - Understand progress tracking
3. `allegroScraper.js` - See how scraping works
4. `exportResults.js` - See how reports are generated

**Each file:**
- Well-commented code
- Clear function names
- Grouped by functionality
- Error handling included

---

## 🔧 Modifying the Project

### Add a new marketplace scraper
1. Create `newMarketplaceScraper.js`
2. Follow pattern from `allegroScraper.js`
3. Import in `index.js`
4. Call it in the scraping loop

### Change report format
Edit `exportResults.js`:
- Modify `generateHTMLTable()` for HTML
- Modify `generateCSV()` for CSV
- Modify `generateJSON()` for JSON

### Adjust scraping parameters
Edit in `index.js`:
- Change delay time (line ~50)
- Limit number of routers (line ~45)
- Modify router selection logic

---

## 📊 Statistics

| Metric | Count |
|--------|-------|
| Source files | 7 |
| Documentation files | 4 |
| Configuration files | 3 |
| Total lines of code | 599 |
| NPM dependencies | 4 |
| Export formats | 4 (HTML, CSV, JSON, LOG) |

---

## ✅ Implementation Checklist

- ✅ CSV parsing implemented
- ✅ Allegro.pl scraper implemented
- ✅ OLX.pl scraper implemented
- ✅ Progress tracking with ETA
- ✅ HTML report generation
- ✅ CSV export
- ✅ JSON export
- ✅ Detailed logging
- ✅ Error handling
- ✅ Rate limiting
- ✅ Demo mode
- ✅ Documentation
- ✅ Dependencies installed
- ✅ Project tested

---

## 🎯 Quick Commands Reference

```bash
# Install (one-time)
npm install

# Test
npm run demo

# Production
npm start

# View results
open output/router-prices.html
cat output/router-prices.csv
cat output/router-prices.json
tail -f output/scraping-progress.log

# Check status
bash check-status.sh

# Clean and retry
rm -rf output/* && npm start
```

---

## 🚨 If You Have Questions

| Question | Answer Location |
|----------|-----------------|
| "How do I start?" | IMPLEMENTATION.md |
| "How do I install?" | SETUP_GUIDE.md |
| "What are the commands?" | QUICK_REFERENCE.md |
| "How does it work?" | README.md |
| "Where's the code?" | Look at *.js files (well-commented) |
| "How do I modify it?" | SETUP_GUIDE.md (Advanced Usage section) |
| "Is it working?" | bash check-status.sh |

---

**Last Updated:** March 2, 2026
**Project Status:** ✅ COMPLETE & TESTED
**Ready to Use:** YES!

