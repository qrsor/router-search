# Limiting Input Data

The router scraper supports limiting the number of items processed for testing and development purposes.

## Usage

### Command-Line Argument
```bash
npm run demo -- --limit=5
npm start -- --limit=10
```

### Environment Variable
```bash
LIMIT=5 npm run demo
LIMIT=10 npm start
```

### Default (No Limit)
```bash
npm run demo        # Processes all demo data
npm start          # Processes all routers from CSV
```

## Examples

### Process Only 2 Items (Demo)
```bash
npm run demo -- --limit=2
```

Output:
```
Processing 2 of 5 items (--limit=2)

[2026-03-02T11:14:18.541Z] 1/2 (50.0%)  Router 1  success  1s elapsed  2s ETA
[2026-03-02T11:14:19.543Z] 2/2 (100.0%)  Router 2  success  2s elapsed  0s ETA

=== COMPLETE === Total: 2  Success: 2  Failed: 0  Rate: 100.0%  Time: 2s
```

### Process Only 1 Item
```bash
LIMIT=1 npm run demo
```

### Process All (Default)
```bash
npm run demo        # Processes all 5 demo items
npm start          # Processes all 108+ routers
```

## How It Works

1. **Parse CSV or Load Demo Data**
   - Demo mode loads 5 sample routers
   - Production mode loads all routers from CSV

2. **Apply Limit**
   - If `--limit=N` or `LIMIT=N`, process first N items
   - If not specified, process all items

3. **Generate Reports**
   - Progress bar shows actual count (e.g., "1/2" if limit=2)
   - All output files reflect limited dataset

## Use Cases

### Testing
```bash
# Quick test with 1 item
LIMIT=1 npm run demo

# Test with small subset
npm run demo -- --limit=3
```

### Development
```bash
# Test new features quickly
npm start -- --limit=5

# Monitor behavior with small dataset
LIMIT=2 npm run demo
```

### Debugging
```bash
# Process single item to debug issues
LIMIT=1 npm start

# Test with few items
npm run demo -- --limit=3
```

## Configuration File

The configuration is handled by `src/utils/config.ts`:

```typescript
export interface Config {
  limit: number;    // 0 = unlimited
  verbose: boolean; // For future use
}

export function getConfig(): Config {
  // Checks --limit=N and LIMIT env var
  // Returns { limit: 0 } if not specified
}

export function applyLimit<T>(items: T[], limit: number): T[] {
  // Returns all items if limit <= 0
  // Returns first N items if limit > 0
}

export function formatLimitInfo(total: number, limit: number): string {
  // Returns human-readable limit info
  // "Processing all 5 items" or "Processing 2 of 5 items (--limit=2)"
}
```

## Priority

Command-line argument takes priority over environment variable:

```bash
# This uses --limit=10 (ignores LIMIT env var)
LIMIT=5 npm run demo -- --limit=10
# Output: "Processing 10 of 5 items"
```

## Notes

- Limit must be a positive integer
- Invalid values default to unlimited (0)
- Works for both demo mode and production mode
- All reports reflect the limited dataset
- Progress tracking shows correct totals

