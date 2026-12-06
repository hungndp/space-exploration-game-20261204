// Starfall Chart — the Veil Reach: 20 systems, 80 planets, 44 points of interest,
// 124 sites, 101 named discoveries, 32 contracts, 30 feats, 24 events. All names are original.
// Planet shape: { name, type, res: [resource ids], find: discovery text, find2?: deep-survey
// discovery text (9 planets carry a second, deeper find, revealed by a deep survey) }.
// POI shape: { kind: 'moon'|'derelict'|'station'|'anomaly', name, res, find }.
// The 8 frontier systems (13–20) each hold a station now (v4) — newly charted, with a
// relay post for fuel, trade and the frontier contracts — which is why sites are 44 POIs:
// 80 planets + 44 POIs = 124 sites. Stations are surveyed, not discoveries.
export const SYSTEMS = [
  {
    id: 'solace', name: 'Solace', star: 'Solace Prime', starClass: 'G2V yellow dwarf', color: '#ffd97a',
    x: 150, y: 360, hazard: 'None — home lanes', hook: 'Home port of the Veil Charter. Start here.',
    planets: [
      { name: 'Haven', type: 'garden world', res: ['ice', 'iron'], find: 'Terraced farms under a green sky — the Charter\'s breadbasket, and the last hot meal for 12 systems.' },
      { name: 'Brine', type: 'ocean world', res: ['ice', 'silica'], find: 'A sea that never freezes; fishing skiffs harvest icebergs the size of towns.' },
      { name: 'Cinder', type: 'volcanic world', res: ['iron', 'titanium'], find: 'Lava rivers light the night side. The forges here cast hull plate for half the Reach.' },
      { name: 'Tumble', type: 'barren rock', res: ['iron', 'silica'], find: 'A tumbling rock with a survey beacon still blinking from the first charting run.' },
    ],
    pois: [
      { kind: 'station', name: 'Charter Spire', res: ['fuel'], find: 'The Charter\'s home station — contracts, fuel and refits, all under one spinning ring.' },
      { kind: 'moon', name: 'Little Solace', res: ['helium'], find: 'A grey moon pocked with helium-3 wells, worked by crews who never see daylight.' },
      { kind: 'anomaly', name: 'The Quiet Signal', res: ['darkmatter'], find: 'A signal that answers back one word late. The Choir calls it a prayer; the lab calls it a problem.' },
    ],
  },
  {
    id: 'ember', name: 'Ember', star: 'Ember Ash', starClass: 'M1V red dwarf', color: '#ff7a5c',
    x: 330, y: 180, hazard: 'Solar flares — shield advised', hook: 'A dim red star with a furnace world.',
    planets: [
      { name: 'Furnace', type: 'lava world', res: ['titanium', 'platinum'], find: 'Rivers of molten metal. Mining drones skim the flow and come back glowing.', find2: 'Deep survey: a cold room under the lava — a Charter cache, sealed before the flares, still stocked.' },
      { name: 'Ashfall', type: 'ash desert', res: ['silica', 'iron'], find: 'Grey dunes that bury a survey camp a little deeper every year.' },
      { name: 'Coal', type: 'carbon world', res: ['iron', 'relic'], find: 'Black diamonds the size of fists, and a mine shaft that goes down past the old maps.' },
      { name: 'Wick', type: 'tidally locked rock', res: ['helium', 'ice'], find: 'One side burns, one side freezes. The terminator line is the only place to stand.' },
    ],
    pois: [
      { kind: 'station', name: 'Ember Works', res: ['fuel'], find: 'A Freehold smelter station; ore sells high here, and so does silence.' },
      { kind: 'derelict', name: 'The Ashen Barge', res: ['relic', 'titanium'], find: 'A colony barge, cold for forty years. Its manifest lists 2,000 souls and one sealed crate.' },
      { kind: 'anomaly', name: 'The Ember Heart', res: ['crystal'], find: 'A crystal heart beating in the dark of the red star. It pulses once a minute, like a clock.' },
    ],
  },
  {
    id: 'tidepool', name: 'Tidepool', star: 'Tidepool Blue', starClass: 'B8V blue giant', color: '#7db8ff',
    x: 520, y: 110, hazard: 'Radiation belts', hook: 'A hot blue star with ringed giants.',
    planets: [
      { name: 'Azure', type: 'gas giant', res: ['helium', 'xenon'], find: 'A blue giant whose storms are bigger than moons. Scoop-ships surf its cloud tops.', find2: 'Deep survey: a storm core that never moves — and a survey drone, still transmitting, inside it.' },
      { name: 'Ringlet', type: 'ringed world', res: ['ice', 'silica'], find: 'Rings of bright ice, shepherded by a moon no bigger than a town.' },
      { name: 'Foam', type: 'ocean moon', res: ['ice', 'spore'], find: 'Warm seas under thin ice; something glows in the deep and it is not the sun.' },
      { name: 'Spindrift', type: 'storm world', res: ['xenon', 'helium'], find: 'Winds of 900 km/h strip paint off hulls. The weather station here is uncrewed for a reason.' },
    ],
    pois: [
      { kind: 'station', name: 'Blue Anchorage', res: ['fuel'], find: 'A Warden patrol post; safe lanes, fair prices, and a long list of fines.' },
      { kind: 'moon', name: 'Breakwater', res: ['ice'], find: 'An ice moon that shields the inner worlds from the star\'s worst weather.' },
      { kind: 'anomaly', name: 'The Choir Bell', res: ['crystal'], find: 'A crystal that rings when the blue star flares. The Choir has left offerings at its base.' },
    ],
  },
  {
    id: 'marrow', name: 'Marrow', star: 'Marrow Deep', starClass: 'K4V orange dwarf', color: '#ffb347',
    x: 700, y: 200, hazard: 'Asteroid drift', hook: 'A bone-dry system, rich in metal.',
    planets: [
      { name: 'Marrow Prime', type: 'metal world', res: ['iron', 'titanium'], find: 'A planet that is mostly ore. The Freehold cut a canyon into it you can see from orbit.' },
      { name: 'Shaft', type: 'mine world', res: ['platinum', 'iron'], find: 'Shafts drop 30 km straight down. The miners say the bottom hums.' },
      { name: 'Grist', type: 'dust world', res: ['silica', 'iron'], find: 'Glass deserts where the sand is sharp enough to cut a suit.' },
      { name: 'Knuckle', type: 'iron asteroid-planet', res: ['titanium', 'relic'], find: 'A knuckle of solid iron, and a wrecked freighter fused into its side.' },
    ],
    pois: [
      { kind: 'station', name: 'Marrow Exchange', res: ['fuel'], find: 'The Reach\'s biggest ore market. Prices move while you watch.' },
      { kind: 'derelict', name: 'The Long Haul', res: ['platinum', 'fuel'], find: 'A hauler that ran out of fuel a light-year from help. Its tanks are still a quarter full.' },
      { kind: 'anomaly', name: 'The Glass Song', res: ['crystal'], find: 'Glass sand that sings when the wind moves it — a whole desert humming one chord.' },
    ],
  },
  {
    id: 'veil', name: 'Veil', star: 'Veil Shroud', starClass: 'A0V white star', color: '#e8f0ff',
    x: 880, y: 330, hazard: 'Nebula static — scanners struggle', hook: 'The nebula heart of the Reach.',
    planets: [
      { name: 'Shroud', type: 'nebula world', res: ['xenon', 'crystal'], find: 'A world wrapped in glowing gas; its sunsets last for weeks.' },
      { name: 'Lumen', type: 'crystal world', res: ['crystal', 'silica'], find: 'Crystal forests that sing when the wind moves through them.' },
      { name: 'Pale', type: 'ice world', res: ['ice', 'helium'], find: 'A pale iceball with a black ocean under the crust, kept warm by tides.' },
      { name: 'Wisp', type: 'gas dwarf', res: ['helium', 'xenon'], find: 'A wisp of a planet, mostly atmosphere, with floating spores the size of ships.' },
    ],
    pois: [
      { kind: 'station', name: 'Veil Observatory', res: ['fuel'], find: 'The Choir\'s great observatory; they pay well for wonders and ask strange questions.' },
      { kind: 'anomaly', name: 'The Lumen Choir', res: ['crystal', 'darkmatter'], find: 'Crystals arranged in a perfect circle, humming one note. No one built them. No one admits it.' },
      { kind: 'moon', name: 'Halo', res: ['ice'], find: 'A moon that wears a ring of its own, bright as a wedding band.' },
    ],
  },
  {
    id: 'gallow', name: 'Gallow', star: 'Gallow Black', starClass: 'Black hole remnant', color: '#b18cff',
    x: 1050, y: 480, hazard: 'Extreme gravity — slingshot heaven, danger too', hook: 'A dead star that still pulls.',
    planets: [
      { name: 'Eventide', type: 'accretion world', res: ['darkmatter', 'platinum'], find: 'A world lit only by the accretion disc. Its nights are brighter than most days.', find2: 'Deep survey: a signal from under the accretion disc, repeating the same three words.' },
      { name: 'Gallows', type: 'shattered world', res: ['relic', 'titanium'], find: 'A planet torn in half, its halves still orbiting each other like a warning.' },
      { name: 'Noose', type: 'iron world', res: ['iron', 'darkmatter'], find: 'Iron rains here, pulled sideways by the hole. The ground is a magnet.' },
      { name: 'Pardon', type: 'refuge world', res: ['ice', 'spore'], find: 'The one green world in a dead system — a monastery garden, tended by the Choir.' },
    ],
    pois: [
      { kind: 'station', name: 'Gallow Gate', res: ['fuel'], find: 'A Warden gate station; the last fuel before the far dark, and the first rescue after it.' },
      { kind: 'derelict', name: 'The Penitent', res: ['relic', 'darkmatter'], find: 'A prison ship, empty, its cells open from the inside. The log ends mid-sentence.' },
      { kind: 'anomaly', name: 'The Maw\'s Eye', res: ['darkmatter'], find: 'The black hole\'s photon ring, photographed a thousand times, understood by no one.' },
    ],
  },
];
// --- Systems 7–12 (appended to SYSTEMS) ---
SYSTEMS.push(
  {
    id: 'harvest', name: 'Harvest', star: 'Harvest Gold', starClass: 'G8V yellow dwarf', color: '#ffe08a',
    x: 240, y: 540, hazard: 'Harvest mites in the belts', hook: 'Breadbasket of the Reach.',
    planets: [
      { name: 'Sheaf', type: 'farm world', res: ['ice', 'spore'], find: 'Wheat fields the size of seas, harvested by machines older than the Charter.', find2: 'Deep survey: a seed vault under the wheat, holding strains from before the Charter.' },
      { name: 'Thresh', type: 'agri world', res: ['silica', 'iron'], find: 'Greenhouses under glass domes; the air smells of rain and turned earth.' },
      { name: 'Husk', type: 'dry world', res: ['iron', 'silica'], find: 'A dry world of husks and stubble, where the wells ran low a generation ago.' },
      { name: 'Glean', type: 'garden moon-world', res: ['spore', 'ice'], find: 'Glowspore meadows that light the night. The spores are worth more than the wheat.' },
    ],
    pois: [
      { kind: 'station', name: 'Harvest Granary', res: ['fuel'], find: 'A granary station; food is cheap here, and every freighter stops for lunch.' },
      { kind: 'moon', name: 'Chaff', res: ['ice'], find: 'An ice moon that waters the farm worlds, towed into place a century ago.' },
      { kind: 'anomaly', name: 'The Green Flash', res: ['spore'], find: 'A flash of green light at dusk, seen on the same hill every year. No one has caught it twice.' },
    ],
  },
  {
    id: 'frost', name: 'Frost', star: 'Frost Pale', starClass: 'F2V white dwarf', color: '#cfe8ff',
    x: 450, y: 620, hazard: 'Deep cold — fuel gels', hook: 'The cold edge of the chart.',
    planets: [
      { name: 'Rime', type: 'frozen world', res: ['ice', 'helium'], find: 'A world of rime and still air; footsteps from the first landing are still there.' },
      { name: 'Glacier', type: 'ice giant', res: ['ice', 'xenon'], find: 'Glaciers that crawl a metre a year and grind mountains flat.' },
      { name: 'Hoar', type: 'snow world', res: ['ice', 'silica'], find: 'Snow that never melts, under a sun too pale to warm it.' },
      { name: 'Sleet', type: 'slush world', res: ['ice', 'iron'], find: 'A world of half-frozen seas; the icebreakers here are heroes.' },
    ],
    pois: [
      { kind: 'station', name: 'Frost Haven', res: ['fuel'], find: 'A heated haven station; the last warm bed before the far dark.' },
      { kind: 'derelict', name: 'The Icebreaker', res: ['iron', 'fuel'], find: 'An icebreaker frozen into its own channel. Its crew walked home across the ice.' },
      { kind: 'anomaly', name: 'The Pale Choir', res: ['crystal'], find: 'Ice crystals that chime in the cold, a choir with no singers and no end.' },
    ],
  },
  {
    id: 'choirdeep', name: 'Choir Deep', star: 'Choir Deep', starClass: 'M5V red dwarf', color: '#ff9d9d',
    x: 660, y: 560, hazard: 'Choir pilgrim traffic', hook: 'The pilgrims\' holy system.',
    planets: [
      { name: 'Hymn', type: 'shrine world', res: ['crystal', 'relic'], find: 'A shrine world where every stone is carved. The Choir pays in relics for relics.' },
      { name: 'Verse', type: 'desert world', res: ['silica', 'iron'], find: 'Desert verses written in stone, a kilometre tall, readable only from orbit.' },
      { name: 'Canticle', type: 'cave world', res: ['crystal', 'xenon'], find: 'Caves that sing when the wind blows through — the Choir\'s first temple.' },
      { name: 'Amen', type: 'quiet world', res: ['ice', 'spore'], find: 'The quietest world in the Reach. Pilgrims come here to say nothing at all.' },
    ],
    pois: [
      { kind: 'station', name: 'Choir Basilica', res: ['fuel'], find: 'A basilica station; wonders are weighed here, and faith is traded like ore.' },
      { kind: 'anomaly', name: 'The First Note', res: ['crystal', 'darkmatter'], find: 'A single note, held forever, coming from a stone that was never struck.' },
      { kind: 'moon', name: 'Alto', res: ['helium'], find: 'A moon that orbits backwards, singing as it goes — the Choir\'s alto.' },
    ],
  },
  {
    id: 'rust', name: 'Rust', star: 'Rust Red', starClass: 'K7V orange dwarf', color: '#ff8a5c',
    x: 900, y: 620, hazard: 'Pirate lanes', hook: 'The rough end of the Reach.',
    planets: [
      { name: 'Rust Prime', type: 'rust desert', res: ['iron', 'titanium'], find: 'Red deserts, rusted wrecks, and crews who ask no questions.' },
      { name: 'Scrap', type: 'junk world', res: ['relic', 'iron'], find: 'A world built from wrecks. Everything here was something else first.' },
      { name: 'Flint', type: 'rocky world', res: ['silica', 'platinum'], find: 'Flint plains where the stones spark when the wind blows.' },
      { name: 'Dross', type: 'slag world', res: ['iron', 'silica'], find: 'Slag heaps from a century of smelting; the Freehold still picks them over.' },
    ],
    pois: [
      { kind: 'station', name: 'Rust Market', res: ['fuel'], find: 'A market with no questions and no receipts. Fuel is cheap; everything else is negotiable.' },
      { kind: 'derelict', name: 'The Cutpurse', res: ['platinum', 'relic'], find: 'A pirate cutter, scuttled by its own crew. The hold is still locked.' },
      { kind: 'anomaly', name: 'The Rust Hymn', res: ['relic'], find: 'A hymn broadcast from a dead transmitter, in a voice that sounds like yours.' },
    ],
  },
  {
    id: 'lantern', name: 'Lantern', star: 'Lantern Bright', starClass: 'A5V white star', color: '#fff3c4',
    x: 1120, y: 200, hazard: 'Bright glare — sensors dazzle', hook: 'The brightest star in the Reach.',
    planets: [
      { name: 'Beacon', type: 'light world', res: ['silica', 'crystal'], find: 'A world of mirrors and lenses; the whole planet is a lighthouse.' },
      { name: 'Prism', type: 'crystal world', res: ['crystal', 'xenon'], find: 'Prism deserts that split the starlight into rainbows a kilometre wide.' },
      { name: 'Glare', type: 'bright desert', res: ['silica', 'iron'], find: 'A desert so bright you land by instruments. The sand is powdered glass.' },
      { name: 'Lantern\'s Keep', type: 'fortress world', res: ['titanium', 'platinum'], find: 'A Warden fortress, built to guard the light. Its guns have never fired.' },
    ],
    pois: [
      { kind: 'station', name: 'Lantern Watch', res: ['fuel'], find: 'A Warden watch station; the brightest light in the Reach, and the safest.' },
      { kind: 'anomaly', name: 'The Second Sun', res: ['crystal'], find: 'A reflection that should not exist: a second sun, visible only from one hill.' },
      { kind: 'moon', name: 'Wicklight', res: ['helium'], find: 'A moon that glows at night, lit by the star it orbits.' },
    ],
  },
  {
    id: 'far dark', name: 'Far Dark', star: 'Far Dark', starClass: 'Brown dwarf', color: '#9d8cff',
    x: 1180, y: 60, hazard: 'Barely a star — cold and far', hook: 'The last system on the chart.',
    planets: [
      { name: 'Emberlast', type: 'ember world', res: ['darkmatter', 'relic'], find: 'The last warm rock in the Reach. Its glow is the only light for a light-year.' },
      { name: 'Nadir', type: 'dark world', res: ['darkmatter', 'platinum'], find: 'A world in permanent night, mined by lights. The miners dream in the dark.' },
      { name: 'Zenith', type: 'high world', res: ['xenon', 'helium'], find: 'A thin-aired world on the roof of the system, where the sky is black at noon.' },
      { name: 'Terminus', type: 'edge world', res: ['relic', 'darkmatter'], find: 'The edge of the chart. Beyond it, the Long Dark — and the reason this whole voyage exists.' },
    ],
    pois: [
      { kind: 'station', name: 'Terminus Relay', res: ['fuel'], find: 'A relay station at the end of everything; the last fuel, the last signal, the last word.' },
      { kind: 'derelict', name: 'The Last Chart', res: ['relic', 'darkmatter'], find: 'A survey ship, adrift, its chart complete and its crew gone. The final entry reads: we made it.' },
      { kind: 'anomaly', name: 'The Long Dark', res: ['darkmatter'], find: 'Not a thing but a coming: the dark between the stars, arriving on sol 120.' },
    ],
  },
);

