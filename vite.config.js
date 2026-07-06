import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { parse } from 'node-html-parser'

function fuelPricePlugin() {
  return {
    name: 'fuel-price-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/fuel-price') {
          try {
            const fetchRes = await fetch('https://www.goodreturns.in/petrol-price.html', {
              headers: { 'User-Agent': 'Mozilla/5.0' }
            });
            const html = await fetchRes.text();
            const root = parse(html);
            const td = root.querySelectorAll('td').find(t => t.text.includes('New Delhi'));
            if (td) {
               const row = td.closest('tr');
               const cols = row.querySelectorAll('td');
               const priceText = cols[1]?.text.trim();
               const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
               res.setHeader('Content-Type', 'application/json');
               res.end(JSON.stringify({ price }));
               return;
            }
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Price not found' }));
          } catch(e) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: e.message }));
          }
          return;
        }
        next();
      });
    }
  }
}

export default defineConfig({
  plugins: [
    react(),
    fuelPricePlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'FuelCalc',
        short_name: 'FuelCalc',
        description: 'FuelCalc - Premium fuel efficiency calculator and vehicle mileage analyzer.',
        theme_color: '#0a0e17',
        background_color: '#0a0e17',
        display: 'standalone',
        icons: [
          {
            src: 'favicon.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: 'favicon.svg',
            sizes: '512x512',
            type: 'image/svg+xml'
          },
          {
            src: 'favicon.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
})
