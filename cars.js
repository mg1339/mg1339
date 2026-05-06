// All cars are invented. No real manufacturer or model names appear here —
// makes are coined (Tessaract, Praxis, Capreo, etc.) but body styles, engine
// configs, and countries of origin are real because facts aren't IP.

const RARITY = {
  common:    { name: 'Common',    weight: 60.0, color: '#9aa4ad', glow: 'rgba(154,164,173,0.35)' },
  uncommon:  { name: 'Uncommon',  weight: 22.0, color: '#46c25b', glow: 'rgba(70,194,91,0.45)'  },
  rare:      { name: 'Rare',      weight: 10.0, color: '#3a8ce6', glow: 'rgba(58,140,230,0.55)' },
  epic:      { name: 'Epic',      weight:  5.0, color: '#a85eff', glow: 'rgba(168,94,255,0.65)' },
  legendary: { name: 'Legendary', weight:  2.5, color: '#f0a02a', glow: 'rgba(240,160,42,0.75)' },
  mythic:    { name: 'Mythic',    weight:  0.5, color: '#ff3974', glow: 'rgba(255,57,116,0.9)'  },
};

const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

const FLAG = {
  Japan:   '\u{1F1EF}\u{1F1F5}',
  USA:     '\u{1F1FA}\u{1F1F8}',
  Germany: '\u{1F1E9}\u{1F1EA}',
  UK:      '\u{1F1EC}\u{1F1E7}',
  Italy:   '\u{1F1EE}\u{1F1F9}',
  Sweden:  '\u{1F1F8}\u{1F1EA}',
  France:  '\u{1F1EB}\u{1F1F7}',
};