// --- Systems 13–18: the frontier (v2). Newly charted — v4 gave each a station (a relay
// post for fuel, trade and frontier contracts) so the frontier is playable, not just
// charted. 3 planets carry a second, deeper discovery (find2), revealed by a deep survey
// (v3 adds 6 more: 9 deep finds).
SYSTEMS.push(
  {
    id: 'meridian', name: 'Meridian', star: 'Meridian White', starClass: 'A2V white star', color: '#f0f4ff',
    x: 150, y: 170, hazard: 'Comet swarm — fast ice', hook: 'A beacon system, first light of the Reach.',
    planets: [
      { name: 'Firstlight', type: 'beacon world', res: ['silica', 'crystal'], find: 'A world of mirrors built to catch the first light of the Reach — and throw it onward.' },
      { name: 'Relay', type: 'comm world', res: ['iron', 'silica'], find: 'Relay dishes the size of towns, still listening for a signal that never came.' },
      { name: 'Cometfall', type: 'ice world', res: ['ice', 'helium'], find: 'Comet ice, fresh-fallen, still fizzing in the thin air.', find2: 'Deep survey: a frozen archive under the ice — star charts from before the Charter.' },
      { name: 'Dusk', type: 'twilight world', res: ['spore', 'ice'], find: 'A world in permanent dusk; the glowspores here never sleep.' },
    ],
    pois: [
      { kind: 'station', name: 'Meridian Relay', res: ['fuel'], find: 'A relay station at the first light of the Reach; dishes the size of towns, still listening.' },
    ],
  },
  {
    id: 'hollow', name: 'Hollow', star: 'Hollow Ember', starClass: 'White dwarf', color: '#d8e6ff',
    x: 420, y: 400, hazard: 'Thin light — solar panels starve', hook: 'A dead star with a living secret.',
    planets: [
      { name: 'Coffin', type: 'hollow world', res: ['iron', 'titanium'], find: 'A world like a coffin lid, sealed tight — something knocks from inside.' },
      { name: 'Vestige', type: 'ruin world', res: ['relic', 'silica'], find: 'Ruins older than the Charter, in a script no one can read and everyone quotes.' },
      { name: 'Palefire', type: 'ember world', res: ['darkmatter', 'crystal'], find: 'The dead star\'s last fire, banked in crystal and still warm to the touch.' },
      { name: 'Hush', type: 'quiet world', res: ['ice', 'spore'], find: 'The quietest world in the Reach after Amen — and the Choir will not say why.', find2: 'Deep survey: a sealed vault under the hush, humming one note.' },
    ],
    pois: [
      { kind: 'station', name: 'Hollow Post', res: ['fuel'], find: 'A Warden post in a dead star system; the crew logs every knock from inside the hollow world.' },
    ],
  },
  {
    id: 'keel', name: 'Keel', star: 'Keel Red', starClass: 'M3V red dwarf', color: '#ff6b6b',
    x: 640, y: 370, hazard: 'Flare star — violent outbursts', hook: 'A red star with a drowned world.',
    planets: [
      { name: 'Drown', type: 'ocean world', res: ['ice', 'xenon'], find: 'A world that is all ocean and one island; the island is a ship.' },
      { name: 'Bilge', type: 'swamp world', res: ['spore', 'iron'], find: 'Swamps that smell of iron and rain; the bilge-rats here are the size of dogs.' },
      { name: 'Keelhaul', type: 'storm world', res: ['xenon', 'helium'], find: 'Winds that strip a hull in an hour — and a weather station that still reports.' },
      { name: 'Anchor', type: 'metal world', res: ['titanium', 'platinum'], find: 'A metal anchor the size of a moon, dropped by someone, somewhere, long ago.', find2: 'Deep survey: the anchor is hollow — a hangar, with a ship still in it.' },
    ],
    pois: [
      { kind: 'station', name: 'Keel Anchorage', res: ['fuel'], find: 'A Freehold anchorage over a drowned world; the island below is a ship, and the bar never closes.' },
    ],
  },
  {
    id: 'sable', name: 'Sable', star: 'Sable Young', starClass: 'T Tauri young star', color: '#ffd166',
    x: 950, y: 80, hazard: 'Protoplanetary dust — sensors blind', hook: 'A young star still building its worlds.',
    planets: [
      { name: 'Cradle', type: 'nursery world', res: ['silica', 'crystal'], find: 'A world still being born; mountains rise while you watch.', find2: 'Deep survey: a mountain that rose while the survey ran — the world is still being born.' },
      { name: 'Emberling', type: 'ember world', res: ['iron', 'darkmatter'], find: 'A baby planet, still glowing from its making.' },
      { name: 'Dustfall', type: 'dust world', res: ['silica', 'iron'], find: 'Dust that has not yet decided what planet to be.' },
      { name: 'Proto', type: 'proto world', res: ['helium', 'xenon'], find: 'A ball of gas learning to be a world; the scoop-ships come here to practice.' },
    ],
    pois: [
      { kind: 'station', name: 'Cradle Station', res: ['fuel'], find: 'A nursery station over a world still being born; the crew watches mountains rise on their shift.' },
    ],
  },
  {
    id: 'vigil', name: 'Vigil', star: 'Vigil Amber', starClass: 'K2V orange dwarf', color: '#ffb347',
    x: 1150, y: 360, hazard: 'Warden blockade — papers checked twice', hook: 'The last checkpoint before the dark.',
    planets: [
      { name: 'Gatehouse', type: 'fortress world', res: ['titanium', 'iron'], find: 'A gatehouse world; every ship in the Reach has been waved through here once.' },
      { name: 'Ledger', type: 'archive world', res: ['relic', 'silica'], find: 'The Wardens\' archive: every manifest, every fine, every pardon, in one cold vault.' },
      { name: 'Watch', type: 'watch world', res: ['ice', 'helium'], find: 'A watchtower world; the crew here has watched the dark for forty years.' },
      { name: 'Toll', type: 'toll world', res: ['platinum', 'iron'], find: 'A toll station the size of a moon; the tariff is one story, told well.' },
    ],
    pois: [
      { kind: 'station', name: 'Vigil Checkpoint', res: ['fuel'], find: 'The last checkpoint before the dark; the Wardens here check papers twice and stories once.' },
    ],
  },
  {
    id: 'abyss', name: 'Abyss', star: 'Abyss Pulse', starClass: 'Pulsar — neutron star', color: '#e0aaff',
    x: 1160, y: 620, hazard: 'Radiation pulses — timing is everything', hook: 'A lighthouse that blinks in gamma rays.',
    planets: [
      { name: 'Pulse', type: 'pulse world', res: ['darkmatter', 'crystal'], find: 'A world that blinks with the pulsar — light, dark, light, dark, like a heartbeat.', find2: 'Deep survey: the pulsar\'s blink spells a pattern — a countdown, or a clock.' },
      { name: 'Gamma', type: 'radiation world', res: ['xenon', 'platinum'], find: 'Gamma-lit plains where the rocks glow faintly and the survey suits hum.' },
      { name: 'Tick', type: 'clock world', res: ['titanium', 'relic'], find: 'A world of clockwork ruins, ticking in time with the star.' },
      { name: 'Lastlight', type: 'dark world', res: ['darkmatter', 'relic'], find: 'The last light in the Reach; beyond it, only the Long Dark.' },
    ],
    pois: [
      { kind: 'station', name: 'Pulse Station', res: ['fuel'], find: 'A station riding the pulsar\'s blink; the crew times their sleep to the gamma flash.' },
    ],
  },
);

