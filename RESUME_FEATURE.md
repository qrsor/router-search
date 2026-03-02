# Resume Feature - Documentation

## Overview

The resume feature allows the scraper to skip already-scraped routers and continue from where it left off. Results are automatically merged with existing data.

## How It Works

1. **Load Existing Results** - Reads `output/router-prices.json` if it exists
2. **Filter Routers** - Skips routers already in the results file
3. **Scrape Remaining** - Only scrapes new/unscraped routers
4. **Merge Results** - Combines old and new results before exporting
5. **Export All** - Saves complete merged dataset to all output formats

## Usage

### Default (Resume Enabled)
```bash
npm run demo
npm start
```

Resume is **enabled by default**. The scraper will:
- Load existing results
- Skip already-scraped routers
- Add new results to existing data

### Disable Resume (Start Fresh)
```bash
npm run demo -- --no-resume
npm start -- --no-resume

# Or with environment variable
RESUME=false npm run demo
```

This will:
- Ignore existing results
- Scrape all routers from scratch
- Overwrite existing output files

## Example Workflow

### Initial Run (2 routers)
```bash
npm run demo -- --limit=2 --no-resume
```

Output:
```
Processing 2 of 2 items (--limit=2)
Resume disabled - scraping all routers from scratch
```

Results file contains: **2 routers**

### Resume Run (3 routers total)
```bash
npm run demo -- --limit=3
```

Output:
```
Processing 3 of 3 items (--limit=3)
Found 2 previously scraped routers - resuming from 1 remaining
Merged 1 new results with 2 existing results (total: 3)
```

Results file contains: **3 routers** (2 old + 1 new)

### Complete Run (all 5)
```bash
npm run demo
```

Output:
```
Processing all 5 items
Found 3 previously scraped routers - resuming from 2 remaining
Merged 2 new results with 3 existing results (total: 5)
```

Results file contains: **5 routers** (3 old + 2 new)

## Benefits

### Interrupted Scraping
If scraping is interrupted (network error, ctrl+c, crash), simply run again:
```bash
npm start
# Will resume from where it left off
```

### Incremental Updates
Add new routers to CSV and run:
```bash
npm start
# Only scrapes new routers, keeps existing results
```

### Time Savings
For large datasets:
```bash
# First run: 108 routers × 5 sec = 9 minutes
npm start

# If interrupted at router 50...
# Resume run: Only 58 routers × 5 sec = 5 minutes (not 9!)
npm start
```

## Output Messages

### No Previous Results
```
No previous results found - scraping all 108 routers
```

### Resuming
```
Found 50 previously scraped routers - resuming from 58 remaining
```

### Resume Disabled
```
Resume disabled - scraping all routers from scratch
```

### Merge Confirmation
```
Merged 58 new results with 50 existing results (total: 108)
```

## Configuration

### Resume Enabled (Default)
- **CLI:** No argument needed
- **Env:** `RESUME=true` (default)
- **Behavior:** Skip already-scraped routers

### Resume Disabled
- **CLI:** `--no-resume`
- **Env:** `RESUME=false`
- **Behavior:** Scrape all routers, overwrite results

## How Merging Works

The merge algorithm:
1. Load existing results into a Map (key: routerName)
2. Add new results to the Map (overwrites if duplicate)
3. Convert Map back to array
4. Export to all formats (HTML, CSV, JSON)

This means:
- Old routers are preserved
- New routers are added
- If a router is re-scraped, new data replaces old

## Use Cases

### 1. Handle Interruptions
```bash
npm start
# Interrupted at router 30/108
# Simply run again:
npm start
# Resumes from router 31
```

### 2. Incremental Scraping
```bash
# Day 1: Scrape 50 routers
npm start -- --limit=50

# Day 2: Continue
npm start -- --limit=100

# Day 3: Finish
npm start
```

### 3. Update Specific Routers
To re-scrape specific routers:
```bash
# Remove them from output/router-prices.json
# Then run:
npm start
# Will scrape only removed routers
```

### 4. Fresh Start
```bash
# Completely restart scraping
npm start -- --no-resume
```

## Technical Details

### Files Involved
- **Source:** `src/utils/resume.ts`
- **Input:** `output/router-prices.json`
- **Output:** All report files (HTML, CSV, JSON)

### Functions
- `loadExistingResults()` - Load router names from JSON
- `filterScrapedRouters()` - Skip already-scraped
- `loadExistingResultsArray()` - Load full result objects
- `mergeResults()` - Combine old and new results
- `getResumeInfo()` - Generate status message

### Progress Tracking
The progress bar shows:
- Total items to process (after filtering)
- Only counts new items being scraped
- Merge happens after scraping completes

## Troubleshooting

### Results file corrupted
```bash
# Backup first
mv output/router-prices.json output/router-prices.json.backup

# Start fresh
npm start -- --no-resume
```

### Want to re-scrape everything
```bash
npm start -- --no-resume
```

### Resume not working
Check:
1. `output/router-prices.json` exists and is valid JSON
2. `--no-resume` flag is NOT set
3. `RESUME=false` is NOT set

## Summary

✅ **Default:** Resume enabled, merges with existing results  
✅ **Safe:** Preserves old data, adds new data  
✅ **Efficient:** Only scrapes missing routers  
✅ **Reliable:** Handles interruptions gracefully  

**The resume feature makes scraping large datasets practical and reliable!**