const CARS = [
  // ===== Common (15) =====
  { id: 'c01', make: 'Galant',     model: 'Sprinter L',     year: 1986, rarity: 'common', baseValue:  35, country: 'Japan',   body: 'Sedan',     engine: 'I4 1.6L',           blurb: 'Cheap, cheerful, and somehow still running on its original clutch.' },
  { id: 'c02', make: 'Brookhaven', model: 'Voyager Estate', year: 1992, rarity: 'common', baseValue:  40, country: 'USA',     body: 'Wagon',     engine: 'V6 3.8L',           blurb: 'Wood-grain trim, eight cupholders, lingering smell of soccer practice.' },
  { id: 'c03', make: 'Crestmore',  model: 'Continental DL',  year: 1978, rarity: 'common', baseValue:  55, country: 'USA',     body: 'Coupe',     engine: 'I6 4.1L',           blurb: 'Lazy straight-six and a vinyl roof. Drives like a sofa with a steering wheel.' },
  { id: 'c04', make: 'Tessaract',  model: 'Civica DX',      year: 1995, rarity: 'common', baseValue:  35, country: 'Japan',   body: 'Hatchback', engine: 'I4 1.5L',           blurb: '40 mpg, locked diff out back, and a stereo louder than the engine.' },
  { id: 'c05', make: 'Praxis',     model: '320 Linea',      year: 1989, rarity: 'common', baseValue:  60, country: 'Germany', body: 'Sedan',     engine: 'I4 2.0L',           blurb: 'The diplomat’s rental. Square, slow, indestructible.' },
  { id: 'c06', make: 'Vandermeer', model: '240 GL',         year: 1983, rarity: 'common', baseValue:  50, country: 'Sweden',  body: 'Wagon',     engine: 'I4 2.3L',           blurb: 'Brick on wheels. Will outlive its owner, the owner’s kids, and possibly civilization.' },
  { id: 'c07', make: 'Magnolia',   model: 'LX Coupe',       year: 1991, rarity: 'common', baseValue:  45, country: 'USA',     body: 'Coupe',     engine: 'V6 3.1L',           blurb: 'Pillarless hardtop, digital dash, T-tops that may or may not leak.' },
  { id: 'c08', make: 'Hojo',       model: 'Saber 1.8',      year: 2001, rarity: 'common', baseValue:  40, country: 'Japan',   body: 'Sedan',     engine: 'I4 1.8L',           blurb: 'Beige inside, beige outside, beige soul. The platonic ideal of a rental.' },
  { id: 'c09', make: 'Kingsbury',  model: 'Lariat 250',     year: 1976, rarity: 'common', baseValue:  70, country: 'USA',     body: 'Pickup',    engine: 'V8 5.0L',           blurb: 'Two-tone paint, three-on-the-tree, hauled fence posts for forty years.' },
  { id: 'c10', make: 'Avante',     model: 'Stratus 1.4',    year: 1997, rarity: 'common', baseValue:  35, country: 'Italy',   body: 'Hatchback', engine: 'I4 1.4L',           blurb: 'Sounds angrier than it is. Rust included at no extra charge.' },
  { id: 'c11', make: 'Norfolk',    model: 'Princess 2.5',   year: 1984, rarity: 'common', baseValue:  55, country: 'UK',      body: 'Sedan',     engine: 'I6 2.5L',           blurb: 'Walnut dash, leaking carbs, owned by a retired colonel. Always.' },
  { id: 'c12', make: 'Silvermark', model: 'Cadenza GS',     year: 1988, rarity: 'common', baseValue:  50, country: 'USA',     body: 'Sedan',     engine: 'V6 3.8L',           blurb: 'Velour pillows in the back. Cassette deck still loaded with Steely Dan.' },
  { id: 'c13', make: 'Praxis',     model: 'A4 Avant 1.8T',  year: 2003, rarity: 'common', baseValue:  65, country: 'Germany', body: 'Wagon',     engine: 'I4 1.8L Turbo',     blurb: 'Quattro all-wheel-drive, oil-burning five-cyl... wait, four. Definitely four.' },
  { id: 'c14', make: 'Roadlord',   model: 'Bantam 200',     year: 1980, rarity: 'common', baseValue:  60, country: 'USA',     body: 'Pickup',    engine: 'I6 4.9L',           blurb: 'Stepside bed, manual choke, smells of two-stroke oil and regret.' },
  { id: 'c15', make: 'Galant',     model: 'Tempo GLi',      year: 1999, rarity: 'common', baseValue:  35, country: 'Japan',   body: 'Hatchback', engine: 'I4 1.6L',           blurb: 'Honest little hatch with a slipping fourth gear. Fixable, probably.' },

  // ===== Uncommon (10) =====
  { id: 'u01', make: 'Tessaract',  model: 'Crown S Turbo',  year: 1987, rarity: 'uncommon', baseValue: 140, country: 'Japan',   body: 'Sedan',    engine: 'I6 2.0L Turbo',     blurb: 'Digital dash, automatic seatbelts, and a turbo whistle louder than its horn.' },
  { id: 'u02', make: 'Praxis',     model: 'M30 Coupe',      year: 1993, rarity: 'uncommon', baseValue: 180, country: 'Germany', body: 'Coupe',    engine: 'I6 3.0L',           blurb: 'Rear-wheel drive, dogleg manual, and an exhaust note tuned by Bavarian engineers with feelings.' },
  { id: 'u03', make: 'Capreo',     model: '944 S2',         year: 1985, rarity: 'uncommon', baseValue: 200, country: 'Germany', body: 'Coupe',    engine: 'I4 3.0L',           blurb: 'Front-engined, transaxle balanced, allegedly indestructible if you replace the timing belt.' },
  { id: 'u04', make: 'Brookhaven', model: 'Firebrand 351',  year: 1979, rarity: 'uncommon', baseValue: 220, country: 'USA',     body: 'Muscle',   engine: 'V8 5.8L',           blurb: 'T-tops, pinstripes, and a hood scoop that does technically nothing.' },
  { id: 'u05', make: 'Hojo',       model: 'Veloce R',       year: 2002, rarity: 'uncommon', baseValue: 170, country: 'Japan',   body: 'Hatchback', engine: 'I4 2.0L Turbo',    blurb: 'Recaros, red stitching, and a redline that sounds like the angels arguing.' },
  { id: 'u06', make: 'Vandermeer', model: '940 Turbo',      year: 1990, rarity: 'uncommon', baseValue: 150, country: 'Sweden',  body: 'Sedan',    engine: 'I4 2.3L Turbo',     blurb: 'Boxy, boost-y, and built by people who think “speed” is mostly a moral failing.' },
  { id: 'u07', make: 'Avante',     model: 'Coupe Sport',    year: 1994, rarity: 'uncommon', baseValue: 160, country: 'Italy',   body: 'Coupe',    engine: 'V6 3.0L',           blurb: 'Pininfarina-adjacent lines, a click-clack open gate shifter, electrical gremlins included.' },
  { id: 'u08', make: 'Silvermark', model: 'Trans-Am Z',     year: 1981, rarity: 'uncommon', baseValue: 190, country: 'USA',     body: 'Muscle',   engine: 'V8 5.7L',           blurb: 'Screaming chicken decal across the hood. Does 0–60 in roughly nine bald eagles.' },
  { id: 'u09', make: 'Tessaract',  model: 'MR Spider',      year: 1996, rarity: 'uncommon', baseValue: 240, country: 'Japan',   body: 'Roadster', engine: 'I4 1.8L',           blurb: 'Mid-engined, lift-off oversteer, ignored at the time and now suddenly worshipped.' },
  { id: 'u10', make: 'Praxis',     model: 'S4 Quattro',     year: 2004, rarity: 'uncommon', baseValue: 200, country: 'Germany', body: 'Sedan',    engine: 'V6 2.7L Bi-Turbo',  blurb: 'All-wheel drive, all-the-time problems, all-the-money to maintain.' },

  // ===== Rare (8) =====
  { id: 'r01', make: 'Tessaract',  model: 'Turbo S Coupe',  year: 1989, rarity: 'rare', baseValue: 480, country: 'Japan',   body: 'Coupe',    engine: 'I6 3.0L Twin-Turbo', blurb: 'Pop-up headlights, sequential turbos, and a chassis that could lap most things made today.' },
  { id: 'r02', make: 'Capreo',     model: '968 Club Sport', year: 1992, rarity: 'rare', baseValue: 600, country: 'Germany', body: 'Coupe',    engine: 'I4 3.0L',           blurb: 'No back seats, no radio, no compromises. Just a bare-bones sports car for people who own driving gloves unironically.' },
  { id: 'r03', make: 'Praxis',     model: 'M-Series E30',   year: 1988, rarity: 'rare', baseValue: 700, country: 'Germany', body: 'Coupe',    engine: 'I4 2.3L',           blurb: 'Boxy fenders, screaming four-cylinder, the exact car your local instructor wishes he still owned.' },
  { id: 'r04', make: 'Brookhaven', model: 'Charger SE 440', year: 1971, rarity: 'rare', baseValue: 550, country: 'USA',     body: 'Muscle',   engine: 'V8 7.2L',           blurb: 'Big-block, hidden headlights, and a fuel economy figure measured in gallons-per-block.' },
  { id: 'r05', make: 'Hojo',       model: 'NSR Type-S',     year: 1997, rarity: 'rare', baseValue: 650, country: 'Japan',   body: 'Sports',   engine: 'V6 3.2L',           blurb: 'Mid-engine, all-aluminum, supposedly tuned by a deceased racing legend who haunts the rev limiter.' },
  { id: 'r06', make: 'Avante',     model: 'Spider 8C',      year: 2008, rarity: 'rare', baseValue: 500, country: 'Italy',   body: 'Roadster', engine: 'V8 4.7L',           blurb: 'Sculptural, leaky, expensive. You’d forgive it anything for that exhaust note.' },
  { id: 'r07', make: 'Silvermark', model: 'Z06 Coupe',      year: 1998, rarity: 'rare', baseValue: 450, country: 'USA',     body: 'Sports',   engine: 'V8 5.7L',           blurb: 'Plastic interior, fiberglass body, brutal pace. American engineering at its most honest.' },
  { id: 'r08', make: 'Vandermeer', model: '850R Estate',    year: 1995, rarity: 'rare', baseValue: 420, country: 'Sweden',  body: 'Wagon',    engine: 'I5 2.3L Turbo',     blurb: 'Five-cylinder warble, racing-yellow paint, can carry a fridge sideways at 130 mph.' },

  // ===== Epic (4) =====
  { id: 'e01', make: 'Brookhaven', model: 'Mach-Charger 440 R/T', year: 1969, rarity: 'epic', baseValue: 1800, country: 'USA',     body: 'Muscle', engine: 'V8 7.2L',           blurb: 'Six-pack carbs, shaker hood, the entire 1960s in one fender-flared package.' },
  { id: 'e02', make: 'Tessaract',  model: 'Skyborn GT-X',         year: 1995, rarity: 'epic', baseValue: 2200, country: 'Japan',   body: 'Coupe',  engine: 'I6 2.6L Twin-Turbo', blurb: 'All-wheel drive, all-wheel steering, allegedly underrated by 100 hp at the factory.' },
  { id: 'e03', make: 'Capreo',     model: '949 Sportkomfort',     year: 1987, rarity: 'epic', baseValue: 2500, country: 'Germany', body: 'Coupe',  engine: 'Flat-6 2.85L Twin-Turbo', blurb: 'Computer-controlled all-wheel drive in the 80s. The future arrived early and cost a small house.' },
  { id: 'e04', make: 'Avante',     model: 'Stradale 8C Competizione', year: 2007, rarity: 'epic', baseValue: 2000, country: 'Italy', body: 'Sports', engine: 'V8 4.7L',         blurb: 'Carbon fiber, leather, and approximately one of these per zip code worldwide.' },

  // ===== Legendary (2) =====
  { id: 'l01', make: 'Norfolk',  model: 'E-Class Series I Roadster', year: 1962, rarity: 'legendary', baseValue:  9000, country: 'UK',      body: 'Roadster', engine: 'I6 3.8L',     blurb: 'Long bonnet, knock-off wires, the most beautiful shape ever drawn on a barroom napkin.' },
  { id: 'l02', make: 'Capreo',   model: '906 Carrera Light',         year: 1973, rarity: 'legendary', baseValue: 11000, country: 'Germany', body: 'Coupe',    engine: 'Flat-6 2.7L', blurb: 'Ducktail spoiler, magnesium everything, more famous than most popes.' },

  // ===== Mythic (1) =====
  { id: 'm01', make: 'Brookhaven', model: '300 Speedster Gullwing', year: 1957, rarity: 'mythic', baseValue: 40000, country: 'USA', body: 'Roadster', engine: 'V8 5.0L', blurb: 'A barn find of barn finds. Doors open upward. Value goes the same direction.' },
];

// Sanity self-check (runs once on load).
(function () {
  const counts = {};
  RARITY_ORDER.forEach(r => counts[r] = 0);
  CARS.forEach(c => { counts[c.rarity] = (counts[c.rarity] || 0) + 1; });
  // Expose for debugging in console.
  window.__CARS_BY_RARITY = counts;
})();
