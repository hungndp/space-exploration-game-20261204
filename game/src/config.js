// Starfall Chart — shared constants: resources, upgrades, ships, factions, tuning.
// Every number the game balances on lives here so world.js and render.js agree.
export const W = 1280;
export const H = 720;
export const SEASON_SOLS = 120; // the Long Dark arrives on sol 120
export const START_FUEL = 100;
export const MAX_FUEL = 200;
export const START_CREDITS = 250;
export const BEST_KEY = 'starfall-chart-best';

// --- Resources: 12 survey resources. id, name, colour, base value (credits/unit). ---
export const RESOURCES = [
  { id: 'fuel', name: 'Fuel', color: '#ffb347', value: 2 },
  { id: 'ice', name: 'Water Ice', color: '#9fd8ff', value: 6 },
  { id: 'iron', name: 'Iron Ore', color: '#c98f6b', value: 8 },
  { id: 'silica', name: 'Silica Glass', color: '#e8f0ff', value: 10 },
  { id: 'helium', name: 'Helium-3', color: '#ffe66d', value: 22 },
  { id: 'xenon', name: 'Xenon Gas', color: '#c9a7ff', value: 26 },
  { id: 'titanium', name: 'Titanium', color: '#b8c4d4', value: 30 },
  { id: 'platinum', name: 'Platinum', color: '#e5e9f2', value: 48 },
  { id: 'crystal', name: 'Xenocrystal', color: '#7dfcd6', value: 65 },
  { id: 'spore', name: 'Glowspores', color: '#a5ff7d', value: 58 },
  { id: 'relic', name: 'Relic Alloy', color: '#ff9d7d', value: 80 },
  { id: 'darkmatter', name: 'Dark Matter', color: '#8d7bff', value: 120 },
];
export const RESOURCE_BY_ID = Object.fromEntries(RESOURCES.map((r) => [r.id, r]));

// --- Ships: 3 survey hulls, picked on the title screen. ---
export const SHIPS = [
  { id: 'kestrel', name: "Kestrel's Wake", fuel: 100, cargo: 60, scan: 2, speed: 1.0, blurb: 'Balanced survey cutter — the charting standard.' },
  { id: 'moth', name: 'Long Moth', fuel: 140, cargo: 40, scan: 3, speed: 0.85, blurb: 'Deep-range hauler: fat tanks, sharp eyes, slow burn.' },
  { id: 'dart', name: 'Needle Dart', fuel: 70, cargo: 80, scan: 1, speed: 1.35, blurb: 'Fast courier hull: sips fuel at speed, holds a big hold.' },
];

// --- Upgrades: 18 ship refits, bought at stations. ---
export const UPGRADES = [
  { id: 'tank1', name: 'Aux Tank I', cost: 120, desc: '+40 max fuel', apply: 'fuel' },
  { id: 'tank2', name: 'Aux Tank II', cost: 260, desc: '+60 max fuel', apply: 'fuel' },
  { id: 'tank3', name: 'Aux Tank III', cost: 480, desc: '+80 max fuel', apply: 'fuel' },
  { id: 'scoop1', name: 'Bussard Scoop', cost: 150, desc: 'Slingshots bank +25% fuel', apply: 'scoop' },
  { id: 'scoop2', name: 'Mag Scoop Mk II', cost: 340, desc: 'Slingshots bank +50% fuel', apply: 'scoop' },
  { id: 'scan1', name: 'Deep Scanner', cost: 140, desc: 'Scan reveals 2 resources', apply: 'scan' },
  { id: 'scan2', name: 'Wide Array', cost: 300, desc: 'Scan reveals 3 resources', apply: 'scan' },
  { id: 'scan3', name: 'Survey AI', cost: 520, desc: 'Scan reveals all resources', apply: 'scan' },
  { id: 'hold1', name: 'Cargo Rack I', cost: 130, desc: '+30 cargo', apply: 'cargo' },
  { id: 'hold2', name: 'Cargo Rack II', cost: 280, desc: '+50 cargo', apply: 'cargo' },
  { id: 'engine1', name: 'Ion Drive I', cost: 200, desc: 'Burns 15% less fuel', apply: 'engine' },
  { id: 'engine2', name: 'Ion Drive II', cost: 420, desc: 'Burns 30% less fuel', apply: 'engine' },
  { id: 'shield1', name: 'Ablative Shield', cost: 180, desc: 'Events hurt 50% less', apply: 'shield' },
  { id: 'drill1', name: 'Core Drill', cost: 160, desc: 'Surveys yield +1 unit', apply: 'drill' },
  { id: 'drill2', name: 'Seismic Drill', cost: 360, desc: 'Surveys yield +2 units', apply: 'drill' },
  { id: 'lab1', name: 'Sample Lab', cost: 220, desc: 'Discoveries pay +25 credits', apply: 'lab' },
  { id: 'nav1', name: 'Slingshot Plotter', cost: 250, desc: 'Slingshot rings shown on map', apply: 'nav' },
  { id: 'radio1', name: 'Long Radio', cost: 190, desc: 'Contracts pay +20%', apply: 'radio' },
  { id: 'deep1', name: 'Deep Probe', cost: 400, desc: 'Deep surveys cost 0 sols', apply: 'deep' },
  { id: 'hold3', name: 'Cargo Rack III', cost: 520, desc: '+70 cargo', apply: 'cargo' },
  { id: 'scoop3', name: 'Mag Scoop Mk III', cost: 560, desc: 'Slingshots bank +75% fuel', apply: 'scoop' },
  { id: 'tank4', name: 'Aux Tank IV', cost: 650, desc: '+100 max fuel', apply: 'fuel' },
];

// --- Factions: 4, standing shifts prices and contracts. ---
export const FACTIONS = [
  { id: 'charter', name: 'Veil Charter', color: '#7dd3fc', blurb: 'The mapping guild that hired you.' },
  { id: 'freehold', name: 'Freehold Miners', color: '#fbbf24', blurb: 'Belter crews who buy ore at a premium.' },
  { id: 'choir', name: 'The Choir', color: '#c4b5fd', blurb: 'Pilgrims who pay for relics and wonders.' },
  { id: 'wardens', name: 'Warden Patrol', color: '#86efac', blurb: 'System police; standing opens safe lanes.' },
];

// Fuel math: galaxy legs cost by distance; in-system hops are cheap; slingshot refunds.
export const FUEL_PER_LY = 6; // credits of fuel per light-year, before engine discount
export const HOP_FUEL = 4; // in-system hop
export const SLINGSHOT_REFUND = 8; // fuel banked per ring flown through (before scoop bonus)
export const SOLS_PER_LY = 2; // sols spent per light-year
export const SURVEY_SOLS = 1;
export const DEEP_SURVEY_SOLS = 1; // a deep survey costs a sol; the Deep Probe refit makes it free
export const SCAN_SOLS = 0;
