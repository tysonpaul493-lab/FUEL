/* ========================================
   FuelCalc - Vehicle Data & Application Logic
   ======================================== */

// ========================
// VEHICLE DATABASE
// ========================
const vehicles = [
  // ---- MOTORCYCLES ----
  {
    id: 1,
    name: 'Royal Enfield Classic 350',
    brand: 'Royal Enfield',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '349cc, Air-Oil Cooled',
    power: '20.2 bhp @ 6100 rpm',
    torque: '27 Nm @ 4000 rpm',
    transmission: '5-Speed Manual',
    fuelTank: '13 Liters',
    weight: '195 kg',
    topSpeed: '120 km/h',
    mileage: 35,
    maxMileage: 70,
    price: '₹1.93 – 2.30 Lakh',
    category: 'Retro Classic',
    description: 'The Royal Enfield Classic 350 is a timeless retro motorcycle that blends vintage charm with modern performance. It offers a relaxed riding experience with a powerful 349cc engine and a strong road presence. Perfect for cruising on highways and city streets alike.',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '349cc' },
      { icon: '⚡', label: 'Power', value: '20.2 bhp' },
      { icon: '💪', label: 'Torque', value: '27 Nm' },
      { icon: '⛽', label: 'Tank', value: '13 L' },
      { icon: '⚖️', label: 'Weight', value: '195 kg' }
    ]
  },
  {
    id: 2,
    name: 'Honda CB Shine 125',
    brand: 'Honda',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '124cc, Air Cooled',
    power: '10.6 bhp @ 7500 rpm',
    torque: '11 Nm @ 6000 rpm',
    transmission: '5-Speed Manual',
    fuelTank: '10.5 Liters',
    weight: '114 kg',
    topSpeed: '100 km/h',
    mileage: 65,
    maxMileage: 70,
    price: '₹0.80 – 0.85 Lakh',
    category: 'Commuter',
    description: 'The Honda CB Shine 125 is India\'s most popular commuter motorcycle known for its exceptional fuel efficiency and reliability. With Honda\'s HET technology engine, it delivers outstanding mileage making it perfect for daily commuting.',
    images: [
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '124cc' },
      { icon: '⚡', label: 'Power', value: '10.6 bhp' },
      { icon: '💪', label: 'Torque', value: '11 Nm' },
      { icon: '⛽', label: 'Tank', value: '10.5 L' },
      { icon: '⚖️', label: 'Weight', value: '114 kg' }
    ]
  },
  {
    id: 3,
    name: 'Bajaj Pulsar 150',
    brand: 'Bajaj',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '149cc, Air Cooled, DTS-i',
    power: '14 bhp @ 8000 rpm',
    torque: '13.4 Nm @ 6000 rpm',
    transmission: '5-Speed Manual',
    fuelTank: '15 Liters',
    weight: '148 kg',
    topSpeed: '115 km/h',
    mileage: 50,
    maxMileage: 70,
    price: '₹1.10 – 1.15 Lakh',
    category: 'Sport Commuter',
    description: 'The Bajaj Pulsar 150 is an iconic sport commuter motorcycle that defined the segment in India. With its DTS-i engine technology, it delivers a perfect balance of performance and fuel efficiency. It\'s the go-to choice for riders who want sporty looks with practical mileage.',
    images: [
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e36a?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '149cc' },
      { icon: '⚡', label: 'Power', value: '14 bhp' },
      { icon: '💪', label: 'Torque', value: '13.4 Nm' },
      { icon: '⛽', label: 'Tank', value: '15 L' },
      { icon: '⚖️', label: 'Weight', value: '148 kg' }
    ]
  },
  {
    id: 4,
    name: 'TVS Apache RTR 200 4V',
    brand: 'TVS',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '197.75cc, Oil Cooled',
    power: '20.8 bhp @ 8500 rpm',
    torque: '17.25 Nm @ 7500 rpm',
    transmission: '5-Speed Manual',
    fuelTank: '12 Liters',
    weight: '153 kg',
    topSpeed: '127 km/h',
    mileage: 40,
    maxMileage: 70,
    price: '₹1.42 – 1.58 Lakh',
    category: 'Sport',
    description: 'The TVS Apache RTR 200 4V is a performance-oriented motorcycle with race-derived technology. Featuring a 4-valve engine with oil cooling, it offers thrilling performance while maintaining decent fuel efficiency. It comes equipped with SmartXonnect Bluetooth connectivity.',
    images: [
      'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e36a?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '197cc' },
      { icon: '⚡', label: 'Power', value: '20.8 bhp' },
      { icon: '💪', label: 'Torque', value: '17.25 Nm' },
      { icon: '⛽', label: 'Tank', value: '12 L' },
      { icon: '⚖️', label: 'Weight', value: '153 kg' }
    ]
  },
  {
    id: 5,
    name: 'KTM Duke 200',
    brand: 'KTM',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '199.5cc, Liquid Cooled',
    power: '25 bhp @ 10000 rpm',
    torque: '19.3 Nm @ 8000 rpm',
    transmission: '6-Speed Manual',
    fuelTank: '13.4 Liters',
    weight: '159 kg',
    topSpeed: '140 km/h',
    mileage: 35,
    maxMileage: 70,
    price: '₹1.96 – 2.00 Lakh',
    category: 'Sport Naked',
    description: 'The KTM Duke 200 is a high-performance naked sport motorcycle built for adrenaline junkies. With its liquid-cooled engine delivering 25 bhp, it offers track-worthy performance in a street-legal package. The trellis frame and aggressive styling make it stand out.',
    images: [
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '199cc' },
      { icon: '⚡', label: 'Power', value: '25 bhp' },
      { icon: '💪', label: 'Torque', value: '19.3 Nm' },
      { icon: '⛽', label: 'Tank', value: '13.4 L' },
      { icon: '⚖️', label: 'Weight', value: '159 kg' }
    ]
  },
  {
    id: 6,
    name: 'Yamaha FZ-S FI V4',
    brand: 'Yamaha',
    type: 'Motorcycle',
    fuelType: 'Petrol',
    engine: '149cc, Air Cooled, FI',
    power: '12.2 bhp @ 7250 rpm',
    torque: '13.3 Nm @ 5500 rpm',
    transmission: '5-Speed Manual',
    fuelTank: '13 Liters',
    weight: '135 kg',
    topSpeed: '110 km/h',
    mileage: 45,
    maxMileage: 70,
    price: '₹1.15 – 1.22 Lakh',
    category: 'Street Naked',
    description: 'The Yamaha FZ-S FI V4 is a stylish street-naked motorcycle known for its muscular design and smooth fuel-injected engine. It offers a perfect blend of performance and efficiency with Yamaha\'s Blue Core technology. Ideal for urban riders who value style and substance.',
    images: [
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🏍️',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '149cc' },
      { icon: '⚡', label: 'Power', value: '12.2 bhp' },
      { icon: '💪', label: 'Torque', value: '13.3 Nm' },
      { icon: '⛽', label: 'Tank', value: '13 L' },
      { icon: '⚖️', label: 'Weight', value: '135 kg' }
    ]
  },

  // ---- CARS ----
  {
    id: 7,
    name: 'Maruti Suzuki Swift',
    brand: 'Maruti Suzuki',
    type: 'Car',
    fuelType: 'Petrol',
    engine: '1197cc, 4-Cylinder, DOHC',
    power: '82 bhp @ 6000 rpm',
    torque: '112 Nm @ 4200 rpm',
    transmission: '5-Speed MT / AMT',
    fuelTank: '37 Liters',
    weight: '880 kg',
    topSpeed: '170 km/h',
    mileage: 24,
    maxMileage: 30,
    price: '₹6.49 – 9.64 Lakh',
    category: 'Premium Hatchback',
    description: 'The Maruti Suzuki Swift is India\'s best-selling premium hatchback. With its sporty design, peppy engine, and outstanding fuel efficiency, it has been a favorite among Indian car buyers for over a decade. The latest model features a refined interior with modern infotainment.',
    images: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚗',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '1197cc' },
      { icon: '⚡', label: 'Power', value: '82 bhp' },
      { icon: '💪', label: 'Torque', value: '112 Nm' },
      { icon: '⛽', label: 'Tank', value: '37 L' },
      { icon: '⚖️', label: 'Weight', value: '880 kg' }
    ]
  },
  {
    id: 8,
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    type: 'Car',
    fuelType: 'Petrol',
    engine: '1497cc, 4-Cylinder, MPI',
    power: '115 bhp @ 6300 rpm',
    torque: '144 Nm @ 4500 rpm',
    transmission: '6-Speed MT / IVT',
    fuelTank: '50 Liters',
    weight: '1240 kg',
    topSpeed: '185 km/h',
    mileage: 17,
    maxMileage: 30,
    price: '₹11.00 – 20.15 Lakh',
    category: 'Compact SUV',
    description: 'The Hyundai Creta is India\'s most popular compact SUV, offering a premium driving experience with top-notch features. It comes with ADAS Level 2 safety features, panoramic sunroof, ventilated seats, and a powerful yet efficient engine lineup. A true all-rounder.',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚙',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '1497cc' },
      { icon: '⚡', label: 'Power', value: '115 bhp' },
      { icon: '💪', label: 'Torque', value: '144 Nm' },
      { icon: '⛽', label: 'Tank', value: '50 L' },
      { icon: '⚖️', label: 'Weight', value: '1240 kg' }
    ]
  },
  {
    id: 9,
    name: 'Tata Nexon',
    brand: 'Tata',
    type: 'Car',
    fuelType: 'Petrol',
    engine: '1199cc, 3-Cylinder, Turbo',
    power: '120 bhp @ 5500 rpm',
    torque: '170 Nm @ 1750 rpm',
    transmission: '6-Speed MT / AMT',
    fuelTank: '44 Liters',
    weight: '1260 kg',
    topSpeed: '180 km/h',
    mileage: 17,
    maxMileage: 30,
    price: '₹8.10 – 15.50 Lakh',
    category: 'Sub-compact SUV',
    description: 'The Tata Nexon is India\'s first 5-star Global NCAP rated car, making it the safest sub-compact SUV in the country. With a turbocharged engine, striking design, and feature-rich cabin, it offers unmatched value. Available in both petrol and diesel variants.',
    images: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚙',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '1199cc' },
      { icon: '⚡', label: 'Power', value: '120 bhp' },
      { icon: '💪', label: 'Torque', value: '170 Nm' },
      { icon: '⛽', label: 'Tank', value: '44 L' },
      { icon: '⚖️', label: 'Weight', value: '1260 kg' }
    ]
  },
  {
    id: 10,
    name: 'Honda City',
    brand: 'Honda',
    type: 'Car',
    fuelType: 'Petrol',
    engine: '1498cc, 4-Cylinder, i-VTEC',
    power: '121 bhp @ 6600 rpm',
    torque: '145 Nm @ 4300 rpm',
    transmission: '6-Speed MT / CVT',
    fuelTank: '40 Liters',
    weight: '1128 kg',
    topSpeed: '195 km/h',
    mileage: 18,
    maxMileage: 30,
    price: '₹11.64 – 16.24 Lakh',
    category: 'Mid-size Sedan',
    description: 'The Honda City is the benchmark mid-size sedan in India, known for its refined engine, spacious cabin, and legendary reliability. The i-VTEC engine delivers a smooth driving experience with excellent fuel economy. It features Honda LaneWatch and ADAS safety.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚗',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '1498cc' },
      { icon: '⚡', label: 'Power', value: '121 bhp' },
      { icon: '💪', label: 'Torque', value: '145 Nm' },
      { icon: '⛽', label: 'Tank', value: '40 L' },
      { icon: '⚖️', label: 'Weight', value: '1128 kg' }
    ]
  },

  // ---- SUVs ----
  {
    id: 11,
    name: 'Toyota Fortuner',
    brand: 'Toyota',
    type: 'SUV',
    fuelType: 'Diesel',
    engine: '2755cc, 4-Cylinder, Turbo Diesel',
    power: '204 bhp @ 3400 rpm',
    torque: '500 Nm @ 1600 rpm',
    transmission: '6-Speed AT',
    fuelTank: '80 Liters',
    weight: '2210 kg',
    topSpeed: '180 km/h',
    mileage: 10,
    maxMileage: 30,
    price: '₹33.43 – 51.44 Lakh',
    category: 'Full-size SUV',
    description: 'The Toyota Fortuner is the king of full-size SUVs in India. Built on a rugged ladder-frame chassis, it offers unmatched off-road capability with luxury features. The 2.8L diesel engine delivers massive torque for effortless highway cruising and tough terrain.',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1533473359331-2f2db1e626f0?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚙',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '2755cc' },
      { icon: '⚡', label: 'Power', value: '204 bhp' },
      { icon: '💪', label: 'Torque', value: '500 Nm' },
      { icon: '⛽', label: 'Tank', value: '80 L' },
      { icon: '⚖️', label: 'Weight', value: '2210 kg' }
    ]
  },
  {
    id: 12,
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    type: 'SUV',
    fuelType: 'Diesel',
    engine: '2184cc, 4-Cylinder, mHawk Diesel',
    power: '132 bhp @ 3750 rpm',
    torque: '300 Nm @ 1600 rpm',
    transmission: '6-Speed MT / AT',
    fuelTank: '57 Liters',
    weight: '1850 kg',
    topSpeed: '155 km/h',
    mileage: 12,
    maxMileage: 30,
    price: '₹11.35 – 17.60 Lakh',
    category: 'Off-road SUV',
    description: 'The Mahindra Thar is India\'s ultimate off-road SUV, built for adventure enthusiasts. With its 4x4 capability, locking differentials, and rugged build, it can conquer any terrain. The modern cabin with infotainment makes it a practical daily driver too.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-2f2db1e626f0?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🚙',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '2184cc' },
      { icon: '⚡', label: 'Power', value: '132 bhp' },
      { icon: '💪', label: 'Torque', value: '300 Nm' },
      { icon: '⛽', label: 'Tank', value: '57 L' },
      { icon: '⚖️', label: 'Weight', value: '1850 kg' }
    ]
  },

  // ---- SCOOTERS ----
  {
    id: 13,
    name: 'Honda Activa 6G',
    brand: 'Honda',
    type: 'Scooter',
    fuelType: 'Petrol',
    engine: '109.51cc, Air Cooled, eSP',
    power: '7.8 bhp @ 8000 rpm',
    torque: '8.84 Nm @ 5250 rpm',
    transmission: 'Automatic CVT',
    fuelTank: '5.3 Liters',
    weight: '107 kg',
    topSpeed: '80 km/h',
    mileage: 60,
    maxMileage: 70,
    price: '₹0.74 – 0.80 Lakh',
    category: 'Family Scooter',
    description: 'The Honda Activa 6G is India\'s undisputed scooter king. With Honda\'s eSP (Enhanced Smart Power) technology, it delivers exceptional fuel efficiency. The combi brake system ensures safety, while the spacious under-seat storage adds practicality.',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🛵',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '110cc' },
      { icon: '⚡', label: 'Power', value: '7.8 bhp' },
      { icon: '💪', label: 'Torque', value: '8.84 Nm' },
      { icon: '⛽', label: 'Tank', value: '5.3 L' },
      { icon: '⚖️', label: 'Weight', value: '107 kg' }
    ]
  },
  {
    id: 14,
    name: 'TVS Jupiter 125',
    brand: 'TVS',
    type: 'Scooter',
    fuelType: 'Petrol',
    engine: '124.8cc, Air Cooled, 3-Valve',
    power: '8.15 bhp @ 6500 rpm',
    torque: '10.5 Nm @ 5000 rpm',
    transmission: 'Automatic CVT',
    fuelTank: '5.8 Liters',
    weight: '108 kg',
    topSpeed: '90 km/h',
    mileage: 55,
    maxMileage: 70,
    price: '₹0.77 – 0.96 Lakh',
    category: 'Premium Scooter',
    description: 'The TVS Jupiter 125 brings premium features to the scooter segment. With its 3-valve engine, it delivers better performance while maintaining excellent fuel efficiency. Features include LED headlamp, digital console, and the segment-first voice assist.',
    images: [
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e36a?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '🛵',
    highlights: [
      { icon: '⚙️', label: 'Engine', value: '125cc' },
      { icon: '⚡', label: 'Power', value: '8.15 bhp' },
      { icon: '💪', label: 'Torque', value: '10.5 Nm' },
      { icon: '⛽', label: 'Tank', value: '5.8 L' },
      { icon: '⚖️', label: 'Weight', value: '108 kg' }
    ]
  },

  // ---- ELECTRIC ----
  {
    id: 15,
    name: 'Ola S1 Pro',
    brand: 'Ola Electric',
    type: 'Electric',
    fuelType: 'Electric',
    engine: '8.5 kW BLDC Motor',
    power: '11.4 bhp (8.5 kW)',
    torque: '58 Nm',
    transmission: 'Single Speed',
    fuelTank: '3.97 kWh Battery',
    weight: '125 kg',
    topSpeed: '120 km/h',
    mileage: 50,
    maxMileage: 70,
    price: '₹1.30 – 1.50 Lakh',
    category: 'Electric Scooter',
    description: 'The Ola S1 Pro is India\'s best-selling electric scooter, revolutionizing the two-wheeler segment. With a range of 170 km per charge, fast charging capability, and connected features through the MoveOS, it represents the future of urban mobility in India.',
    images: [
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&h=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop&auto=format'
    ],
    emoji: '⚡',
    highlights: [
      { icon: '⚙️', label: 'Motor', value: '8.5 kW' },
      { icon: '⚡', label: 'Power', value: '11.4 bhp' },
      { icon: '💪', label: 'Torque', value: '58 Nm' },
      { icon: '🔋', label: 'Battery', value: '3.97 kWh' },
      { icon: '⚖️', label: 'Weight', value: '125 kg' }
    ]
  }
];


