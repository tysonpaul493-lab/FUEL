import fs from 'fs';

async function test() {
  try {
    const res = await fetch('https://www.goodreturns.in/petrol-price.html');
    const html = await res.text();
    fs.writeFileSync('goodreturns.html', html);
    console.log('Saved html');
  } catch (err) {
    console.error(err);
  }
}
test();
