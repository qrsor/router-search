# Provider Configuration

Control which price providers (marketplaces) are used during scraping.

## Overview

The scraper supports multiple price providers:
- **Allegro** - allegro.pl marketplace
- **OLX** - olx.pl marketplace

By default, both providers are used to find the lowest prices.

## Usage

### Default (Both Providers)
```bash
npm run demo
npm start
```

Output:
```
Using providers: ALLEGRO, OLX
```

### Single Provider - Command-Line
```bash
# Only Allegro
npm run demo -- --providers=allegro
npm start -- --providers=allegro

# Only OLX
npm run demo -- --providers=olx
npm start -- --providers=olx
```

### Single Provider - Environment Variable
```bash
# Only Allegro
PROVIDERS=allegro npm run demo
PROVIDERS=allegro npm start

# Only OLX
PROVIDERS=olx npm run demo
PROVIDERS=olx npm start
```

### Multiple Providers (Explicit)
```bash
# Both (same as default)
npm run demo -- --providers=allegro,olx
npm run demo -- --providers=olx,allegro
```

## Examples

### Test Only Allegro
```bash
npm run demo -- --limit=5 --providers=allegro
```

Output:
```
Processing 5 of 5 items (--limit=5)
Using providers: ALLEGRO
```

### Production with Only OLX
```bash
PROVIDERS=olx npm start
```

### Combine with Limit
```bash
npm run demo -- --limit=10 --providers=allegro,olx
LIMIT=20 PROVIDERS=olx npm start
```

## Configuration Priority

Command-line argument > Environment variable > Default (both providers)

```bash
# This uses --providers=olx (ignores PROVIDERS env var)
PROVIDERS=allegro npm run demo -- --providers=olx
# Output: Using providers: OLX
```

## How It Works

1. Configuration reads provider setting
2. CSV/demo data is processed
3. For each router:
   - Only enabled providers are scraped
   - Disabled providers are skipped entirely
   - Results are compared to find lowest price

## Performance Impact

- **Both (default):** Full comparison, more API calls
- **Single provider:** Faster, fewer API calls
- **Useful for:** Testing, debugging, reducing API load

## Valid Provider Names

- `allegro` - Allegro.pl marketplace
- `olx` - OLX.pl marketplace

Invalid names are ignored, defaults to both if none valid provided.

Example (invalid provider ignored):
```bash
npm run demo -- --providers=invalid,allegro
# Uses only: ALLEGRO
```

## Results Handling

When using single provider:
- Only that provider's prices are returned
- Other provider column shows 'N/A' in exports
- Lowest price always from enabled provider

Example with `--providers=allegro`:
- allegroPrice: 249.99
- olxPrice: N/A
- lowestPrice: 249.99 (from Allegro)
- lowestSource: Allegro

## Environment Variable vs CLI

Both work, but CLI takes priority:

```bash
# Uses allegro (CLI arg overrides env var)
PROVIDERS=olx npm start -- --providers=allegro
```

## Use Cases

### 1. Test Single Provider
```bash
npm run demo -- --providers=allegro --limit=1
```

### 2. OLX Only Production Scrape
```bash
PROVIDERS=olx npm start
```

### 3. Allegro Only with Limit
```bash
npm start -- --limit=50 --providers=allegro
```

### 4. Default (Both) with Limit
```bash
npm start -- --limit=100
# Both providers used
```

## Troubleshooting

### All results showing N/A
- Check that at least one valid provider is enabled
- Verify provider name is spelled correctly
- Try with demo mode to test configuration

### Provider setting not taking effect
- CLI args override environment variables
- Check for typos in provider names
- Valid values: `allegro`, `olx`

