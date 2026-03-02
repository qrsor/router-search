import fs from 'fs';
import path from 'path';

export class ProgressTracker {
  constructor(totalItems, outputDir = './output') {
    this.totalItems = totalItems;
    this.processedItems = 0;
    this.failedItems = [];
    this.successItems = [];
    this.startTime = Date.now();
    this.outputDir = outputDir;
    this.logFile = path.join(outputDir, 'scraping-progress.log');

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(this.logFile, `[${this.getTimestamp()}] Starting scrape of ${totalItems} routers\n`);
  }

  getTimestamp() {
    return new Date().toISOString();
  }

  updateProgress(item, status = 'processing') {
    this.processedItems++;
    const percentage = ((this.processedItems / this.totalItems) * 100).toFixed(1);
    const elapsed = this.getElapsedTime();
    const eta = this.estimateRemainingTime();

    const progressMsg = `[${this.getTimestamp()}] ${this.processedItems}/${this.totalItems} (${percentage}%) | ${item} | ${status} | ${elapsed}s elapsed | ${eta}s ETA`;
    console.log(progressMsg);
    this.logToFile(progressMsg);

    if (status === 'success') {
      this.successItems.push(item);
    } else if (status === 'error') {
      this.failedItems.push(item);
    }
  }

  logToFile(message) {
    fs.appendFileSync(this.logFile, message + '\n');
  }

  getElapsedTime() {
    return Math.floor((Date.now() - this.startTime) / 1000);
  }

  estimateRemainingTime() {
    if (this.processedItems === 0) return 0;
    const avgTimePerItem = (Date.now() - this.startTime) / this.processedItems;
    const remainingItems = this.totalItems - this.processedItems;
    return Math.ceil((avgTimePerItem * remainingItems) / 1000);
  }

  complete() {
    const totalTime = this.getElapsedTime();
    const successRate = ((this.successItems.length / this.totalItems) * 100).toFixed(1);
    const summary = `\n=== COMPLETE === Total: ${this.totalItems} | Success: ${this.successItems.length} | Failed: ${this.failedItems.length} | Rate: ${successRate}% | Time: ${totalTime}s`;
    console.log(summary);
    this.logToFile(summary);
    return {
      total: this.totalItems,
      successful: this.successItems.length,
      failed: this.failedItems.length,
      successRate: parseFloat(successRate),
      totalTime: totalTime,
      failedItems: this.failedItems
    };
  }
}

