import { Bike, Service, ServiceReview } from './types';
// @ts-ignore
import evServiceImg from './assets/images/ev_service_1781202953335.jpg';
// @ts-ignore
import modServiceImg from './assets/images/mod_service_1781202972844.jpg';
// @ts-ignore
import wrapServiceImg from './assets/images/wrap_service_1781202987203.jpg';
// @ts-ignore
import paintServiceImg from './assets/images/paint_service_1781203003902.jpg';
// @ts-ignore
import dentServiceImg from './assets/images/dent_service_1781203020376.jpg';
// @ts-ignore
import electricServiceImg from './assets/images/electric_service_1781203038477.jpg';
// @ts-ignore
import washServiceImg from './assets/images/wash_service_1781203055951.jpg';
// @ts-ignore
import doorstepServiceImg from './assets/images/doorstep_service_1781203762859.jpg';
// @ts-ignore
import pickupDropServiceImg from './assets/images/pickup_drop_service_1781203778788.jpg';
// @ts-ignore
import generalServiceImg from './assets/images/general_service_1781203797809.jpg';
// @ts-ignore
import repairServiceImg from './assets/images/repair_service_1781203815135.jpg';
// @ts-ignore
import duke390Img from './assets/images/duke_390_1781204623790.jpg';
// @ts-ignore
import rc390GpImg from './assets/images/rc_390_gp_1781204639758.jpg';
// @ts-ignore
import classic350Img from './assets/images/classic_350_1781204655513.jpg';
// @ts-ignore
import himalayan450Img from './assets/images/himalayan_450_1781204668886.jpg';
// @ts-ignore
import r15v4mImg from './assets/images/r15_v4_m_1781204684977.jpg';
// @ts-ignore
import mt15v2Img from './assets/images/mt15_v2_1781204699975.jpg';
// @ts-ignore
import cbr650rImg from './assets/images/cbr650r_1781204716616.jpg';
// @ts-ignore
import hornet2Img from './assets/images/hornet2_1781204729076.jpg';
// @ts-ignore
import scooterCommuterImg from './assets/images/scooter_commuter_1781248995650.jpg';
// @ts-ignore
import mopedRuggedImg from './assets/images/moped_rugged_1781249017966.jpg';
// @ts-ignore
import scooterServiceImg from './assets/images/scooter_service_img_1781249034920.jpg';

// Newly added authentic images matching user upload
// @ts-ignore
import pulsarNs400zImg from './assets/images/pulsar_ns400z_1781278207906.jpg';
// @ts-ignore
import pulsarRs200Img from './assets/images/pulsar_rs200_1781278226315.jpg';
// @ts-ignore
import apacheRr310Img from './assets/images/apache_rr_310_1781278241238.jpg';
// @ts-ignore
import apacheRtr200Img from './assets/images/apache_rtr_200_1781278255952.jpg';
// @ts-ignore
import gixxerSf250Img from './assets/images/gixxer_sf_250_1781278278235.jpg';
// @ts-ignore
import ninja400Img from './assets/images/ninja_400_1781278292147.jpg';
// @ts-ignore
import panigaleV4sImg from './assets/images/panigale_v4_s_1781278312293.jpg';
// @ts-ignore
import monsterSpImg from './assets/images/monster_sp_1781278327252.jpg';
// @ts-ignore
import r1250GsAdvImg from './assets/images/r1250_gs_adv_1781278350818.jpg';
// @ts-ignore
import fatBoy114Img from './assets/images/fat_boy_114_1781278364709.jpg';
// @ts-ignore
import olaS1ProImg from './assets/images/ola_s1_pro_1781278382711.jpg';
// @ts-ignore
import ather450xHrImg from './assets/images/ather_450x_hr_1781278395557.jpg';

