import axios from 'axios';
import * as cheerio from 'cheerio';

export interface PriceResult {
  title: string;
  price: number;
  priceText: string;
  link: string;
  source: 'OLX';
}

const OLX_BASE_URL = 'https://www.olx.pl/elektronika/komputery/urzadzenia-sieciowe/routery/q-';

function parsePrice(priceText: string): number | null {
  const cleanPrice = priceText.replace(/[^\d,.]/g, '').replace(',', '.');

  const price = parseFloat(cleanPrice);
  return isNaN(price) ? null : price;
}

function formatOLXLink(link: string | undefined): string {
  if (!link) return '';
  if (link.startsWith('http')) return link;
  return 'https://www.olx.pl' + link;
}

export async function scrapeOLX(routerName: string): Promise<PriceResult[]> {
  try {
    const searchQuery = routerName.toLowerCase().replace(/\s+/g, '-');
    const url = `${OLX_BASE_URL}${encodeURIComponent(searchQuery)}/`;

    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        DNT: '1',
        Connection: 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Cache-Control': 'max-age=0',
        Referer: 'https://www.olx.pl/',
      },
      timeout: 15000,
    });

    const $ = cheerio.load(response.data);
    const results: PriceResult[] = [];

    $('[data-testid="listing-item"]').each((_, elem) => {
      const titleElem = $(elem).find('h6, h4, [data-testid="listing-title"]').first();
      const title = titleElem.text().trim();

      const priceText = $(elem).find('[data-testid="ad-price"]').text().trim();
      const link = $(elem).find('a[href*="/d/"]').first().attr('href');

      if (title && priceText && link) {
        const price = parsePrice(priceText);
        if (price !== null) {
          results.push({
            title,
            price,
            priceText,
            link: formatOLXLink(link),
            source: 'OLX',
          });
        }
      }
    });

    return results;
  } catch (error) {
    if (error instanceof Error) {
      console.error(`OLX scraping error for ${routerName}: ${error.message}`);
    }
    return [];
  }
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
