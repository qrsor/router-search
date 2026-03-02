import axios, { AxiosInstance } from 'axios';
import * as cheerio from 'cheerio';

export interface PriceResult {
  title: string;
  price: number;
  priceText: string;
  link: string;
  source: 'Allegro';
}

const ALLEGRO_BASE_URL = 'https://allegro.pl/listing';
const USER_AGENTS = [
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'
];

function getRandomUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

function parsePrice(priceText: string): number | null {
  const cleanPrice = priceText
    .replace(/[^\d,\.]/g, '')
    .replace(',', '.');

  const price = parseFloat(cleanPrice);
  return isNaN(price) ? null : price;
}

export async function scrapeAllegro(routerName: string): Promise<PriceResult[]> {
  try {
    const searchQuery = `${routerName} router`;
    const url = `${ALLEGRO_BASE_URL}?string=${encodeURIComponent(searchQuery)}`;

    const response = await axios.get(url, {
      headers: {
        'User-Agent': getRandomUserAgent(),
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Referer': 'https://allegro.pl/'
      },
      timeout: 10000
    });

    const $ = cheerio.load(response.data);
    const results: PriceResult[] = [];

    $('article[data-testid="listing-item"]').each((_, elem) => {
      const title = $(elem).find('a[data-testid="listing-item-title"]').text().trim();
      const priceText = $(elem).find('span[data-testid="price"]').text().trim();
      const link = $(elem).find('a[data-testid="listing-item-title"]').attr('href');

      if (title && priceText && link) {
        const price = parsePrice(priceText);
        if (price !== null) {
          results.push({
            title,
            price,
            priceText,
            link,
            source: 'Allegro'
          });
        }
      }
    });

    return results;
  } catch (error) {
    if (error instanceof Error) {
      console.error(`Allegro scraping error for ${routerName}: ${error.message}`);
    }
    return [];
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

