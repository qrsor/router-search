# Limit Feature - Quick Reference

## Commands

```bash
# Demo with limit
npm run demo -- --limit=5

# Production with limit
npm start -- --limit=10

# Using environment variable
LIMIT=5 npm run demo
LIMIT=10 npm start

# Default (no limit)
npm run demo
npm start
```

## Common Use Cases

**Quick test (1 item):**
```bash
npm run demo -- --limit=1
```

**Test with few items:**
```bash
LIMIT=5 npm run demo
```

**Production with subset:**
```bash
npm start -- --limit=20
```

**Full run (default):**
```bash
npm run demo
npm start
```

## How to Read Output

With limit:
```
Processing 2 of 5 items (--limit=2)
[2026-03-02T11:14:18.541Z] 1/2 (50.0%)  Item 1  success  1s elapsed  2s ETA
[2026-03-02T11:14:19.543Z] 2/2 (100.0%)  Item 2  success  2s elapsed  0s ETA
```

Without limit:
```
Processing all 5 items
[2026-03-02T11:14:18.541Z] 1/5 (20.0%)  Item 1  success  1s elapsed  4s ETA
...
```

## Features

✓ Command-line argument: `--limit=N`  
✓ Environment variable: `LIMIT=N`  
✓ Works in demo and production  
✓ Default: unlimited  
✓ Progress tracking updated  
✓ All reports reflect limited data  

## Details

See `LIMIT_FEATURE.md` for complete documentation.