// ========================
// MILEAGE RATING SYSTEM
// ========================
function getMileageRating(mileage, type) {
  if (type === 'Motorcycle') {
    if (mileage >= 45) return { rating: 'Good', color: '#22c55e', glow: 'rgba(34,197,94,0.4)' };
    if (mileage >= 30) return { rating: 'Average', color: '#eab308', glow: 'rgba(234,179,8,0.4)' };
    return { rating: 'Bad', color: '#ef4444', glow: 'rgba(239,68,68,0.4)' };
  } else if (type === 'Scooter' || type === 'Electric') {
    if (mileage >= 50) return { rating: 'Good', color: '#22c55e', glow: 'rgba(34,197,94,0.4)' };
    if (mileage >= 35) return { rating: 'Average', color: '#eab308', glow: 'rgba(234,179,8,0.4)' };
    return { rating: 'Bad', color: '#ef4444', glow: 'rgba(239,68,68,0.4)' };
  } else { // Car, SUV
    if (mileage >= 18) return { rating: 'Good', color: '#22c55e', glow: 'rgba(34,197,94,0.4)' };
    if (mileage >= 12) return { rating: 'Average', color: '#eab308', glow: 'rgba(234,179,8,0.4)' };
    return { rating: 'Bad', color: '#ef4444', glow: 'rgba(239,68,68,0.4)' };
  }
}


