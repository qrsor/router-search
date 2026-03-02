/**
 * Configuration utility for limiting scraping
 * Supports:
 *   - Environment variable: LIMIT=10
 *   - Command-line argument: --limit=10
 *   - Defaults to unlimited (0)
 */

export interface Config {
  limit: number; // 0 = unlimited
  verbose: boolean;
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

  return {
    limit,
    verbose,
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

