import axios from 'axios';
import * as cheerio from 'cheerio';

const ALLEGRO_BASE_URL = 'https://allegro.pl/listing';
const USER_AGENTS = [
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36'
];

function getRandomUserAgent() {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

export async function scrapeAllegro(routerName) {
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
    const results = [];

    // Parse Allegro search results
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
    console.error(`Allegro scraping error for ${routerName}:`, error.message);
    return [];
  }
}

function parsePrice(priceText) {
  // Remove PLN symbol, spaces, and convert to number
  const cleanPrice = priceText
    .replace(/[^\d,\.]/g, '')
    .replace(',', '.');

  const price = parseFloat(cleanPrice);
  return isNaN(price) ? null : price;
}

export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