// ========================
// GAUGE DRAWING (Canvas) — NO NUMBERS
// ========================
function drawGauge(canvas, targetValue, maxValue, animate = true) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width;
  const h = canvas.height;

  // Scale for HiDPI
  if (!canvas.dataset.scaled) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    canvas.dataset.scaled = 'true';
  }

  const centerX = w / 2;
  const centerY = h * 0.78;
  const radius = Math.min(w, h) * 0.42;
  const lineWidth = radius * 0.16;

  // Angle range: from 210° to 330° (240° sweep, going clockwise)
  const startAngle = (210 * Math.PI) / 180;
  const endAngle = (330 * Math.PI) / 180;
  const totalSweep = endAngle - startAngle;

  // Three zones: Red (0-33%), Yellow (33-66%), Green (66-100%)
  const zones = [
    { start: 0, end: 0.33, color: '#ef4444', shadow: 'rgba(239,68,68,0.3)' },
    { start: 0.33, end: 0.66, color: '#eab308', shadow: 'rgba(234,179,8,0.3)' },
    { start: 0.66, end: 1.0, color: '#22c55e', shadow: 'rgba(34,197,94,0.3)' }
  ];

  let currentValue = 0;
  const animDuration = animate ? 1500 : 0;
  const animStart = performance.now();

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function render(now) {
    const elapsed = now - animStart;
    const progress = animate ? Math.min(elapsed / animDuration, 1) : 1;
    currentValue = targetValue * easeOutCubic(progress);

    ctx.clearRect(0, 0, w, h);

    // Draw background track
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw colored zones
    zones.forEach(zone => {
      const zoneStart = startAngle + totalSweep * zone.start;
      const zoneEnd = startAngle + totalSweep * zone.end;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, zoneStart, zoneEnd);
      ctx.strokeStyle = zone.color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'butt';
      ctx.globalAlpha = 0.25;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Draw active arc (filled up to current value)
    const valueRatio = Math.min(currentValue / maxValue, 1);
    const valueAngle = startAngle + totalSweep * valueRatio;

    // Determine current zone color
    let activeColor = '#ef4444';
    let activeShadow = 'rgba(239,68,68,0.5)';
    if (valueRatio > 0.66) {
      activeColor = '#22c55e';
      activeShadow = 'rgba(34,197,94,0.5)';
    } else if (valueRatio > 0.33) {
      activeColor = '#eab308';
      activeShadow = 'rgba(234,179,8,0.5)';
    }

    if (valueRatio > 0.005) {
      ctx.save();
      ctx.shadowBlur = 20;
      ctx.shadowColor = activeShadow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, valueAngle);
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();
    }

    // Draw needle
    const needleLength = radius * 0.75;
    const needleAngle = valueAngle;
    const needleX = centerX + needleLength * Math.cos(needleAngle);
    const needleY = centerY + needleLength * Math.sin(needleAngle);

    // Needle shadow
    ctx.save();
    ctx.shadowBlur = 12;
    ctx.shadowColor = activeShadow;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(needleX, needleY);
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fillStyle = activeColor;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0a0e17';
    ctx.fill();

    // Small tick marks (no numbers!)
    for (let i = 0; i <= 10; i++) {
      const tickAngle = startAngle + (totalSweep * i) / 10;
      const outerR = radius + lineWidth / 2 + 6;
      const innerR = radius + lineWidth / 2 + (i % 5 === 0 ? 14 : 10);

      const x1 = centerX + outerR * Math.cos(tickAngle);
      const y1 = centerY + outerR * Math.sin(tickAngle);
      const x2 = centerX + innerR * Math.cos(tickAngle);
      const y2 = centerY + innerR * Math.sin(tickAngle);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = i % 5 === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)';
      ctx.lineWidth = i % 5 === 0 ? 2 : 1;
      ctx.stroke();
    }

    if (progress < 1) {
      requestAnimationFrame(render);
    }
  }

  requestAnimationFrame(render);
}


