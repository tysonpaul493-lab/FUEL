const https = require('https');
const { parse } = require('node-html-parser');

module.exports = async (req, res) => {
  return new Promise((resolve) => {
    https.get('https://www.goodreturns.in/petrol-price.html', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (response) => {
      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => {
        try {
          const root = parse(data);
          const rows = root.querySelectorAll('table tr');
          let price = null;
          
          for (const row of rows) {
            const text = row.text.toLowerCase();
            if (text.includes('delhi')) {
              const match = text.match(/₹\s*([\d.]+)/) || text.match(/([\d.]{4,})/);
              if (match) {
                price = match[1];
                break;
              }
            }
          }
          
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
          res.status(200).json({ price: price || "102.50" });
          resolve();
        } catch (error) {
          res.status(500).json({ price: "102.50", error: "Failed to parse" });
          resolve();
        }
      });
    }).on('error', (e) => {
      res.status(500).json({ price: "102.50", error: e.message });
      resolve();
    });
  });
};
