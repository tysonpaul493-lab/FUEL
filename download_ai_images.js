import fs from 'fs';
import https from 'https';
import path from 'path';

import { vehicles } from './src/data/vehicles.js';

const imageDir = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
      } else if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307 || res.statusCode === 308) {
        // Handle redirect
        downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      } else {
        reject(new Error(`Status ${res.statusCode}`));
      }
    }).on('error', reject);
  });
}

async function startDownload() {
  const tasks = [];

  for (const v of vehicles) {
    const fileName = `${v.brand}_${v.name.replace(v.brand, '').trim()}`.toLowerCase().replace(/[^a-z0-9]/g, '_') + '.jpg';
    const dest = path.join(imageDir, fileName);
    
    if (fs.existsSync(dest) && fs.statSync(dest).size > 100) {
      continue; 
    }
    
    const isBike = v.category === 'Motorcycle' || v.category === 'Scooter';
    const typeLabel = isBike ? (v.category === 'Scooter' ? 'scooter' : 'motorcycle') : (v.category === 'SUV' ? 'SUV' : 'car');
    const aiPrompt = `photorealistic highly detailed ${v.brand} ${v.name.replace(v.brand, '').trim()} ${typeLabel}, clean minimalist studio setting, sharp focus, professional automotive photography, vibrant colors`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(aiPrompt)}?width=600&height=338&nologo=true`;
    
    tasks.push({ url, dest, name: v.name, fileName });
  }

  console.log(`Starting download for ${tasks.length} missing images sequentially to avoid rate limits...`);
  
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    console.log(`Downloading ${i+1} of ${tasks.length}...`);
    let success = false;
    let retries = 10;
    while (!success && retries > 0) {
      try {
        await downloadImage(task.url, task.dest);
        console.log(` + Downloaded: ${task.name}`);
        success = true;
      } catch (err) {
        if (err.message.includes('429') || err.message.includes('500') || err.message.includes('502')) {
          console.error(` - Rate limited or server error (${err.message}) for ${task.name}, waiting 5s...`);
          await new Promise(r => setTimeout(r, 5000));
          retries--;
        } else {
          console.error(` - Failed: ${task.name} (${err.message})`);
          break; // Don't retry other errors endlessly
        }
      }
    }
    await new Promise(r => setTimeout(r, 2000));
  }
  
  console.log("All downloads complete!");
}

startDownload();