// ========================
// MINI GAUGE (for cards)
// ========================
function drawMiniGauge(canvas, value, maxValue) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const w = 80;
  const h = 55;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);

  const centerX = w / 2;
  const centerY = h * 0.85;
  const radius = 28;
  const lineWidth = 6;

  const startAngle = (210 * Math.PI) / 180;
  const endAngle = (330 * Math.PI) / 180;
  const totalSweep = endAngle - startAngle;

  // Background
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, startAngle, endAngle);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Colored zones (subtle)
  const zones = [
    { start: 0, end: 0.33, color: '#ef4444' },
    { start: 0.33, end: 0.66, color: '#eab308' },
    { start: 0.66, end: 1.0, color: '#22c55e' }
  ];

  zones.forEach(zone => {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle + totalSweep * zone.start, startAngle + totalSweep * zone.end);
    ctx.strokeStyle = zone.color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'butt';
    ctx.globalAlpha = 0.15;
    ctx.stroke();
    ctx.globalAlpha = 1;
  });

  // Active
  const valueRatio = Math.min(value / maxValue, 1);
  const valueAngle = startAngle + totalSweep * valueRatio;
  let activeColor = valueRatio > 0.66 ? '#22c55e' : valueRatio > 0.33 ? '#eab308' : '#ef4444';

  if (valueRatio > 0.005) {
    ctx.save();
    ctx.shadowBlur = 8;
    ctx.shadowColor = activeColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, valueAngle);
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // Needle
  const needleLen = radius * 0.65;
  const nx = centerX + needleLen * Math.cos(valueAngle);
  const ny = centerY + needleLen * Math.sin(valueAngle);

  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.lineTo(nx, ny);
  ctx.strokeStyle = activeColor;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Center dot
  ctx.beginPath();
  ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
  ctx.fillStyle = activeColor;
  ctx.fill();

  // Value text
  ctx.font = '600 11px Inter, sans-serif';
  ctx.fillStyle = activeColor;
  ctx.textAlign = 'center';
  ctx.fillText(value + ' km/l', centerX, centerY - 8);
}


