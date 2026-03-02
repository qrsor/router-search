import fs from 'fs';
import path from 'path';

export interface StoredResult {
  routerName: string;
  lowestPrice: string;
  lowestSource: string;
}

/**
 * Load existing scraping results from JSON file
 * Returns a Set of router names already scraped
 */
export function loadExistingResults(resultsPath: string): Set<string> {
  const scrapedRouters = new Set<string>();

  try {
    if (!fs.existsSync(resultsPath)) {
      return scrapedRouters; // File doesn't exist, return empty set
    }

    const fileContent = fs.readFileSync(resultsPath, 'utf-8');
    const results: StoredResult[] = JSON.parse(fileContent);

    // Extract router names from results
    results.forEach(result => {
      scrapedRouters.add(result.routerName);
    });

    return scrapedRouters;
  } catch (error) {
    if (error instanceof Error) {
      console.warn(`Warning: Could not load existing results: ${error.message}`);
    }
    return scrapedRouters; // Return empty set on error
  }
}

/**
 * Filter items to skip already-scraped ones
 */
export function filterScrapedItems<T extends { routerName: string }>(
  items: T[],
  scrapedNames: Set<string>
): T[] {
  return items.filter(item => !scrapedNames.has(item.routerName));
}

/**
 * Filter routers by name property
 */
export function filterScrapedRouters<T extends { name: string }>(
  routers: T[],
  scrapedNames: Set<string>
): T[] {
  return routers.filter(router => !scrapedNames.has(router.name));
}

/**
 * Get resume information message
 */
export function getResumeInfo(
  scrapedCount: number,
  totalCount: number,
  resumeEnabled: boolean
): string {
  if (!resumeEnabled) {
    return 'Resume disabled - scraping all routers from scratch';
  }

  if (scrapedCount === 0) {
    return `No previous results found - scraping all ${totalCount} routers`;
  }

  const remaining = totalCount - scrapedCount;
  return `Found ${scrapedCount} previously scraped routers - resuming from ${remaining} remaining`;
}

/**
 * Merge existing results with new results
 * Preserves old results and adds new ones
 */
export function mergeResults<T extends { routerName: string }>(
  existingResults: T[],
  newResults: T[]
): T[] {
  // Create a map of router names to results
  const resultMap = new Map<string, T>();

  // Add existing results first
  existingResults.forEach(result => {
    resultMap.set(result.routerName, result);
  });

  // Override with new results (in case of re-scraping)
  newResults.forEach(result => {
    resultMap.set(result.routerName, result);
  });

  // Return merged array
  return Array.from(resultMap.values());
}

/**
 * Load existing results as typed array
 */
export function loadExistingResultsArray<T extends { routerName: string }>(
  resultsPath: string
): T[] {
  try {
    if (!fs.existsSync(resultsPath)) {
      return [];
    }

    const fileContent = fs.readFileSync(resultsPath, 'utf-8');
    const results: T[] = JSON.parse(fileContent);
    return results;
  } catch (error) {
    if (error instanceof Error) {
      console.warn(`Warning: Could not load existing results: ${error.message}`);
    }
    return [];
  }
}



