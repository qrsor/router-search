# Provider Configuration - Quick Reference

## Basic Usage

```bash
# Default (both providers)
npm run demo

# Single provider - Allegro only
npm run demo -- --providers=allegro

# Single provider - OLX only
npm run demo -- --providers=olx

# Environment variable
PROVIDERS=allegro npm start
PROVIDERS=olx npm start

# Combine with limit
npm run demo -- --limit=5 --providers=allegro
LIMIT=10 PROVIDERS=olx npm start
```

## Valid Providers

- `allegro` - Allegro.pl
- `olx` - OLX.pl
- `allegro,olx` - Both (default)

## Examples

| Command | Providers |
|---------|-----------|
| `npm run demo` | ALLEGRO, OLX |
| `npm run demo -- --providers=allegro` | ALLEGRO |
| `PROVIDERS=olx npm start` | OLX |
| `npm run demo -- --providers=olx,allegro` | OLX, ALLEGRO |

## Configuration Priority

1. Command-line: `--providers=VALUE`
2. Environment: `PROVIDERS=VALUE`
3. Default: `allegro,olx`

## Use Cases

- Test single marketplace scraping
- Reduce API calls
- Debug provider-specific issues
- Faster development iterations

See `PROVIDERS.md` for detailed documentation.

