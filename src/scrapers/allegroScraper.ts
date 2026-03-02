import axios from 'axios';
import * as cheerio from 'cheerio';

export interface PriceResult {
  title: string;
  price: number;
  priceText: string;
  link: string;
  source: 'Allegro';
}

// Category ID for routers/network devices on Allegro.pl
const ALLEGRO_BASE_URL = 'https://allegro.pl/kategoria/urzadzenia-sieciowe-routery-wifi-i-access-pointy-257731';

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
];

function getRandomUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

function parsePrice(priceText: string): number | null {
  const cleanPrice = priceText.replace(/[^\d,.]/g, '').replace(',', '.');

  const price = parseFloat(cleanPrice);
  return isNaN(price) ? null : price;
}

export async function scrapeAllegro(routerName: string): Promise<PriceResult[]> {
  try {
    const searchQuery = routerName;
    const url = `${ALLEGRO_BASE_URL}?string=${encodeURIComponent(searchQuery)}`;

    const response = await axios.get(url, {
      headers: {
        'User-Agent': getRandomUserAgent(),
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Language': 'pl-PL,pl;q=0.9,en-US;q=0.8,en;q=0.7',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'max-age=0',
        'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
        'Sec-Ch-Ua-Mobile': '?0',
        'Sec-Ch-Ua-Platform': '"Windows"',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
        'Referer': 'https://allegro.pl/',
        'DNT': '1',
        'Connection': 'keep-alive',
      },
      timeout: 15000,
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
            source: 'Allegro',
          });
        }
      }
    });

    return results;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 403) {
        console.error(
          `Allegro 403 Forbidden for "${routerName}": Allegro is blocking the request. ` +
            `Try: 1) Add delay between requests, 2) Check headers, 3) Use proxy`
        );
      } else if (error.response?.status) {
        console.error(
          `Allegro HTTP ${error.response.status} for "${routerName}": ${error.message}`
        );
      } else {
        console.error(`Allegro request error for "${routerName}": ${error.message}`);
      }
    } else if (error instanceof Error) {
      console.error(`Allegro scraping error for "${routerName}": ${error.message}`);
    }
    return [];
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