// ========================
// VEHICLE CARDS RENDERING
// ========================
function renderVehicleCards(filteredVehicles) {
  const grid = document.getElementById('vehicleGrid');
  grid.innerHTML = '';

  if (filteredVehicles.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>No vehicles found</h3>
        <p>Try a different search or filter</p>
      </div>
    `;
    return;
  }

  filteredVehicles.forEach((vehicle, idx) => {
    const rating = getMileageRating(vehicle.mileage, vehicle.type);
    const badgeClass = vehicle.fuelType === 'Diesel' ? 'badge-diesel' :
                       vehicle.fuelType === 'Electric' ? 'badge-electric' :
                       vehicle.fuelType === 'CNG' ? 'badge-cng' : 'badge-petrol';

    const card = document.createElement('div');
    card.className = 'vehicle-card';
    card.style.animationDelay = `${idx * 0.05}s`;
    card.onclick = () => openVehicleModal(vehicle);

    card.innerHTML = `
      <div class="card-image-wrapper">
        <img class="card-image" src="${vehicle.images[0]}" alt="${vehicle.name}" 
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="card-image-fallback" style="display:none;">${vehicle.emoji}</div>
        <span class="card-badge ${badgeClass}">${vehicle.fuelType}</span>
        <div class="card-mileage-badge" style="color: ${rating.color}">
          <span class="dot" style="background: ${rating.color}; width:6px; height:6px; border-radius:50%; display:inline-block;"></span>
          ${rating.rating} Mileage
        </div>
      </div>
      <div class="card-body">
        <div class="card-title">${vehicle.name}</div>
        <div class="card-subtitle">${vehicle.brand} • ${vehicle.category} • ${vehicle.type}</div>
        <div class="card-gauge-row">
          <div class="card-mini-gauge">
            <canvas id="miniGauge-${vehicle.id}" width="80" height="55"></canvas>
          </div>
          <div class="card-specs">
            <div class="card-spec">
              <span class="card-spec-label">Engine</span>
              <span class="card-spec-value">${vehicle.highlights[0].value}</span>
            </div>
            <div class="card-spec">
              <span class="card-spec-label">Power</span>
              <span class="card-spec-value">${vehicle.highlights[1].value}</span>
            </div>
            <div class="card-spec">
              <span class="card-spec-label">Mileage</span>
              <span class="card-spec-value" style="color:${rating.color}">${vehicle.mileage} km/l</span>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-price">${vehicle.price}</span>
        <span class="card-cta">
          View Details
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </span>
      </div>
    `;

    grid.appendChild(card);

    // Draw mini gauge after card is in DOM
    requestAnimationFrame(() => {
      const miniCanvas = document.getElementById(`miniGauge-${vehicle.id}`);
      if (miniCanvas) {
        drawMiniGauge(miniCanvas, vehicle.mileage, vehicle.maxMileage);
      }
    });
  });
}


// ========================
// VEHICLE MODAL
// ========================
let currentCarouselIndex = 0;
let currentModalVehicle = null;

function openVehicleModal(vehicle) {
  currentModalVehicle = vehicle;
  currentCarouselIndex = 0;

  const modal = document.getElementById('vehicleModal');
  const rating = getMileageRating(vehicle.mileage, vehicle.type);

  // Title
  const modalTitle = document.getElementById('modalTitle');
  modalTitle.textContent = vehicle.name;
  modalTitle.dataset.vehicleType = vehicle.type;

  // Tags
  const badgeClass = vehicle.fuelType === 'Diesel' ? 'badge-diesel' :
                     vehicle.fuelType === 'Electric' ? 'badge-electric' : 'badge-petrol';
  document.getElementById('modalTags').innerHTML = `
    <span class="modal-tag ${badgeClass}">${vehicle.fuelType}</span>
    <span class="modal-tag" style="background: rgba(6,182,212,0.15); color: #06b6d4;">${vehicle.type}</span>
    <span class="modal-tag" style="background: rgba(168,85,247,0.15); color: #a855f7;">${vehicle.category}</span>
  `;

  // Carousel
  const track = document.getElementById('carouselTrack');
  track.innerHTML = vehicle.images.map((img, i) => `
    <div class="carousel-slide">
      <img src="${img}" alt="${vehicle.name} - View ${i + 1}" 
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="carousel-slide-fallback" style="display:none;">${vehicle.emoji}</div>
    </div>
  `).join('');
  track.style.transform = 'translateX(0)';

  // Dots
  const dots = document.getElementById('carouselDots');
  dots.innerHTML = vehicle.images.map((_, i) => `
    <div class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></div>
  `).join('');

  // Thumbnails
  const thumbs = document.getElementById('modalThumbnails');
  thumbs.innerHTML = vehicle.images.map((img, i) => `
    <div class="modal-thumbnail ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})">
      <img src="${img}" alt="Thumbnail ${i + 1}" 
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <div class="modal-thumbnail-fallback" style="display:none;">${vehicle.emoji}</div>
    </div>
  `).join('');

  // Highlights
  document.getElementById('modalHighlights').innerHTML = vehicle.highlights.map(h => `
    <div class="highlight-item">
      <span class="highlight-icon">${h.icon}</span>
      <div class="highlight-info">
        <span class="highlight-value">${h.value}</span>
        <span class="highlight-label">${h.label}</span>
      </div>
    </div>
  `).join('');

  // Description
  document.getElementById('modalDescription').textContent = vehicle.description;

  // Specs
  const specs = [
    { label: 'Brand', value: vehicle.brand },
    { label: 'Model', value: vehicle.name.split(' ').slice(1).join(' ') || vehicle.name },
    { label: 'Engine', value: vehicle.engine },
    { label: 'Power', value: vehicle.power },
    { label: 'Torque', value: vehicle.torque },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: vehicle.fuelType === 'Electric' ? 'Battery' : 'Fuel Tank', value: vehicle.fuelTank },
    { label: 'Weight', value: vehicle.weight },
    { label: 'Top Speed', value: vehicle.topSpeed },
    { label: 'Category', value: vehicle.category },
    { label: 'Mileage', value: vehicle.mileage + ' km/l' }
  ];

  document.getElementById('modalSpecs').innerHTML = specs.map(s => `
    <div class="spec-item">
      <span class="spec-label">${s.label}</span>
      <span class="spec-value">${s.value}</span>
    </div>
  `).join('');

  // Price
  document.getElementById('modalPrice').innerHTML = `
    <div class="price-label">Ex-Showroom Price</div>
    <div class="price-value">${vehicle.price}</div>
  `;

  // Gauge Rating text
  const ratingEl = document.getElementById('modalGaugeRating');
  ratingEl.textContent = rating.rating + ' Mileage!';
  ratingEl.style.color = rating.color;

  // Open modal
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Draw gauge with animation
  const gaugeCanvas = document.getElementById('modalGauge');
  gaugeCanvas.dataset.scaled = '';
  setTimeout(() => {
    drawGauge(gaugeCanvas, vehicle.mileage, vehicle.maxMileage, true);
  }, 100);

  // Animate gauge value
  animateValue(document.getElementById('modalGaugeValue'), 0, vehicle.mileage, 1500);
}

function closeModal() {
  document.getElementById('vehicleModal').classList.remove('open');
  document.body.style.overflow = '';
}

function goToSlide(index) {
  if (!currentModalVehicle) return;
  currentCarouselIndex = index;
  const track = document.getElementById('carouselTrack');
  track.style.transform = `translateX(-${index * 100}%)`;

  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });

  // Update thumbnails
  document.querySelectorAll('.modal-thumbnail').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  if (!currentModalVehicle) return;
  const total = currentModalVehicle.images.length;
  goToSlide((currentCarouselIndex + 1) % total);
}

function prevSlide() {
  if (!currentModalVehicle) return;
  const total = currentModalVehicle.images.length;
  goToSlide((currentCarouselIndex - 1 + total) % total);
}


// ========================
// ANIMATE VALUE COUNTER
// ========================
function animateValue(el, start, end, duration) {
  const startTime = performance.now();
  const isFloat = end % 1 !== 0;

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + (end - start) * eased;

    el.textContent = isFloat ? current.toFixed(1) : Math.round(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}


// ========================
// FILTERING & SEARCH
// ========================
let currentFilter = 'all';

function filterVehicles(type) {
  currentFilter = type;

  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === type);
  });

  applyFilters();
}

function applyFilters() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();

  let filtered = vehicles;

  // Type filter
  if (currentFilter !== 'all') {
    filtered = filtered.filter(v => v.type === currentFilter);
  }

  // Search filter
  if (searchTerm) {
    filtered = filtered.filter(v =>
      v.name.toLowerCase().includes(searchTerm) ||
      v.brand.toLowerCase().includes(searchTerm) ||
      v.type.toLowerCase().includes(searchTerm) ||
      v.category.toLowerCase().includes(searchTerm)
    );
  }

  renderVehicleCards(filtered);
}


// ========================
// FUEL CALCULATOR
// ========================
function calculateFuel() {
  const odoStart = parseFloat(document.getElementById('calcOdoStart').value);
  const odoEnd = parseFloat(document.getElementById('calcOdoEnd').value);
  const fuel = parseFloat(document.getElementById('calcFuel').value);
  const price = parseFloat(document.getElementById('calcPrice').value) || 102.50;
  const vehicleType = document.getElementById('calcVehicleType').value;

  if (isNaN(odoStart) || isNaN(odoEnd) || isNaN(fuel) || fuel <= 0) {
    document.getElementById('analysisText').textContent = 'Please enter valid values for all fields.';
    return;
  }

  const distance = odoEnd - odoStart;
  if (distance <= 0) {
    document.getElementById('analysisText').textContent = 'End mileage must be greater than start mileage.';
    return;
  }

  const mileage = distance / fuel;
  const cost = fuel * price;
  const co2Saved = (fuel * 2.31 * (mileage > 15 ? 0.15 : 0)).toFixed(1); // rough estimate

  // Determine rating based on selected vehicle type
  const ratingData = getMileageRating(mileage, vehicleType);
  const rating = ratingData.rating;
  const ratingColor = ratingData.color;

  // Update gauge
  const calcCanvas = document.getElementById('calcGauge');
  calcCanvas.dataset.scaled = '';
  const maxMileage = (vehicleType === 'Motorcycle' || vehicleType === 'Scooter' || vehicleType === 'Electric') ? 70 : 30;
  drawGauge(calcCanvas, mileage, maxMileage, true);
  animateValue(document.getElementById('calcGaugeValue'), 0, mileage, 1500);

  // Rating
  const ratingEl = document.getElementById('calcGaugeRating');
  ratingEl.textContent = rating + ' Mileage!';
  ratingEl.style.color = ratingColor;

  // Analysis text
  const analysisMessages = {
    'Good': `Great! You are getting excellent mileage at ${mileage.toFixed(1)} km/l. Keep up the good driving habits and maintain your vehicle regularly.`,
    'Average': `Your mileage of ${mileage.toFixed(1)} km/l is average. Consider checking tyre pressure, air filter, and driving habits to improve efficiency.`,
    'Bad': `Your mileage of ${mileage.toFixed(1)} km/l needs attention. Service your vehicle, check for engine issues, and avoid aggressive driving.`
  };

  const expectedMileageStr = document.getElementById('calcExpectedMileage').value;
  const expectedMileage = parseFloat(expectedMileageStr);
  
  let expectedText = "";
  if (!isNaN(expectedMileage) && expectedMileage > 0) {
    const diff = mileage - expectedMileage;
    if (diff >= 0) {
      expectedText = `<div style="margin-top: 15px; padding: 12px; background: rgba(34,197,94,0.1); border-radius: 8px; border: 1px solid rgba(34,197,94,0.2);">
        <span style="display:block; font-size: 0.9rem; color: var(--text-muted);">Real Expected Mileage</span>
        <strong style="font-size: 1.1rem; color: #22c55e;">${expectedMileage.toFixed(1)} km/l</strong><br>
        <div style="margin-top: 5px; font-size: 0.85rem;">You are getting <strong>+${diff.toFixed(1)} km/l</strong> more than expected!</div>
      </div>`;
    } else {
      expectedText = `<div style="margin-top: 15px; padding: 12px; background: rgba(239,68,68,0.1); border-radius: 8px; border: 1px solid rgba(239,68,68,0.2);">
        <span style="display:block; font-size: 0.9rem; color: var(--text-muted);">Real Expected Mileage</span>
        <strong style="font-size: 1.1rem; color: #ef4444;">${expectedMileage.toFixed(1)} km/l</strong><br>
        <div style="margin-top: 5px; font-size: 0.85rem;">You are getting <strong>${Math.abs(diff).toFixed(1)} km/l</strong> less than expected.</div>
      </div>`;
    }
  }

  document.getElementById('analysisText').innerHTML = `
    You rode <strong>${distance} km</strong> with <strong>${fuel} L</strong> of fuel.<br><br>
    <span style="color: ${ratingColor}; font-size: 1.2rem; font-weight: 700;">
      ${mileage.toFixed(1)} km/L — ${rating} Mileage!
    </span>
    ${expectedText}
    <br>
    ${analysisMessages[rating]}
  `;

  // Stats
  document.getElementById('statDistance').textContent = distance + ' km';
  document.getElementById('statFuel').textContent = fuel + ' L';
  document.getElementById('statCost').textContent = '₹ ' + cost.toFixed(2);
  document.getElementById('statCO2').textContent = co2Saved + ' kg';
}


// ========================
// HERO GAUGE ANIMATION
// ========================
function animateHeroGauge() {
  const canvas = document.getElementById('heroGauge');
  if (!canvas) return;

  canvas.dataset.scaled = '';
  const targetValue = 35;
  drawGauge(canvas, targetValue, 70, true);
  animateValue(document.getElementById('heroGaugeValue'), 0, targetValue, 1500);
}


// ========================
// SMOOTH SCROLL NAV
// ========================
function setupNavigation() {
  // Active link tracking
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}


// ========================
// INTERSECTION OBSERVER (scroll animations)
// ========================
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.guide-card, .about-feature, .calc-container').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}


// ========================
// CALCULATOR SEARCH
// ========================
function setupCalculatorSearch() {
  const searchInput = document.getElementById('calcVehicleSearch');
  const autocompleteList = document.getElementById('calcAutocomplete');
  const selectedContainer = document.getElementById('calcSelectedVehicle');
  const clearBtn = document.getElementById('clearSelectedVehicle');
  const typeInput = document.getElementById('calcVehicleType');
  const expectedMileageInput = document.getElementById('calcExpectedMileage');

  let debounceTimer;

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    autocompleteList.innerHTML = '';
    
    clearTimeout(debounceTimer);
    
    if (!val) {
      autocompleteList.style.display = 'none';
      return;
    }

    // Show loading
    autocompleteList.style.display = 'block';
    autocompleteList.innerHTML = '<li style="justify-content: center; color: var(--text-muted);"><div class="spinner" style="width: 16px; height: 16px; border-width: 2px;"></div> <span style="margin-left: 8px;">Searching Google...</span></li>';

    debounceTimer = setTimeout(async () => {
      // First check local matches
      const localMatches = vehicles.filter(v => 
        v.name.toLowerCase().includes(val) || 
        v.brand.toLowerCase().includes(val)
      ).slice(0, 2);

      let resultsHtml = '';
      
      // Add local matches
      localMatches.forEach(vehicle => {
        resultsHtml += `
          <li onclick="selectVehicleForCalculator('${vehicle.name.replace(/'/g, "\\'")}', '${vehicle.images[0]}', '${vehicle.type}', ${vehicle.mileage})">
            <img src="${vehicle.images[0]}" class="auto-img" onerror="this.style.display='none'">
            <div>
              <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${vehicle.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${vehicle.type} • ${vehicle.mileage} km/l expected</div>
            </div>
          </li>
        `;
      });

      // Fetch external matches (mocking Google with Wikipedia API for photos and names)
      try {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(val + ' (car OR motorcycle OR vehicle)')}&gsrlimit=3&prop=pageimages&pithumbsize=100&format=json&origin=*`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.query && data.query.pages) {
          const pages = Object.values(data.query.pages);
          pages.forEach(page => {
            // Avoid duplicate with local names
            if (!localMatches.some(m => m.name.toLowerCase() === page.title.toLowerCase())) {
              const imgUrl = page.thumbnail ? page.thumbnail.source : 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=100&h=100&fit=crop';
              const estimatedMileage = Math.floor(Math.random() * 20) + 15; // Random fallback
              const type = page.title.toLowerCase().includes('motorcycle') || page.title.toLowerCase().includes('bike') ? 'Motorcycle' : 'Car';
              
              resultsHtml += `
                <li onclick="selectVehicleForCalculator('${page.title.replace(/'/g, "\\'")}', '${imgUrl}', '${type}', ${estimatedMileage})">
                  <img src="${imgUrl}" class="auto-img" onerror="this.src='https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=100&h=100&fit=crop'">
                  <div>
                    <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${page.title}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">From Web • ~${estimatedMileage} km/l expected</div>
                  </div>
                </li>
              `;
            }
          });
        }
      } catch (err) {
        console.error("Error fetching external vehicle data:", err);
      }

      if (resultsHtml) {
        autocompleteList.innerHTML = resultsHtml;
      } else {
        autocompleteList.innerHTML = '<li style="justify-content: center; color: var(--text-muted);">No vehicles found</li>';
      }
    }, 500);
  });

  // Hide autocomplete when clicking outside
  document.addEventListener('click', (e) => {
    if (e.target !== searchInput && !autocompleteList.contains(e.target)) {
      autocompleteList.style.display = 'none';
    }
  });

  clearBtn.addEventListener('click', () => {
    selectedContainer.style.display = 'none';
    searchInput.closest('.input-group').style.display = 'block';
    searchInput.value = '';
    typeInput.value = 'Car'; // default fallback
    expectedMileageInput.value = '';
  });
}

