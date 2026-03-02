import fs from 'fs';
import path from 'path';
import { Parser } from 'json2csv';

export interface RouterResult {
  routerName: string;
  lowestPrice: string;
  lowestSource: string;
  lowestLink: string;
  allegroPrice: string;
  olxPrice: string;
}

export function generateHTMLTable(results: RouterResult[], outputDir: string = './output'): string {
  const sorted = results.sort((a, b) => {
    const priceA = a.lowestPrice === 'N/A' ? Infinity : parseFloat(a.lowestPrice);
    const priceB = b.lowestPrice === 'N/A' ? Infinity : parseFloat(b.lowestPrice);
    return priceA - priceB;
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Router Price Comparison</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        h1 { color: #333; text-align: center; }
        .controls { text-align: center; margin: 20px 0; }
        table { width: 100%; border-collapse: collapse; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        th { background: #2c3e50; color: white; padding: 12px; text-align: left; cursor: pointer; }
        th:hover { background: #34495e; }
        td { padding: 12px; border-bottom: 1px solid #ddd; }
        tr:hover { background: #f9f9f9; }
        .price { font-weight: bold; color: #27ae60; }
        .na { color: #e74c3c; }
        a { color: #3498db; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .summary { background: #ecf0f1; padding: 15px; margin: 20px 0; border-radius: 5px; }
        .sort-icon { font-size: 0.8em; margin-left: 5px; }
        .timestamp { color: #999; font-size: 0.9em; text-align: center; margin-top: 20px; }
    </style>
</head>
<body>
    <h1>🔍 Router Price Comparison - Allegro.pl & OLX.pl</h1>
    <div class="summary">
        <p><strong>Total Routers:</strong> ${sorted.length}</p>
        <p><strong>Found Prices:</strong> ${sorted.filter((r) => r.lowestPrice !== 'N/A').length}</p>
        <p><strong>Not Found:</strong> ${sorted.filter((r) => r.lowestPrice === 'N/A').length}</p>
        <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="controls">
        <button onclick="sortTable('price')">Sort by Price</button>
        <button onclick="sortTable('name')">Sort by Router Name</button>
    </div>

    <table id="priceTable">
        <thead>
            <tr>
                <th onclick="sortTable('name')">Router Model <span class="sort-icon">↕</span></th>
                <th onclick="sortTable('price')">Lowest Price (PLN) <span class="sort-icon">↕</span></th>
                <th>Source</th>
                <th>Link</th>
            </tr>
        </thead>
        <tbody>
${sorted
  .map(
    (result) => `
            <tr>
                <td>${result.routerName}</td>
                <td class="${result.lowestPrice === 'N/A' ? 'na' : 'price'}">${result.lowestPrice}</td>
                <td>${result.lowestSource || '-'}</td>
                <td>${result.lowestLink ? `<a href="${result.lowestLink}" target="_blank">View Offer →</a>` : 'N/A'}</td>
            </tr>
`
  )
  .join('')}
        </tbody>
    </table>

    <div class="timestamp">Generated on ${new Date().toISOString()}</div>

    <script>
        let sortDir = { price: 1, name: 1 };
        
        function sortTable(column) {
            const table = document.getElementById('priceTable');
            const rows = Array.from(table.querySelectorAll('tbody tr'));
            
            rows.sort((a, b) => {
                let aVal, bVal;
                
                if (column === 'price') {
                    aVal = a.cells[1].textContent;
                    bVal = b.cells[1].textContent;
                    aVal = aVal === 'N/A' ? Infinity : parseFloat(aVal);
                    bVal = bVal === 'N/A' ? Infinity : parseFloat(bVal);
                } else if (column === 'name') {
                    aVal = a.cells[0].textContent.toLowerCase();
                    bVal = b.cells[0].textContent.toLowerCase();
                }
                
                if (aVal < bVal) return -sortDir[column];
                if (aVal > bVal) return sortDir[column];
                return 0;
            });
            
            sortDir[column] *= -1;
            rows.forEach(row => table.querySelector('tbody').appendChild(row));
        }
    </script>
</body>
</html>`;

  const htmlPath = path.join(outputDir, 'router-prices.html');
  fs.writeFileSync(htmlPath, html);
  console.log(`HTML report saved to: ${htmlPath}`);
  return htmlPath;
}

export function generateCSV(
  results: RouterResult[],
  outputDir: string = './output'
): string | null {
  const csvData = results.map((r) => ({
    'Router Model': r.routerName,
    'Lowest Price (PLN)': r.lowestPrice,
    Source: r.lowestSource || 'N/A',
    'Product Link': r.lowestLink || 'N/A',
    'Allegro Price': r.allegroPrice || 'N/A',
    'OLX Price': r.olxPrice || 'N/A',
  }));

  try {
    const parser = new Parser();
    const csv = parser.parse(csvData);
    const csvPath = path.join(outputDir, 'router-prices.csv');
    fs.writeFileSync(csvPath, csv);
    console.log(`CSV report saved to: ${csvPath}`);
    return csvPath;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Error generating CSV:', error.message);
    }
    return null;
  }
}

export function generateJSON(results: RouterResult[], outputDir: string = './output'): string {
  const jsonPath = path.join(outputDir, 'router-prices.json');
  fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));
  console.log(`JSON report saved to: ${jsonPath}`);
  return jsonPath;
}
