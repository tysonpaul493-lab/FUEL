import fs from 'fs';
let code = fs.readFileSync('src/data/vehicles.js', 'utf8');

// Fix the mangled names and brands
code = code.replace(/name:\s*'([^,]+),\n\s*brand:\s*'([^']+)''/g, (match, name, brand) => {
    return `name: '${name}',\n    brand: '${brand}'`;
});

// Fix the image paths
code = code.replace(/\/images\/([^.]+)_brand_[^.]+\.png/g, (match, name) => {
    return `/images/${name}.png`;
});

fs.writeFileSync('src/data/vehicles.js', code);
