/**
 * Configuration utility for limiting scraping and selecting providers
 * Supports:
 *   - Environment variable: LIMIT=10
 *   - Command-line argument: --limit=10
 *   - Provider variable: PROVIDERS=allegro,olx (default: both)
 *   - Command-line argument: --providers=allegro (or olx, or allegro,olx)
 *   - Resume variable: RESUME=true (default: true - skip already scraped)
 *   - Command-line argument: --no-resume (disable resume, start fresh)
 *   - Defaults to unlimited (0) and both providers
 */

export type Provider = 'allegro' | 'olx';

export interface Config {
  limit: number; // 0 = unlimited
  verbose: boolean;
  providers: Provider[]; // which providers to use
  resume: boolean; // skip already scraped routers
}

export function getConfig(): Config {
  // Get limit from command-line argument or environment variable
  const argLimit = process.argv
    .find(arg => arg.startsWith('--limit='))
    ?.split('=')[1];
  const envLimit = process.env.LIMIT;

  // Parse limit value (0 means unlimited)
  let limit = 0;
  if (argLimit) {
    limit = parseInt(argLimit, 10);
  } else if (envLimit) {
    limit = parseInt(envLimit, 10);
  }

  // Validate limit
  if (isNaN(limit) || limit < 0) {
    limit = 0;
  }

  const verbose = process.argv.includes('--verbose') || process.env.VERBOSE === 'true';

  // Get providers
  const argProviders = process.argv
    .find(arg => arg.startsWith('--providers='))
    ?.split('=')[1];
  const envProviders = process.env.PROVIDERS;

  let providers: Provider[] = ['allegro', 'olx']; // default: both
  const providerString = argProviders || envProviders;

  if (providerString) {
    const parsed = providerString
      .toLowerCase()
      .split(',')
      .map(p => p.trim())
      .filter((p): p is Provider => p === 'allegro' || p === 'olx');

    if (parsed.length > 0) {
      providers = parsed;
    }
  }

  // Get resume setting (enabled by default)
  const resume =
    !process.argv.includes('--no-resume') && process.env.RESUME !== 'false';

  return {
    limit,
    verbose,
    providers,
    resume,
  };
}

export function applyLimit<T>(items: T[], limit: number): T[] {
  if (limit <= 0) {
    return items;
  }
  return items.slice(0, limit);
}

export function formatLimitInfo(total: number, limit: number): string {
  if (limit <= 0) {
    return `Processing all ${total} items`;
  }
  const count = Math.min(limit, total);
  return `Processing ${count} of ${total} items (--limit=${limit})`;
}

export function formatProviderInfo(providers: Provider[]): string {
  return `Using providers: ${providers.join(', ').toUpperCase()}`;
}

