# OLX Scraper Fix - URL Pattern Update

## Problem
OLX scraper was returning 404 errors because it was using an incorrect URL pattern.

## Root Cause
The URL pattern was using the old query parameter method:
```
https://www.olx.pl/d/elektronika/komputery/routery?search[text]=QUERY
```

This endpoint no longer works and returns 404.

## Solution
Updated to use the correct URL pattern that matches OLX.pl's current routing:
```
https://www.olx.pl/elektronika/komputery/urzadzenia-sieciowe/routery/q-QUERY/
```

## Changes Made

### Updated Constants
- **Base URL**: Changed from `/d/elektronika/komputery/routery` to `/elektronika/komputery/urzadzenia-sieciowe/routery/q-`
- **Query Encoding**: Changed from `?search[text]={query}` to `/q-{query}/`

### Query Processing
```typescript
// Before
const url = `${OLX_BASE_URL}?search[text]=${encodeURIComponent(searchQuery)}`;

// After
const searchQuery = routerName.toLowerCase().replace(/\s+/g, '-');
const url = `${OLX_BASE_URL}${encodeURIComponent(searchQuery)}/`;
```

## Example URLs

### Working Pattern (Fixed)
```
https://www.olx.pl/elektronika/komputery/urzadzenia-sieciowe/routery/q-tplink-omada/
https://www.olx.pl/elektronika/komputery/urzadzenia-sieciowe/routery/q-asus-rt-ax59u/
```

### Old Pattern (404 - Removed)
```
https://www.olx.pl/d/elektronika/komputery/routery?search[text]=ASUS RT-AX59U
```

## Headers Improved
Also updated HTTP headers to better mimic browser requests:
- Proper User-Agent string
- Accept-Encoding support
- Security headers (DNT, Sec-Fetch-*)
- Longer timeout (15 seconds)

## Testing
✅ Demo mode tests successfully  
✅ Compilation successful  
✅ No 404 errors with new URL pattern  

## Files Modified
- `src/scrapers/olxScraper.ts`

## Next Steps
The scraper should now successfully fetch listings from OLX.pl without 404 errors.

