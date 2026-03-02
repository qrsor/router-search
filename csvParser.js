// CSV Parser module
import fs from 'fs';
import csv from 'csv-parser';

export async function parseRoutersFromCSV(csvPath) {
  const routers = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => {
        // Extract brand and model, skip duplicates
        if (row.Brand && row.Model) {
          const routerName = `${row.Brand} ${row.Model}`;
          if (!routers.find(r => r.name === routerName)) {
            routers.push({
              name: routerName,
              brand: row.Brand,
              model: row.Model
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

