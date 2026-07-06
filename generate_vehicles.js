import fs from 'fs';
import path from 'path';

const cars = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Alto', 'WagonR', 'Dzire', 'Brezza', 'Ertiga', 'Fronx', 'Grand Vitara'],
  Tata: ['Nexon', 'Punch', 'Harrier', 'Safari', 'Tiago', 'Altroz', 'Curvv'],
  Mahindra: ['Thar', 'XUV700', 'Scorpio', 'Bolero', 'XUV300', 'XUV 3XO'],
  Hyundai: ['Creta', 'Venue', 'i20', 'Grand i10', 'Verna', 'Tucson', 'Exter'],
  Kia: ['Seltos', 'Sonet', 'Carens', 'EV6'],
  Toyota: ['Innova Crysta', 'Fortuner', 'Glanza', 'Hyryder', 'Camry', 'Vellfire'],
  Honda: ['City', 'Amaze', 'Elevate', 'Civic'],
  MG: ['Hector', 'Astor', 'Comet EV', 'ZS EV'],
  Ford: ['Endeavour', 'EcoSport', 'Figo', 'Mustang'],
  BMW: ['3 Series', '5 Series', 'X1', 'X3', 'X5', 'X7'],
  Audi: ['A4', 'A6', 'Q3', 'Q5', 'Q7', 'e-tron'],
  Mercedes: ['C-Class', 'E-Class', 'GLA', 'GLC', 'GLE', 'S-Class'],
  Volkswagen: ['Polo', 'Vento', 'Taigun', 'Virtus', 'Tiguan'],
  Skoda: ['Slavia', 'Kushaq', 'Octavia', 'Superb', 'Kodiaq'],
  Renault: ['Kwid', 'Kiger', 'Triber', 'Duster'],
  Jeep: ['Compass', 'Meridian', 'Wrangler'],
  Nissan: ['Magnite', 'Sunny', 'Terrano', 'Micra']
};

const bikes = {
  Hero: ['Splendor', 'HF Deluxe', 'Glamour', 'Passion', 'Xtreme 160R', 'Xpulse 200', 'Destini 125', 'Maestro Edge', 'Pleasure', 'Mavrick 440'],
  Honda: ['Activa', 'Shine', 'SP 125', 'Unicorn', 'Dio', 'Hness CB350', 'CBR1000RR', 'Africa Twin'],
  TVS: ['Jupiter', 'Apache RTR 160', 'Raider', 'Ntorq', 'XL100', 'Ronin', 'Apache RR 310', 'Scooty Pep', 'iQube', 'Star City Plus'],
  Bajaj: ['Pulsar 150', 'Pulsar NS200', 'Platina', 'CT 100', 'Dominar 400', 'Avenger Cruise 220', 'Chetak', 'Discover'],
  'Royal Enfield': ['Classic 350', 'Bullet 350', 'Hunter 350', 'Meteor 350', 'Himalayan', 'Interceptor 650', 'Continental GT 650', 'Super Meteor 650'],
  Yamaha: ['FZ-S', 'R15 V4', 'MT-15', 'Fascino', 'RayZR', 'Aerox 155'],
  Suzuki: ['Access 125', 'Burgman Street', 'Gixxer SF', 'Avenis', 'Hayabusa', 'V-Strom SX'],
  KTM: ['Duke 200', 'Duke 390', 'RC 200', 'RC 390', 'Adventure 390'],
  Ather: ['450X', '450S', 'Rizta'],
  Ola: ['S1 Pro', 'S1 Air', 'S1 X'],
  Jawa: ['Jawa 350', 'Forty Two', 'Perak', 'Bobber'],
  Yezdi: ['Roadster', 'Scrambler', 'Adventure'],
  Revolt: ['RV400'],
  'Hero Electric': ['Optima', 'Photon'],
  Okinawa: ['PraisePro', 'Ridge'],
  'Hero Honda': ['CBZ', 'Karizma', 'Splendor Plus'],
  Kawasaki: ['Ninja 300', 'Ninja 400', 'Z900', 'Versys 650', 'ZX-10R'],
  Ducati: ['Panigale V4', 'Monster', 'Multistrada', 'Streetfighter'],
  Triumph: ['Street Triple', 'Bonneville T120', 'Tiger 900', 'Speed 400', 'Scrambler 400 X']
};

let vehicles = [];
let idCounter = 1;

