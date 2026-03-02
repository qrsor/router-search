import fs from 'fs';
import csv from 'csv-parser';

export interface Router {
  name: string;
  brand: string;
  model: string;
}

interface CSVRow {
  Brand?: string;
  Model?: string;
  [key: string]: string | undefined;
}

export async function parseRoutersFromCSV(csvPath: string): Promise<Router[]> {
  const routers: Router[] = [];
  const seenRouters = new Set<string>();

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row: CSVRow) => {
        // Extract brand and model, skip duplicates
        if (row.Brand && row.Model) {
          const routerName = `${row.Brand} ${row.Model}`;
          if (!seenRouters.has(routerName)) {
            seenRouters.add(routerName);
            routers.push({
              name: routerName,
              brand: row.Brand,
              model: row.Model,
            });
          }
        }
      })
      .on('end', () => {
        resolve(routers);
      })
      .on('error', reject);
  });
}