// --- Systems 19–20: the far frontier (v3). Planets only, like systems 13–18.
// Shoal sits in the bottom-left gap of the chart, Drift in the bottom-centre gap;
// both were placed where the galaxy map stays legible (nearest neighbour 88+ px
// on screen, no label overlaps — verified by node geometry + the re-shot cover).
SYSTEMS.push(
  {
    id: 'shoal', name: 'Shoal', star: 'Shoal Shallows', starClass: 'K5V orange dwarf', color: '#ffcf99',
    x: 300, y: 630, hazard: 'Shallow lanes — reef shoals', hook: 'A reef of dead ships, picked clean by salvagers.',
    planets: [
      { name: 'Reef', type: 'reef world', res: ['silica', 'iron'], find: 'A reef of wrecked hulls, picked clean by salvagers who leave the bones in place.' },
      { name: 'Flotsam', type: 'debris world', res: ['iron', 'relic'], find: 'Flotsam from a hundred wrecks, drifting in a slow gyre around the star.' },
      { name: 'Wrecklight', type: 'wreck world', res: ['titanium', 'platinum'], find: 'A wreck that still has its running lights on. No one boards it twice.' },
      { name: 'Lowtide', type: 'tidal ocean world', res: ['ice', 'spore'], find: 'Tides a kilometre high, twice a day, and a shore that never stays put.' },
    ],
    pois: [
      { kind: 'station', name: 'Shoal Salvage', res: ['fuel'], find: 'A salvager station over a reef of wrecks; the bones stay in place, the running lights stay on.' },
    ],
  },
  {
    id: 'drift', name: 'Drift', star: 'Drift Dark', starClass: 'Rogue system — no star', color: '#9fd8c9',
    x: 760, y: 620, hazard: 'No star — cold and dark', hook: 'A system with no sun, adrift between the stars.',
    planets: [
      { name: 'Wayward', type: 'rogue world', res: ['darkmatter', 'relic'], find: 'A world with no sun, kept warm by its own core — and by something underneath.' },
      { name: 'Coldharbor', type: 'frozen world', res: ['ice', 'helium'], find: 'A harbour frozen solid, its ships still moored, its crews still aboard — asleep.' },
      { name: 'Drifter', type: 'ice storm world', res: ['ice', 'xenon'], find: 'An ice world in a permanent storm; the wind never stops, and neither do the survey beacons.' },
      { name: 'Farlight', type: 'dark world', res: ['xenon', 'darkmatter'], find: 'The farthest light in the Reach — a lamp left burning for ships that never come.' },
    ],
    pois: [
      { kind: 'station', name: 'Drift Beacon', res: ['fuel'], find: 'A beacon station with no sun to orbit; its lamp burns for ships that never come, just in case.' },
    ],
  },
);