export const INITIAL_BIKES: Bike[] = [
  // --- KTM ---
  {
    id: 'ktm-duke-390',
    name: 'Duke 390',
    brand: 'KTM',
    description: 'The Corner Rocket—refined. Aggressive street fighter with extreme power-to-weight ratio and state-of-the-art tech.',
    specs: {
      engine: '373 cc Liquid Cooled Single Cylinder',
      power: '45 HP @ 9,000 RPM',
      torque: '37 Nm @ 7,000 RPM',
      weight: '168 kg (dry)',
    },
    images: [
      duke390Img,
      'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop'
    ],
  },
  {
    id: 'ktm-rc-390',
    name: 'RC 390 GP Edition',
    brand: 'KTM',
    description: 'Track-bred sportbike. High-performance racing machine with MotoGP-derived fairings, adjustable USD forks, and dual-channel ABS.',
    specs: {
      engine: '373 cc Liquid Cooled DOHC',
      power: '43.5 HP @ 9,000 RPM',
      torque: '37 Nm @ 7,000 RPM',
      weight: '172 kg (kerb)',
    },
    images: [
      rc390GpImg,
      'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop'
    ],
  },

  // --- Royal Enfield ---
  {
    id: 're-classic-350',
    name: 'Classic 350 reborn',
    brand: 'Royal Enfield',
    description: 'Timeless retro-cruiser styling with the modern J-series engine. The pulse of absolute comfort and smooth iconic thump.',
    specs: {
      engine: '349 cc Air-Oil Cooled SOHC',
      power: '20.2 HP @ 6,100 RPM',
      torque: '27 Nm @ 4,000 RPM',
      weight: '195 kg',
    },
    images: [
      classic350Img,
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 're-himalayan-450',
    name: 'Himalayan 450 (Sherpa)',
    brand: 'Royal Enfield',
    description: 'Built for all roads, built for no roads. Premium off-road adventure beast featuring a liquid-cooled engine and modern TFT maps console.',
    specs: {
      engine: '452 cc Liquid Cooled Sherpa DOHC',
      power: '40 HP @ 8,000 RPM',
      torque: '40 Nm @ 5,500 RPM',
      weight: '196 kg',
    },
    images: [
      himalayan450Img,
      'https://images.unsplash.com/photo-1515897116574-8efeb43e2750?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Yamaha ---
  {
    id: 'yamaha-r15m',
    name: 'YZF-R15 V4 / M',
    brand: 'Yamaha',
    description: 'Track-bred supersport entry. Equipped with Traction Control, Quickshifter, and sleek sleek Yamaha R1 racing layout.',
    specs: {
      engine: '155 cc Liquid Cooled 4V VVA',
      power: '18.4 HP @ 10,000 RPM',
      torque: '14.2 Nm @ 7,500 RPM',
      weight: '142 kg',
    },
    images: [
      r15v4mImg,
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'yamaha-mt15',
    name: 'MT-15 V2',
    brand: 'Yamaha',
    description: 'The Dark Warrior. Stripped-down streetfighter styling, dynamic LED gaze, and explosive acceleration.',
    specs: {
      engine: '155 cc LC Single-cylinder SOHC',
      power: '18.4 HP @ 10,000 RPM',
      torque: '14.1 Nm @ 7,500 RPM',
      weight: '139 kg',
    },
    images: [
      mt15v2Img,
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Honda ---
  {
    id: 'honda-cbr-650r',
    name: 'CBR 650R',
    brand: 'Honda',
    description: 'Symphony on two wheels. Inline-4 engine roaring with peak refinement, aggressive aerodynamic stance, and daily comfort ergonomics.',
    specs: {
      engine: '649 cc Liquid Cooled DOHC Inline-4',
      power: '87 HP @ 12,000 RPM',
      torque: '57.5 Nm @ 8,500 RPM',
      weight: '211 kg',
    },
    images: [
      cbr650rImg,
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop'
    ],
  },
  {
    id: 'honda-hornet-20',
    name: 'Hornet 2.0',
    brand: 'Honda',
    description: 'Aggressive street cruiser with gold USD forks, wide sporty tyres, and punchy mid-range performance for daily city battles.',
    specs: {
      engine: '184.4 cc PGM-FI Air Cooled',
      power: '17.2 HP @ 8,500 RPM',
      torque: '16.1 Nm @ 6,000 RPM',
      weight: '142 kg',
    },
    images: [
      hornet2Img,
      'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop'
    ],
  },

  // --- Bajaj ---
  {
    id: 'bajaj-pulsar-ns400z',
    name: 'Pulsar NS400Z',
    brand: 'Bajaj',
    description: 'The Biggest Pulsar Ever. Unleash the hyper-naked beast containing 40 cc premium throttle, ride-by-wire, and multiple ride modes.',
    specs: {
      engine: '373 cc Liquid Cooled DOHC 4V',
      power: '40 HP @ 8,800 RPM',
      torque: '35 Nm @ 6,550 RPM',
      weight: '174 kg',
    },
    images: [
      pulsarNs400zImg,
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'bajaj-pulsar-rs200',
    name: 'Pulsar RS200',
    brand: 'Bajaj',
    description: 'Racing Sport absolute beast. Distinct projector dual-headlamps, digital twin spark DTS-i engine, and aggressive track stance.',
    specs: {
      engine: '199.5 cc Triple Spark 4V Liquid Cooled',
      power: '24.5 HP @ 9,750 RPM',
      torque: '18.7 Nm @ 8,000 RPM',
      weight: '166 kg',
    },
    images: [
      pulsarRs200Img,
      'https://images.unsplash.com/photo-1515091943-9d5c0ad475ae?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- TVS ---
  {
    id: 'tvs-apache-rr310',
    name: 'Apache RR 310',
    brand: 'TVS',
    description: 'Sleek aerodynamic high-end speedster. Bi-LED projector lamps, racing trellis frame, custom race-tuned SmartXonnect system.',
    specs: {
      engine: '312.2 cc Reverse Inclined DOHC LC',
      power: '34 HP @ 9,700 RPM',
      torque: '27.3 Nm @ 7,700 RPM',
      weight: '174 kg',
    },
    images: [
      apacheRr310Img,
      'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'tvs-apache-rtr200',
    name: 'Apache RTR 200 4V',
    brand: 'TVS',
    description: 'Racing DNA unleashed. Showcases adjustable suspensions, slipper clutch, and multi-mode throttle curves for race enthusiasts.',
    specs: {
      engine: '197.7.5 cc SI, 4-stroke, Oil Cooled',
      power: '20.8 HP @ 9,000 RPM',
      torque: '17.25 Nm @ 7,850 RPM',
      weight: '152 kg',
    },
    images: [
      apacheRtr200Img,
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Suzuki ---
  {
    id: 'suzuki-gixxer250',
    name: 'Gixxer SF 250',
    brand: 'Suzuki',
    description: 'Sport touring design. MotoGP signature styling with Suzuki Oil Cooling System (SOCS) delivering relentless mid-high range pull.',
    specs: {
      engine: '249 cc Oil Cooled Single-cylinder SOHC',
      power: '26.5 HP @ 9,300 RPM',
      torque: '22.2 Nm @ 7,300 RPM',
      weight: '161 kg',
    },
    images: [
      gixxerSf250Img,
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Kawasaki ---
  {
    id: 'kawasaki-ninja-400',
    name: 'Ninja 400',
    brand: 'Kawasaki',
    description: 'Superb balance of power and agility. High-revving parallel twin engine nestled in a light-weight racing space-frame chassis.',
    specs: {
      engine: '399 cc Liquid Cooled Parallel Twin',
      power: '45 HP @ 10,000 RPM',
      torque: '38 Nm @ 8,000 RPM',
      weight: '168 kg',
    },
    images: [
      ninja400Img,
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Ducati ---
  {
    id: 'ducati-panigale-v4',
    name: 'Panigale V4 S',
    brand: 'Ducati',
    description: 'The pinnacle of racing craft from Bologna. Desmosedici Stradale V4 engine pushing breathtaking limits alongside Öhlins suspension.',
    specs: {
      engine: '1,103 cc Liquid Cooled Desmosedici Stradale V4',
      power: '210.2 HP @ 12,500 RPM',
      torque: '122.8 Nm @ 9,500 RPM',
      weight: '174 kg (dry)',
    },
    images: [
      panigaleV4sImg,
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'ducati-monster-sp',
    name: 'Monster SP',
    brand: 'Ducati',
    description: 'Uncompromisingly naked, fun and aggressive. High-performance Brembo Stylema brakes, lightweight aluminum front frame.',
    specs: {
      engine: '937 cc Testastretta 11° Desmodromic V2',
      power: '111 HP @ 9,250 RPM',
      torque: '93 Nm @ 6,500 RPM',
      weight: '166 kg (dry)',
    },
    images: [
      monsterSpImg,
      'https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- BMW Motorrad ---
  {
    id: 'bmw-r1250gs',
    name: 'R 1250 GS Adventure',
    brand: 'BMW Motorrad',
    description: 'The King of Adventure. Boxer twin engine with BMW ShiftCam technology, colossal fuel tank capacity, and ultimate travel comfort.',
    specs: {
      engine: '1,254 cc Air/Liquid Cooled dual-cylinder Boxer',
      power: '136 HP @ 7,750 RPM',
      torque: '143 Nm @ 6,250 RPM',
      weight: '268 kg (kerb)',
    },
    images: [
      r1250GsAdvImg,
      'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Harley Davidson ---
  {
    id: 'harley-fatboy',
    name: 'Fat Boy 114',
    brand: 'Harley Davidson',
    description: 'The ultimate chrome custom icon. Signature solid-disc Lakester wheels alongside steamroller stance and Milwaukee-Eight V-Twin.',
    specs: {
      engine: '1,868 cc Milwaukee-Eight 114 V-Twin',
      power: '94 HP @ 5,020 RPM',
      torque: '155 Nm @ 3,250 RPM',
      weight: '317 kg (dry)',
    },
    images: [
      fatBoy114Img,
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=800&auto=format&fit=crop',
    ],
  },

  // --- Electric EV ---
  {
    id: 'ev-ola-s1-pro',
    name: 'Ola S1 Pro Gen 2',
    brand: 'Electric EV',
    description: 'Futuristic electric scooter. Mind-blowing peak 11kW motor, hyper-performance navigation on dynamic touch TFT console, MoveOS integration.',
    specs: {
      engine: '11 kW Mid-Drive Electric PMSM Motor',
      power: '14.7 HP Equivalent',
      torque: '58 Nm at wheel',
      weight: '116 kg',
    },
    images: [
      olaS1ProImg,
      'https://images.unsplash.com/photo-1558441719-ff34b0524a24?q=80&w=800&auto=format&fit=crop',
    ],
  },
  {
    id: 'ev-ather-450x',
    name: 'Ather 450X HR',
    brand: 'Electric EV',
    description: 'The smart rider sports scooter. Hyper-precise aluminum chassis giving ultimate maneuverability and crisp instant throttle acceleration.',
    specs: {
      engine: '6.4 kW PMSM Motor with 3.7 kWh Battery',
      power: '8.5 HP Equivalent',
      torque: '26 Nm',
      weight: '111.6 kg',
    },
    images: [
      ather450xHrImg,
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop',
    ],
  },
  // --- Scooters & Mopeds ---
  {
    id: 'scooter-honda-activa',
    name: 'Activa 6G',
    brand: 'Scooters & Mopeds',
    description: 'India’s favorite family scooter. Super smooth gearless commuter with silent-start ESP technology, telescopic suspension, and high fuel efficiency.',
    specs: {
      engine: '109.5 cc Air-Cooled Fan Single',
      power: '7.8 HP @ 8,000 RPM',
      torque: '8.9 Nm @ 5,500 RPM',
      weight: '106 kg',
    },
    images: [
      scooterCommuterImg,
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop'
    ]
  },
  {
    id: 'moped-tvs-xl100',
    name: 'XL 100 Heavy Duty',
    brand: 'Scooters & Mopeds',
    description: 'The ultimate utility cargo workhorse moped. Features multi-utility split seats, heavy-duty build, and high load capacity perfect for tough tasks.',
    specs: {
      engine: '99.7 cc Fuel-Injected Air-Cooled',
      power: '4.4 HP @ 6,000 RPM',
      torque: '6.5 Nm @ 3,500 RPM',
      weight: '89 kg',
    },
    images: [
      mopedRuggedImg,
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop'
    ]
  },
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's-ev',
    name: 'EV Two-Wheeler Service',
    description: 'Diagnostic battery diagnostics, health analytics check, motor isolation test, safety inspection, and motor bearing lubrication.',
    priceStart: 800,
    priceEnd: 2500,
    isVarying: false,
    icon: 'Battery',
    imageUrl: evServiceImg,
  },
  {
    id: 's-doorstep',
    name: 'Doorstep Service',
    description: 'Qualified mechanic dispatched straight to your driveway. General servicing, oil change, and minor adjustments right at your convenience.',
    priceStart: 600,
    priceEnd: 2800,
    isVarying: false,
    icon: 'Home',
    imageUrl: doorstepServiceImg,
  },
  {
    id: 's-pickup',
    name: 'Pickup & Drop Service',
    description: 'Zero contact hassle-free pickup from your location to the Bikerz Hub center, fully insured carrier transfer and clean doorstep drop.',
    priceStart: 600,
    priceEnd: 1200,
    isVarying: false,
    icon: 'Truck',
    imageUrl: pickupDropServiceImg,
  },
  {
    id: 's-general',
    name: 'General Servicing',
    description: '45-point comprehensive health checkup. Spark plug cleanup, air filter clean, engine oil replacement, brake tensioning, chain lube, and tune up.',
    priceStart: 500,
    priceEnd: 1500,
    isVarying: false,
    icon: 'Wrench',
    imageUrl: generalServiceImg,
  },
  {
    id: 's-repair',
    name: 'Bike Repair Service',
    description: 'Complete mechanical issue diagnostics, engine overhaul, transmission adjustment, suspension fork rebuild, and major spare-parts swaps.',
    priceStart: 300,
    priceEnd: 5000,
    isVarying: false,
    icon: 'Settings2',
    imageUrl: repairServiceImg,
  },
  {
    id: 's-modification',
    name: 'Modification Service',
    description: 'Premium aftermarket upgrades. Performance exhaust mapping, custom sport air filters, handlebar alterations, and suspension level adjustments.',
    priceStart: 2000,
    priceEnd: 15000,
    isVarying: false,
    icon: 'Flame',
    imageUrl: modServiceImg,
  },
  {
    id: 's-accessories',
    name: 'Accessories Installation',
    description: 'Precision fitments for premium crash guards, high-end touring saddle bags, mobile mounts, GPS tracking modules, custom lighting arrays, and horns.',
    priceStart: 200,
    priceEnd: 3000,
    isVarying: false,
    icon: 'ShieldAlert',
    imageUrl: 'https://images.unsplash.com/photo-1515777315835-281b94c9589f?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 's-wrapping',
    name: 'Wrapping Service',
    description: 'High-end aesthetic custom wraps. Premium matte finishes, protective PPF (Paint Protection Film), and aggressive decals for a unique garage style.',
    priceStart: 2500,
    priceEnd: 8000,
    isVarying: false,
    icon: 'Paintbrush',
    imageUrl: wrapServiceImg,
  },
  {
    id: 's-used',
    name: 'Used Bike Sale Marketplace',
    description: 'Buy or list pre-owned certified bikes. In-house certified 120-point inspections, comprehensive warranty, and swift registration transfer assistance.',
    priceStart: 0,
    priceEnd: 0,
    isVarying: true,
    icon: 'Coins',
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 's-painting',
    name: 'Painting Service',
    description: 'Scratch-repair, custom air-brush styling, dual-tone custom styling, rim painting, and high-gloss ceramic clear coat application.',
    priceStart: 3000,
    priceEnd: 12000,
    isVarying: false,
    icon: 'Palette',
    imageUrl: paintServiceImg,
  },
  {
    id: 's-tinkering',
    name: 'Tinkering / Denting',
    description: 'Fixing metal dents, alignment repairs of crash guards or chassis rails, alloy wheel restoration, and tank tinkering to original shape.',
    priceStart: 500,
    priceEnd: 5000,
    isVarying: false,
    icon: 'Hammer',
    imageUrl: dentServiceImg,
  },
  {
    id: 's-electrical',
    name: 'Electrical Work',
    description: 'Resolving wiring harness fires, custom digital console repair, advanced ECU scans, alternator test, and premium custom LED headlight conversions.',
    priceStart: 400,
    priceEnd: 3000,
    isVarying: false,
    icon: 'Zap',
    imageUrl: electricServiceImg,
  },
  {
    id: 's-washing',
    name: 'Washing Service',
    description: 'High-pressure foam wash, chain sprocket intensive degreasing, dynamic mud clean, silicone polish coat, and anti-rust chain re-lubrication.',
    priceStart: 150,
    priceEnd: 600,
    isVarying: false,
    icon: 'Sparkles',
    imageUrl: washServiceImg,
  },
  {
    id: 's-scooter-service',
    name: 'Scooter & Moped CVT Service',
    description: 'Complete gearless scooter CVT belt inspection, roller cleaning, carbon build-up removal, clutch shoe de-glazing, transmission fluid replacement, moped load capability checks, and engine valve adjustments.',
    priceStart: 350,
    priceEnd: 1200,
    isVarying: false,
    icon: 'Wrench',
    imageUrl: scooterServiceImg,
  },
];

export const SAMPLE_REVIEWS: ServiceReview[] = [
  {
    id: 'r-1',
    customerName: 'Aarav Mehta',
    rating: 5,
    comment: 'Brought my Duke 390 for modification and wrap. The custom matte decals they applied are insane! Highly recommended.',
    date: '2026-05-28',
    serviceSelected: 'Wrapping Service',
  },
  {
    id: 'r-2',
    customerName: 'Siddharth Roy',
    rating: 5,
    comment: 'The general service was done with extreme precision. The engine noise has reduced significantly. Chain lubing and gear shifts are like butter.',
    date: '2026-06-03',
    serviceSelected: 'General Servicing',
  },
  {
    id: 'r-3',
    customerName: 'Priya Sharma',
    rating: 4,
    comment: 'Booked doorstep electric scooter maintenance for my Ola S1. Mechanics turned up precisely on time and conducted a thorough diagnostic.',
    date: '2026-06-09',
    serviceSelected: 'EV Two-Wheeler Service',
  },
  {
    id: 'r-4',
    customerName: 'Vikram Malhotra',
    rating: 5,
    comment: 'Got my Kawasaki Ninja 400 custom painted and ceramic coated. The double-clearcoat finish looks like absolute liquid mirror. Under artificial lights, it is dazzling!',
    date: '2026-06-11',
    serviceSelected: 'Painting Service',
  },
  {
    id: 'r-5',
    customerName: 'Rohit Deshmukh',
    rating: 5,
    comment: 'Excellent service on my Royal Enfield Himalayan. They diagnosed an abstract electrical issue with the ECU harness and corrected it in no time. Absolute lifesavers!',
    date: '2026-06-12',
    serviceSelected: 'Electrical Work',
  },
  {
    id: 'r-6',
    customerName: 'Anjali Nair',
    rating: 5,
    comment: 'Amazing doorstep experience for my Activa. The CVT service resolved the vibration issue completely. Acceleration is incredibly responsive now.',
    date: '2026-06-10',
    serviceSelected: 'Scooter & Moped CVT Service',
  },
  {
    id: 'r-7',
    customerName: 'Kabir Malhotra',
    rating: 5,
    comment: 'Best track modifications for my Panigale V4 S. Installed custom Brembo carbon pads and high-performance mapping. She feels like a MotoGP beast now.',
    date: '2026-06-05',
    serviceSelected: 'Modification Service',
  },
  {
    id: 'r-8',
    customerName: 'Meera Sengupta',
    rating: 4,
    comment: 'The pick up and drop service was super professional. Safely transported my CBR 650R in an enclosed flatbed carrier and returned it spotless.',
    date: '2026-06-08',
    serviceSelected: 'Pickup & Drop Service',
  },
  {
    id: 'r-9',
    customerName: 'Aditya Vardhan',
    rating: 5,
    comment: 'Got full body premium Paint Protection Film (PPF) wrap. The self-healing film is thick and wrapped tightly around the edges. Top-notch workmanship!',
    date: '2026-06-01',
    serviceSelected: 'Wrapping Service',
  },
  {
    id: 'r-10',
    customerName: 'Suresh Kumar',
    rating: 5,
    comment: 'Superb foam wash! Complete mud degreasing of the sprockets and dynamic chain re-lubrication. My bike is sparkling clean.',
    date: '2026-06-07',
    serviceSelected: 'Washing Service',
  }
];