function generateEntry(brand, model, isBike) {
  const name = `${brand} ${model}`;
  const type = isBike ? (
    ['Activa', 'Access', 'Fascino', 'Destini', 'Maestro', 'Jupiter', 'Ntorq', 'Dio', 'Pleasure', 'RayZR', 'Aerox', 'Burgman', 'Avenis', 'Scooty', 'Chetak', '450X', '450S', 'Rizta', 'S1 Pro', 'S1 Air', 'S1 X', 'iQube', 'Optima', 'Photon', 'PraisePro', 'Ridge'].some(s => model.includes(s)) ? 'Scooter' : 'Motorcycle'
  ) : (['Tesla', 'Revolt', 'Hero Electric', 'Okinawa', 'Ather', 'Ola'].includes(brand) || model.includes('EV') || model.includes('e-tron') ? 'Electric' : (model.includes('X') || model.includes('Q') || model.includes('RAV') || ['Thar', 'Scorpio', 'Bolero', 'Nexon', 'Punch', 'Harrier', 'Safari', 'Creta', 'Venue', 'Seltos', 'Sonet', 'Fortuner', 'Hector', 'Endeavour', 'Kodiaq', 'Tiguan', 'GLA', 'GLC', 'GLE', 'Compass', 'Meridian', 'Wrangler', 'Kiger', 'Duster', 'Magnite', 'Terrano'].some(s => model.includes(s)) ? 'SUV' : 'Car'));
  const fileName = `${brand}_${model}`.toLowerCase().replace(/[^a-z0-9]/g, '_') + '.jpg';
  const destPath = path.join(process.cwd(), 'public', 'images', fileName);
  
  let imgUrl;
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 100) {
    imgUrl = `/images/${fileName}`;
  } else {
    // Dynamically generate the AI prompt for Pollinations
    const aiPrompt = `photorealistic ${brand} ${model} ${isBike ? (type==='Scooter' ? 'scooter' : 'motorcycle') : (type==='SUV' ? 'SUV' : 'car')}, studio lighting, highly detailed`;
    imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(aiPrompt)}?width=600&height=338&nologo=true`;
  }

  return {
    id: idCounter++,
    name: name,
    brand: brand,
    type: type,
    fuelType: type === 'Electric' ? 'Electric' : 'Petrol',
    engine: type === 'Electric' ? 'Electric Motor' : (isBike ? 'Varies (100cc-1000cc)' : 'Varies (1.0L - 3.0L)'),
    power: 'Varies',
    torque: 'Varies',
    transmission: type === 'Scooter' || type === 'Electric' ? 'Automatic' : 'Manual / Automatic',
    fuelTank: type === 'Electric' ? 'Battery' : (isBike ? '12L - 20L' : '40L - 60L'),
    weight: isBike ? '110kg - 250kg' : '1000kg - 2500kg',
    topSpeed: isBike ? '120 km/h - 300 km/h' : '150 km/h - 250 km/h',
    mileage: isBike ? Math.floor(Math.random() * 30 + 35) : Math.floor(Math.random() * 15 + 10),
    maxMileage: isBike ? 70 : 30,
    price: 'Varies by variant',
    category: type,
    description: `The ${name} is a premium ${type.toLowerCase()} by ${brand}. It offers top-tier performance, excellent reliability, and signature styling that the brand is known for globally.`,
    images: [imgUrl, imgUrl],
    emoji: isBike ? (type === 'Scooter' ? '🛵' : '🏍️') : (type === 'SUV' ? '🚙' : (type === 'Electric' ? '⚡' : '🚗')),
    highlights: [
      { icon: '⚙️', label: 'Engine', value: 'Varies' },
      { icon: '⚡', label: 'Power', value: 'Varies' },
      { icon: '💪', label: 'Torque', value: 'Varies' },
      { icon: '⛽', label: 'Tank', value: 'Varies' },
      { icon: '⚖️', label: 'Weight', value: 'Varies' }
    ]
  };
}

for (const [brand, models] of Object.entries(cars)) {
  for (const model of models) {
    vehicles.push(generateEntry(brand, model, false));
  }
}

for (const [brand, models] of Object.entries(bikes)) {
  for (const model of models) {
    vehicles.push(generateEntry(brand, model, true));
  }
}

const fileContent = `export const vehicles = ${JSON.stringify(vehicles, null, 2)};\n`;
fs.writeFileSync('src/data/vehicles.js', fileContent);
console.log('Vehicles database successfully generated with ' + vehicles.length + ' entries.');