// --- Derived counts (the ledger, computed not asserted) ---
export const PLANET_COUNT = SYSTEMS.reduce((n, s) => n + s.planets.length, 0); // 80
export const POI_COUNT = SYSTEMS.reduce((n, s) => n + s.pois.length, 0); // 44
export const SITE_COUNT = PLANET_COUNT + POI_COUNT; // 124
export const DEEP_DISCOVERY_COUNT = SYSTEMS.reduce((n, s) => n + s.planets.filter((p) => p.find2).length, 0); // 9
export const DISCOVERY_COUNT = PLANET_COUNT + SYSTEMS.reduce((n, s) => n + s.pois.filter((p) => p.kind === 'anomaly').length, 0) + DEEP_DISCOVERY_COUNT; // 80 + 12 + 9 = 101

// --- Contracts: 32 delivery jobs. { id, name, resource, qty, system, pay, bySol, faction } ---
// c25–c32 (v4) are the frontier jobs: one per frontier system, delivered at that
// system's new station, using resources surveyed from the system's own planets.
export const CONTRACTS = [
  { id: 'c01', name: 'Ice for Haven', resource: 'ice', qty: 6, system: 'solace', pay: 180, bySol: 30, faction: 'charter' },
  { id: 'c02', name: 'Iron for the Spire', resource: 'iron', qty: 8, system: 'solace', pay: 200, bySol: 40, faction: 'charter' },
  { id: 'c03', name: 'Helium for Ember Works', resource: 'helium', qty: 4, system: 'ember', pay: 260, bySol: 45, faction: 'freehold' },
  { id: 'c04', name: 'Titanium for the Furnace', resource: 'titanium', qty: 5, system: 'ember', pay: 320, bySol: 50, faction: 'freehold' },
  { id: 'c05', name: 'Xenon for Blue Anchorage', resource: 'xenon', qty: 4, system: 'tidepool', pay: 300, bySol: 55, faction: 'wardens' },
  { id: 'c06', name: 'Ice for Breakwater', resource: 'ice', qty: 8, system: 'tidepool', pay: 150, bySol: 35, faction: 'wardens' },
  { id: 'c07', name: 'Platinum for Marrow', resource: 'platinum', qty: 3, system: 'marrow', pay: 380, bySol: 60, faction: 'freehold' },
  { id: 'c08', name: 'Silica for the Exchange', resource: 'silica', qty: 10, system: 'marrow', pay: 220, bySol: 50, faction: 'freehold' },
  { id: 'c09', name: 'Crystals for the Observatory', resource: 'crystal', qty: 3, system: 'veil', pay: 420, bySol: 65, faction: 'choir' },
  { id: 'c10', name: 'Xenon for the Veil', resource: 'xenon', qty: 5, system: 'veil', pay: 340, bySol: 60, faction: 'choir' },
  { id: 'c11', name: 'Relics for Gallow Gate', resource: 'relic', qty: 2, system: 'gallow', pay: 480, bySol: 70, faction: 'wardens' },
  { id: 'c12', name: 'Dark matter for the Maw', resource: 'darkmatter', qty: 2, system: 'gallow', pay: 600, bySol: 80, faction: 'choir' },
  { id: 'c13', name: 'Glowspores for Sheaf', resource: 'spore', qty: 5, system: 'harvest', pay: 340, bySol: 55, faction: 'charter' },
  { id: 'c14', name: 'Ice for the Granary', resource: 'ice', qty: 10, system: 'harvest', pay: 180, bySol: 40, faction: 'charter' },
  { id: 'c15', name: 'Helium for Frost Haven', resource: 'helium', qty: 5, system: 'frost', pay: 320, bySol: 60, faction: 'wardens' },
  { id: 'c16', name: 'Iron for the Icebreaker', resource: 'iron', qty: 10, system: 'frost', pay: 240, bySol: 50, faction: 'freehold' },
  { id: 'c17', name: 'Crystals for the Basilica', resource: 'crystal', qty: 4, system: 'choirdeep', pay: 460, bySol: 70, faction: 'choir' },
  { id: 'c18', name: 'Silica for the Verses', resource: 'silica', qty: 8, system: 'choirdeep', pay: 200, bySol: 55, faction: 'choir' },
  { id: 'c19', name: 'Titanium for Rust Market', resource: 'titanium', qty: 5, system: 'rust', pay: 360, bySol: 65, faction: 'freehold' },
  { id: 'c20', name: 'Platinum for the Cutpurse', resource: 'platinum', qty: 3, system: 'rust', pay: 400, bySol: 70, faction: 'freehold' },
  { id: 'c21', name: 'Crystals for Lantern Watch', resource: 'crystal', qty: 4, system: 'lantern', pay: 460, bySol: 75, faction: 'wardens' },
  { id: 'c22', name: 'Silica for the Beacon', resource: 'silica', qty: 10, system: 'lantern', pay: 240, bySol: 60, faction: 'wardens' },
  { id: 'c23', name: 'Dark matter for Terminus', resource: 'darkmatter', qty: 3, system: 'far dark', pay: 720, bySol: 90, faction: 'charter' },
  { id: 'c24', name: 'Relics for the Last Chart', resource: 'relic', qty: 3, system: 'far dark', pay: 560, bySol: 85, faction: 'choir' },
  { id: 'c25', name: 'Crystal for Firstlight', resource: 'crystal', qty: 3, system: 'meridian', pay: 460, bySol: 75, faction: 'charter' },
  { id: 'c26', name: 'Relics for the Vestige', resource: 'relic', qty: 2, system: 'hollow', pay: 500, bySol: 80, faction: 'choir' },
  { id: 'c27', name: 'Platinum for the Anchor', resource: 'platinum', qty: 3, system: 'keel', pay: 420, bySol: 75, faction: 'freehold' },
  { id: 'c28', name: 'Crystals for the Cradle', resource: 'crystal', qty: 4, system: 'sable', pay: 480, bySol: 80, faction: 'choir' },
  { id: 'c29', name: 'Titanium for the Gatehouse', resource: 'titanium', qty: 5, system: 'vigil', pay: 400, bySol: 75, faction: 'wardens' },
  { id: 'c30', name: 'Dark matter for the Pulse', resource: 'darkmatter', qty: 2, system: 'abyss', pay: 650, bySol: 85, faction: 'charter' },
  { id: 'c31', name: 'Titanium for the Wrecklight', resource: 'titanium', qty: 4, system: 'shoal', pay: 380, bySol: 80, faction: 'freehold' },
  { id: 'c32', name: 'Helium for Coldharbor', resource: 'helium', qty: 5, system: 'drift', pay: 340, bySol: 85, faction: 'wardens' },
];