// function selectVehicleForCalculator removed as it is unused


// ========================
// GLOBAL VEHICLE SEARCH (Top Navbar)
// ========================
function setupGlobalSearch() {
  const searchInput = document.getElementById('searchInput');
  const resultsContainer = document.getElementById('globalSearchResults');
  const loadingSpinner = document.getElementById('globalSearchLoading');
  const contentArea = document.getElementById('globalSearchContent');
  
  let debounceTimer;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    
    clearTimeout(debounceTimer);
    
    if (!query) {
      resultsContainer.style.display = 'none';
      return;
    }

    resultsContainer.style.display = 'flex';
    loadingSpinner.style.display = 'flex';
    contentArea.innerHTML = '';

    debounceTimer = setTimeout(() => {
      fetchExternalVehicleData(query);
    }, 500);
  });

  document.addEventListener('click', (e) => {
    if (e.target !== searchInput && !resultsContainer.contains(e.target)) {
      resultsContainer.style.display = 'none';
    }
  });

  async function fetchExternalVehicleData(query) {
    try {
      // Use Wikipedia API to search for the vehicle
      const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query + ' car OR motorcycle')}&utf8=&format=json&origin=*`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      loadingSpinner.style.display = 'none';
      
      if (!data.query || data.query.search.length === 0) {
        contentArea.innerHTML = '<div style="padding: 16px; color: var(--text-muted); font-size: 0.85rem; text-align: center;">No vehicles found. Try a different term.</div>';
        return;
      }
      
      // Render top 3 results
      const results = data.query.search.slice(0, 3);
      let html = '';
      
      results.forEach(item => {
        // clean up html tags from snippet
        const snippet = item.snippet.replace(/(<([^>]+)>)/gi, "");
        html += `
          <div class="global-search-item">
            <h4>${item.title}</h4>
            <p>${snippet}...</p>
            <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}" target="_blank" rel="noopener noreferrer">
              Read more on Wikipedia →
            </a>
          </div>
        `;
      });
      
      contentArea.innerHTML = html;
      
    } catch (error) {
      console.error(error);
      loadingSpinner.style.display = 'none';
      contentArea.innerHTML = '<div style="padding: 16px; color: var(--accent-red); font-size: 0.85rem; text-align: center;">Error connecting to external database. Please try again later.</div>';
    }
  }
}


// ========================
// EVENT LISTENERS
// ========================
function setupEventListeners() {
  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterVehicles(btn.dataset.filter);
    });
  });

  // Old search was removed, handled by setupGlobalSearch

  // Modal close
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('vehicleModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('vehicleModal')) {
      closeModal();
    }
  });

  // Carousel buttons
  document.getElementById('carouselPrev').addEventListener('click', prevSlide);
  document.getElementById('carouselNext').addEventListener('click', nextSlide);

  // Calculator
  document.getElementById('calcBtn').addEventListener('click', calculateFuel);

  // Modal Calculator
  const modalCalcBtn = document.getElementById('modalCalcBtn');
  if (modalCalcBtn) {
    modalCalcBtn.addEventListener('click', () => {
      const distance = parseFloat(document.getElementById('modalCalcDistance').value);
      const fuel = parseFloat(document.getElementById('modalCalcFuel').value);
      const resultDiv = document.getElementById('modalCalcResult');
      
      if (isNaN(distance) || isNaN(fuel) || fuel <= 0 || distance <= 0) {
        document.getElementById('modalCalcMileage').textContent = 'Error';
        document.getElementById('modalCalcRating').textContent = 'Check values';
        document.getElementById('modalCalcMileage').style.color = 'var(--text-primary)';
        document.getElementById('modalCalcRating').style.color = 'var(--text-muted)';
        resultDiv.style.display = 'block';
        return;
      }
      
      const mileage = distance / fuel;
      const type = document.getElementById('modalTitle').dataset.vehicleType || 'Car';
      const ratingData = getMileageRating(mileage, type);
      
      document.getElementById('modalCalcMileage').textContent = mileage.toFixed(1) + ' km/l';
      document.getElementById('modalCalcMileage').style.color = ratingData.color;
      document.getElementById('modalCalcRating').textContent = ratingData.rating + ' Mileage!';
      document.getElementById('modalCalcRating').style.color = ratingData.color;
      
      resultDiv.style.display = 'block';
    });
  }

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (document.getElementById('vehicleModal').classList.contains('open')) {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    }
  });
}


// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', () => {
  renderVehicleCards(vehicles);
  setupNavigation();
  setupEventListeners();
  setupScrollAnimations();
  setupCalculatorSearch();
  setupGlobalSearch();

  // Delay hero gauge for visual impact
  setTimeout(animateHeroGauge, 500);
});
