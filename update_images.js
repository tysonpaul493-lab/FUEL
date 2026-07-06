import fs from 'fs';
let code = fs.readFileSync('src/data/vehicles.js', 'utf8');
let newCode = code.replace(/name:\s*'([^']+)'/g, (match, name) => { return 'NAME_MARKER_' + name; });
let parts = newCode.split('NAME_MARKER_');
let finalCode = parts[0];
for (let i = 1; i < parts.length; i++) {
  let name = parts[i].substring(0, parts[i].indexOf("',"));
  let rest = parts[i].substring(parts[i].indexOf("',"));
  const filename = name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.png';
  rest = rest.replace(/images:\s*\[[\s\S]*?\],/, `images: [\n      '/images/${filename}',\n      '/images/${filename}'\n    ],`);
  finalCode += 'name: \'' + name + '\'' + rest;
}
fs.writeFileSync('src/data/vehicles.js', finalCode);