// --- Feats: 30. { id, name, desc, test(state) is evaluated in world.js by key } ---
export const FEATS = [
  { id: 'f01', name: 'First Light', desc: 'Leave Solace for the first time.' },
  { id: 'f02', name: 'First Scan', desc: 'Scan your first world.' },
  { id: 'f03', name: 'First Find', desc: 'Log your first discovery.' },
  { id: 'f04', name: 'Slingshot', desc: 'Bank fuel in a gravity slingshot.' },
  { id: 'f05', name: 'Three Systems', desc: 'Visit 3 star systems.' },
  { id: 'f06', name: 'Six Systems', desc: 'Visit 6 star systems.' },
  { id: 'f07', name: 'All Twenty', desc: 'Visit all 20 systems.' },
  { id: 'f08', name: 'Ten Finds', desc: 'Log 10 discoveries.' },
  { id: 'f09', name: 'Thirty Finds', desc: 'Log 30 discoveries.' },
  { id: 'f10', name: 'Full Chart', desc: 'Log all 101 discoveries.' },
  { id: 'f11', name: 'First Contract', desc: 'Deliver your first contract.' },
  { id: 'f12', name: 'Five Contracts', desc: 'Deliver 5 contracts.' },
  { id: 'f13', name: 'Twelve Contracts', desc: 'Deliver 12 contracts.' },
  { id: 'f14', name: 'Full Ledger', desc: 'Deliver all 32 contracts.' },
  { id: 'f15', name: 'Rich', desc: 'Hold 1,000 credits at once.' },
  { id: 'f16', name: 'Tycoon', desc: 'Hold 3,000 credits at once.' },
  { id: 'f17', name: 'First Refit', desc: 'Buy your first upgrade.' },
  { id: 'f18', name: 'Full Refit', desc: 'Own 9 upgrades.' },
  { id: 'f19', name: 'Maxed Hull', desc: 'Own all 22 upgrades.' },
  { id: 'f20', name: 'Sling King', desc: 'Bank 100 fuel in slingshots.' },
  { id: 'f21', name: 'Far Dark', desc: 'Reach the Far Dark system.' },
  { id: 'f22', name: 'Gallow Run', desc: 'Visit the Gallow black hole.' },
  { id: 'f23', name: 'Choir Friend', desc: 'Reach standing 5 with the Choir.' },
  { id: 'f24', name: 'Freehold Friend', desc: 'Reach standing 5 with the Freehold.' },
  { id: 'f25', name: 'Warden Friend', desc: 'Reach standing 5 with the Wardens.' },
  { id: 'f26', name: 'Charter Friend', desc: 'Reach standing 5 with the Charter.' },
  { id: 'f27', name: 'Speed Chart', desc: 'Log 10 discoveries before sol 30.' },
  { id: 'f28', name: 'Fuel Miser', desc: 'Finish a leg with 150+ fuel left.' },
  { id: 'f29', name: 'Survivor', desc: 'Survive 5 random events.' },
  { id: 'f30', name: 'Long Dark', desc: 'Still charting on sol 100.' },
];

