// Starfall Chart — game state: travel, scan, survey, contracts, shop, feats, events.
// Pure logic: no DOM, no canvas. render.js paints whatever this holds.
import {
  BEST_KEY, DEEP_SURVEY_SOLS, FACTIONS, FUEL_PER_LY, RESOURCE_BY_ID,
  SEASON_SOLS, SHIPS, SLINGSHOT_REFUND, SOLS_PER_LY, START_CREDITS, START_FUEL, SURVEY_SOLS,
  UPGRADES,
} from './config.js';
import { CONTRACTS, DISCOVERY_COUNT, EVENTS, FEATS as FEAT_DEFS, SYSTEMS as SYS } from './data.js';
import { createRandom, pick } from './random.js';

export const EVENT_TRAVEL = 'travel';
export const EVENT_DISCOVER = 'discover';
export const EVENT_OVER = 'over';

// Deterministic per-system layout: planets on fixed orbits, POIs on an outer ring.
export function systemLayout(system, index) {
  const cx = 430;
  const cy = 360;
  const planets = system.planets.map((p, i) => {
    const angle = -Math.PI / 2 + (i / system.planets.length) * Math.PI * 2 + index * 0.35;
    const r = 95 + i * 52;
    return { ...p, kind: 'planet', systemId: system.id, x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r * 0.82, orbit: r, angle, radius: 13 + (p.res.length * 2) };
  });
  const pois = system.pois.map((p, i) => {
    const angle = Math.PI * 0.15 + (i / system.pois.length) * Math.PI * 2 + index * 0.2;
    const r = 300;
    return { ...p, systemId: system.id, x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r * 0.78, radius: 11 };
  });
  return { cx, cy, planets, pois };
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// Light-years between two systems on the galaxy map (map is 1280x720, ~26 ly across).
function lyBetween(a, b) {
  return Math.max(1, Math.round(dist(a, b) / 48));
}

// Which other stars does the leg pass close to? Those are slingshot opportunities.
function slingshotStars(from, to) {
  const found = [];
  for (const s of SYS) {
    if (s.id === from.id || s.id === to.id) continue;
    // Distance from the star to the leg segment.
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((s.x - from.x) * dx + (s.y - from.y) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const px = from.x + t * dx;
    const py = from.y + t * dy;
    if (Math.hypot(s.x - px, s.y - py) < 70) found.push(s);
  }
  return found;
}

export function createWorld(rng) {
  const state = freshState();

  function freshState() {
    return {
      screen: 'title', // title | play | over
      view: 'galaxy', // galaxy | system
      shipId: 'kestrel',
      ship: SHIPS[0],
      systemId: 'solace',
      pos: { x: SYS[0].x, y: SYS[0].y }, // ship position on the galaxy map
      targetId: null, // selected system id (galaxy) or site key (system view)
      route: null, // { to, ly, fuel, sols, slingshots: [stars], refund }
      travelling: null, // { from, to, t, dur, slingshots }
      fuel: START_FUEL,
      maxFuel: START_FUEL,
      credits: START_CREDITS,
      sol: 1,
      cargo: {}, // resource id -> qty
      cargoUsed: 0,
      cargoCap: SHIPS[0].cargo,
      scanned: new Set(), // site keys scanned
      discovered: new Set(), // site keys that count as discoveries (planets + anomalies + deep finds)
      surveyed: new Set(), // every site key surveyed, discoveries or not (v3: stations/moons/derelicts no longer inflate FINDS)
      visited: new Set(['solace']),
      contractsDone: new Set(),
      contractsFailed: new Set(),
      feats: new Set(),
      standing: { charter: 2, freehold: 1, choir: 1, wardens: 1 },
      upgrades: new Set(),
      log: [],
      routeLedger: [], // { text, fuel, sols } per leg, reconciled in the UI
      eventsSurvived: 0,
      fuelBanked: 0,
      discoveriesPaid: 0,
      selectedSite: null, // { kind, ... } in system view
      message: '',
      messageAt: 0,
      overReason: '',
      best: 0,
      seed: 0,
    };
  }

  function siteKey(systemId, name) {
    return `${systemId}:${name}`;
  }

  function currentSystem() {
    return SYS.find((s) => s.id === state.systemId);
  }

  function log(text) {
    state.log.unshift(`Sol ${state.sol} — ${text}`);
    if (state.log.length > 8) state.log.length = 8;
  }

  function say(text) {
    state.message = text;
    state.messageAt = Date.now();
  }

  function cargoCount() {
    return Object.values(state.cargo).reduce((n, q) => n + q, 0);
  }

  function score() {
    return (
      state.discovered.size * 10 +
      state.contractsDone.size * 25 +
      Math.floor(state.credits / 10) +
      state.feats.size * 15 +
      Math.floor(state.fuelBanked / 5)
    );
  }

  // --- Derived ship stats from upgrades ---
  function engineDiscount() {
    let d = 0;
    if (state.upgrades.has('engine1')) d += 0.15;
    if (state.upgrades.has('engine2')) d += 0.15;
    return d;
  }
  function scoopBonus() {
    let b = 0;
    if (state.upgrades.has('scoop1')) b += 0.25;
    if (state.upgrades.has('scoop2')) b += 0.25;
    if (state.upgrades.has('scoop3')) b += 0.25;
    return b;
  }
  function scanDepth() {
    let d = state.ship.scan;
    if (state.upgrades.has('scan1')) d = Math.max(d, 2);
    if (state.upgrades.has('scan2')) d = Math.max(d, 3);
    if (state.upgrades.has('scan3')) d = 99;
    return d;
  }
  function drillYield() {
    let y = 2;
    if (state.upgrades.has('drill1')) y += 1;
    if (state.upgrades.has('drill2')) y += 1;
    return y;
  }

  // --- Feats: evaluated after every action ---
  function checkFeats() {
    const s = state;
    const has = (id) => s.feats.has(id);
    const grant = (id) => {
      if (!has(id)) {
        s.feats.add(id);
        const def = FEAT_DEFS.find((f) => f.id === id);
        if (def) log(`FEAT — ${def.name}: ${def.desc}`);
        return true;
      }
      return false;
    };
    let fresh = false;
    if (s.visited.size >= 2) fresh = grant('f01') || fresh;
    if (s.scanned.size >= 1) fresh = grant('f02') || fresh;
    if (s.discovered.size >= 1) fresh = grant('f03') || fresh;
    if (s.fuelBanked > 0) fresh = grant('f04') || fresh;
    if (s.visited.size >= 3) fresh = grant('f05') || fresh;
    if (s.visited.size >= 6) fresh = grant('f06') || fresh;
    if (s.visited.size >= SYS.length) fresh = grant('f07') || fresh;
    if (s.discovered.size >= 10) fresh = grant('f08') || fresh;
    if (s.discovered.size >= 30) fresh = grant('f09') || fresh;
    if (s.discovered.size >= DISCOVERY_COUNT) fresh = grant('f10') || fresh;
    if (s.contractsDone.size >= 1) fresh = grant('f11') || fresh;
    if (s.contractsDone.size >= 5) fresh = grant('f12') || fresh;
    if (s.contractsDone.size >= 12) fresh = grant('f13') || fresh;
    if (s.contractsDone.size >= CONTRACTS.length) fresh = grant('f14') || fresh;
    if (s.credits >= 1000) fresh = grant('f15') || fresh;
    if (s.credits >= 3000) fresh = grant('f16') || fresh;
    if (s.upgrades.size >= 1) fresh = grant('f17') || fresh;
    if (s.upgrades.size >= 9) fresh = grant('f18') || fresh;
    if (s.upgrades.size >= UPGRADES.length) fresh = grant('f19') || fresh;
    if (s.fuelBanked >= 100) fresh = grant('f20') || fresh;
    if (s.visited.has('far dark')) fresh = grant('f21') || fresh;
    if (s.visited.has('gallow')) fresh = grant('f22') || fresh;
    if (s.standing.choir >= 5) fresh = grant('f23') || fresh;
    if (s.standing.freehold >= 5) fresh = grant('f24') || fresh;
    if (s.standing.wardens >= 5) fresh = grant('f25') || fresh;
    if (s.standing.charter >= 5) fresh = grant('f26') || fresh;
    if (s.discovered.size >= 10 && s.sol <= 30) fresh = grant('f27') || fresh;
    if (s.fuel >= 150) fresh = grant('f28') || fresh;
    if (s.eventsSurvived >= 5) fresh = grant('f29') || fresh;
    if (s.sol >= 100) fresh = grant('f30') || fresh;
    return fresh;
  }

  // --- Travel ---
  function planRoute(toId) {
    const from = SYS.find((s) => s.id === state.systemId);
    const to = SYS.find((s) => s.id === toId);
    if (!from || !to || toId === state.systemId) return null;
    const ly = lyBetween(from, to);
    const fuel = Math.max(2, Math.round(ly * FUEL_PER_LY * (1 - engineDiscount())));
    const sols = Math.max(1, Math.round(ly * SOLS_PER_LY * 0.5));
    const slingshots = slingshotStars(from, to);
    const refund = Math.round(slingshots.length * SLINGSHOT_REFUND * (1 + scoopBonus()));
    return { to, ly, fuel, sols, slingshots, refund, net: Math.max(0, fuel - refund) };
  }

  function maybeEvent() {
    if (rng() > 0.3) return null;
    const ev = pick(rng, EVENTS);
    const shield = state.upgrades.has('shield1');
    let applied = ev.effect;
    if (shield && ev.effect.startsWith('fuel-')) {
      const n = Math.ceil(parseInt(ev.effect.slice(5), 10) / 2);
      applied = `fuel-${n}`;
    }
    applyEffect(applied);
    state.eventsSurvived += 1;
    log(`EVENT — ${ev.name}: ${ev.text}`);
    return ev;
  }

  function applyEffect(effect) {
    const [kind, val] = effect.split(/([+-]\d+)$/).filter(Boolean);
    if (effect === 'none') return;
    const n = parseInt(val, 10) || 0;
    if (kind === 'fuel') state.fuel = Math.max(0, Math.min(state.maxFuel, state.fuel + n));
    else if (kind === 'credits') state.credits = Math.max(0, state.credits + n);
    else if (kind.startsWith('standing-')) {
      const f = kind.slice(9);
      state.standing[f] = Math.max(0, Math.min(6, (state.standing[f] || 0) + n));
    } else if (RESOURCE_BY_ID[kind]) {
      state.cargo[kind] = Math.max(0, (state.cargo[kind] || 0) + n);
    }
  }

  function flyTo(toId) {
    const route = planRoute(toId);
    if (!route) return false;
    if (state.fuel < route.net) {
      say(`Not enough fuel — need ${route.net}, have ${Math.floor(state.fuel)}. Buy fuel at a station (V sells cargo, fuel is bought at stations).`);
      return false;
    }
    state.fuel -= route.net;
    state.sol = Math.min(SEASON_SOLS, state.sol + route.sols);
    const from = currentSystem();
    // Ledger lines are origin → destination (v3: destination-only lines made the
    // flown Tidepool→Veil leg read as a duplicate of the plotted Veil→Tidepool leg).
    state.routeLedger.unshift({ text: `${from.name} → ${route.to.name} — ${route.ly} ly, ${route.net} fuel, ${route.sols} sols`, fuel: route.net, sols: route.sols });
    if (route.slingshots.length) {
      state.fuelBanked += route.refund;
      log(`SLINGSHOT — flew ${route.slingshots.map((s) => s.name).join(' + ')} and banked ${route.refund} fuel.`);
    }
    state.travelling = { from: { x: from.x, y: from.y }, to: { x: route.to.x, y: route.to.y }, t: 0, dur: 0.9 };
    state.systemId = toId;
    state.visited.add(toId);
    state.view = 'galaxy';
    state.targetId = null;
    state.route = null;
    state.selectedSite = null;
    const ev = maybeEvent();
    log(`Arrived ${route.to.name} (${route.to.starClass}). ${route.to.hook}`);
    checkFeats();
    if (state.sol >= SEASON_SOLS) endGame('The Long Dark arrived on sol 120.');
    return true;
  }

  // --- Scan / survey ---
  function siteResources(site) {
    return site.res;
  }

  function scanSite(site) {
    const key = siteKey(site.systemId, site.name);
    if (state.scanned.has(key)) {
      say(`${site.name} is already scanned.`);
      return false;
    }
    state.scanned.add(key);
    log(`SCAN — ${site.name}: ${siteResources(site).slice(0, scanDepth()).map((r) => RESOURCE_BY_ID[r].name).join(', ')}${site.res.length > scanDepth() ? ' + more (upgrade scanner)' : ''}.`);
    checkFeats();
    return true;
  }

  function surveySite(site) {
    const key = siteKey(site.systemId, site.name);
    if (state.surveyed.has(key)) {
      say(`${site.name} is already charted.`);
      return false;
    }
    if (cargoCount() + drillYield() > state.cargoCap) {
      say('Cargo hold is full — sell at a station (V) before surveying.');
      return false;
    }
    const depth = scanDepth();
    const revealed = site.res.slice(0, depth);
    for (const r of revealed) state.cargo[r] = (state.cargo[r] || 0) + drillYield();
    state.surveyed.add(key);
    // Only ledger discoveries count toward FINDS (v3 fix for the Layer-2 gap:
    // stations, moons and derelicts used to inflate discovered past its own
    // denominator). Planets and anomalies count; a raw planet has no kind yet.
    const isDiscovery = site.kind === 'planet' || site.kind === 'anomaly' || site.kind === undefined;
    if (isDiscovery) state.discovered.add(key);
    state.sol = Math.min(SEASON_SOLS, state.sol + SURVEY_SOLS);
    const pay = 25 + (state.upgrades.has('lab1') ? 10 : 0);
    state.credits += pay;
    state.discoveriesPaid += pay;
    log(`DISCOVERY — ${site.name}: ${site.find}`);
    log(`Survey paid ${pay} credits. Cargo +${revealed.length * drillYield()} units.`);
    checkFeats();
    if (state.sol >= SEASON_SOLS) endGame('The Long Dark arrived on sol 120.');
    return true;
  }

  // Deep survey (v4): a distinct player action, not an auto-award. A surveyed planet
  // with a second find (find2) can be deep-surveyed for 1 sol (free with the Deep
  // Probe refit) to reveal that second discovery as its own log line. The find2
  // counts toward the 101 exactly once; stations/moons/derelicts have no find2.
  function deepSurvey(site) {
    const key = siteKey(site.systemId, site.name);
    if (!site.find2) {
      say(`${site.name} holds no deeper secret — survey it and move on.`);
      return false;
    }
    if (!state.surveyed.has(key)) {
      say(`Survey ${site.name} first — a deep survey needs the first chart.`);
      return false;
    }
    if (state.discovered.has(`${key}:deep`)) {
      say(`${site.name} is already deep-surveyed.`);
      return false;
    }
    const cost = state.upgrades.has('deep1') ? 0 : DEEP_SURVEY_SOLS;
    state.sol = Math.min(SEASON_SOLS, state.sol + cost);
    state.discovered.add(`${key}:deep`);
    log(`DISCOVERY — ${site.name} (deep survey): ${site.find2}`);
    if (cost > 0) log(`Deep survey cost ${cost} sol.`);
    checkFeats();
    if (state.sol >= SEASON_SOLS) endGame('The Long Dark arrived on sol 120.');
    return true;
  }

  // --- Station: buy fuel, upgrades, sell cargo, deliver contracts ---
  function buyFuel(amount) {
    const cost = amount * 2;
    if (state.credits < cost) {
      say(`Fuel costs ${cost} credits — you have ${state.credits}.`);
      return false;
    }
    if (state.fuel >= state.maxFuel) {
      say('Tanks are already full.');
      return false;
    }
    const room = Math.min(amount, state.maxFuel - state.fuel);
    state.credits -= Math.round(room * 2);
    state.fuel += room;
    log(`Bought ${room} fuel for ${Math.round(room * 2)} credits.`);
    return true;
  }

  function buyUpgrade(id) {
    const up = UPGRADES.find((u) => u.id === id);
    if (!up || state.upgrades.has(id)) return false;
    if (state.credits < up.cost) {
      say(`${up.name} costs ${up.cost} credits — you have ${state.credits}.`);
      return false;
    }
    state.credits -= up.cost;
    state.upgrades.add(id);
    if (up.apply === 'fuel') state.maxFuel += parseInt(up.desc.match(/\+(\d+)/)?.[1] || '0', 10);
    if (up.apply === 'cargo') state.cargoCap += parseInt(up.desc.match(/\+(\d+)/)?.[1] || '0', 10);
    log(`REFIT — ${up.name} installed (${up.desc}).`);
    checkFeats();
    return true;
  }

  function sellCargo() {
    const total = cargoCount();
    if (total === 0) {
      say('Hold is empty — nothing to sell.');
      return 0;
    }
    let value = 0;
    for (const [id, qty] of Object.entries(state.cargo)) value += qty * RESOURCE_BY_ID[id].value;
    value = Math.round(value * (1 + (state.standing.freehold - 1) * 0.05));
    state.credits += value;
    state.cargo = {};
    log(`Sold ${total} units of cargo for ${value} credits (Freehold standing bonus applied).`);
    checkFeats();
    return value;
  }

  function deliverableContracts() {
    return CONTRACTS.filter((c) => {
      if (state.contractsDone.has(c.id) || state.contractsFailed.has(c.id)) return false;
      if (c.system !== state.systemId) return false;
      if (state.sol > c.bySol) {
        state.contractsFailed.add(c.id);
        return false;
      }
      return (state.cargo[c.resource] || 0) >= c.qty;
    });
  }

  function deliverContract(id) {
    const c = CONTRACTS.find((x) => x.id === id);
    if (!c || state.contractsDone.has(id)) return false;
    if ((state.cargo[c.resource] || 0) < c.qty) {
      say(`Need ${c.qty} ${RESOURCE_BY_ID[c.resource].name} — you have ${state.cargo[c.resource] || 0}.`);
      return false;
    }
    state.cargo[c.resource] -= c.qty;
    const pay = Math.round(c.pay * (state.upgrades.has('radio1') ? 1.2 : 1));
    state.credits += pay;
    state.contractsDone.add(id);
    state.standing[c.faction] = Math.min(6, (state.standing[c.faction] || 0) + 1);
    log(`CONTRACT — ${c.name} delivered: +${pay} credits, ${FACTIONS.find((f) => f.id === c.faction).name} standing up.`);
    checkFeats();
    return true;
  }

  function endGame(reason) {
    state.screen = 'over';
    state.overReason = reason;
    const best = Math.max(state.best, score());
    state.best = best;
    try {
      window.localStorage.setItem(BEST_KEY, String(best));
    } catch { /* storage can be off */ }
    log(`Season over — final score ${score()}. ${reason}`);
  }

  function startGame(shipId) {
    const ship = SHIPS.find((s) => s.id === shipId) || SHIPS[0];
    Object.assign(state, freshState(), {
      screen: 'play',
      shipId: ship.id,
      ship,
      cargoCap: ship.cargo,
      maxFuel: ship.fuel,
      fuel: ship.fuel,
    });
    try {
      state.best = parseInt(window.localStorage.getItem(BEST_KEY) || '0', 10) || 0;
    } catch { state.best = 0; }
    log(`Season begins. Chart the Veil Reach before the Long Dark (sol ${SEASON_SOLS}).`);
    log(`Ship: ${ship.name} — ${ship.blurb}`);
    checkFeats();
  }

  function reset() {
    Object.assign(state, freshState());
  }

  return {
    state,
    currentSystem,
    systemLayout,
    siteKey,
    planRoute,
    flyTo,
    scanSite,
    surveySite,
    deepSurvey,
    buyFuel,
    buyUpgrade,
    sellCargo,
    deliverableContracts,
    deliverContract,
    deliverableContractsFor(systemId) {
      return CONTRACTS.filter((c) => c.system === systemId && !state.contractsDone.has(c.id) && !state.contractsFailed.has(c.id));
    },
    startGame,
    endGame,
    reset,
    score,
    cargoCount,
    checkFeats,
    log,
    say,
    update(dt) {
      if (state.travelling) {
        state.travelling.t += dt;
        const k = Math.min(1, state.travelling.t / state.travelling.dur);
        state.pos.x = state.travelling.from.x + (state.travelling.to.x - state.travelling.from.x) * k;
        state.pos.y = state.travelling.from.y + (state.travelling.to.y - state.travelling.from.y) * k;
        if (k >= 1) state.travelling = null;
      }
      // Contracts past their deadline fail silently into the ledger.
      for (const c of CONTRACTS) {
        if (!state.contractsDone.has(c.id) && !state.contractsFailed.has(c.id) && state.sol > c.bySol) {
          state.contractsFailed.add(c.id);
          log(`CONTRACT LOST — ${c.name} expired on sol ${c.bySol}.`);
        }
      }
    },
  };
}