// --- Events: 24 random encounters on travel. { id, name, text, effect } ---
export const EVENTS = [
  { id: 'e01', name: 'Solar Flare', text: 'A flare washes over the hull. Shielding holds — barely.', effect: 'fuel-6' },
  { id: 'e02', name: 'Drifting Cache', text: 'A sealed cache drifts by, stencilled with a Charter mark.', effect: 'credits+80' },
  { id: 'e03', name: 'Micrometeorites', text: 'A pebble storm rattles the hull. No breach, but the paint is gone.', effect: 'fuel-4' },
  { id: 'e04', name: 'Pilgrim Convoy', text: 'Choir pilgrims share tea and a star chart over the radio.', effect: 'standing-choir+1' },
  { id: 'e05', name: 'Warden Inspection', text: 'A patrol boards, checks the manifest, waves you on.', effect: 'standing-wardens+1' },
  { id: 'e06', name: 'Freehold Trader', text: 'A belter trader swaps fuel for a story and a fair price.', effect: 'fuel+10' },
  { id: 'e07', name: 'Derelict Signal', text: 'A faint SOS from a wreck. You log it for the Wardens.', effect: 'credits+60' },
  { id: 'e08', name: 'Comet Tail', text: 'You fly through a comet tail and scoop fresh ice.', effect: 'ice+3' },
  { id: 'e09', name: 'Static Storm', text: 'Nebula static fries a sensor. The spare was in the locker.', effect: 'credits-40' },
  { id: 'e10', name: 'Stowaway', text: 'A stowaway is found in the hold, hungry and harmless.', effect: 'credits-30' },
  { id: 'e11', name: 'Pirate Hail', text: 'A cutter hails you, sizes up the hull, and thinks better of it.', effect: 'fuel-8' },
  { id: 'e12', name: 'Aurora', text: 'An aurora fills the sky for an hour. The crew watches in silence.', effect: 'none' },
  { id: 'e13', name: 'Fuel Leak', text: 'A valve weeps fuel into the dark until you catch it.', effect: 'fuel-10' },
  { id: 'e14', name: 'Salvage', text: 'A wrecked drone yields a platinum coil.', effect: 'platinum+1' },
  { id: 'e15', name: 'Charter Courier', text: 'A Charter courier passes on a sealed order and a bonus.', effect: 'credits+100' },
  { id: 'e16', name: 'Ice Field', text: 'You thread an ice field and come out with a full scoop.', effect: 'ice+4' },
  { id: 'e17', name: 'Ghost Signal', text: 'A signal that is your own echo, nine seconds late.', effect: 'none' },
  { id: 'e18', name: 'Solar Wind', text: 'A strong wind pushes you along — free speed, no burn.', effect: 'fuel+6' },
  { id: 'e19', name: 'Miners\' Distress', text: 'You tow a broken miner to the nearest station. They pay in ore.', effect: 'iron+4' },
  { id: 'e20', name: 'Choir Hymn', text: 'A hymn drifts across the radio, in a language no one speaks.', effect: 'standing-choir+1' },
  { id: 'e21', name: 'Sensor Ghost', text: 'The scanner insists there is a planet where there is none.', effect: 'none' },
  { id: 'e22', name: 'Fuel Cache', text: 'An old Charter cache, still sealed, still full.', effect: 'fuel+15' },
  { id: 'e23', name: 'Dust Devil', text: 'A dust devil on a flyby coats the lenses. You wipe them twice.', effect: 'credits-20' },
  { id: 'e24', name: 'Lucky Star', text: 'A shooting star crosses your bow. The crew takes it as a sign.', effect: 'credits+50' },
];
