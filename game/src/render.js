// Starfall Chart — all drawing: galaxy map, system view, HUD, log, title, game over.
// Canvas 1280x720. Every frame paints the four criterion-1 elements on the cover:
// a ship on a map, planets/sites worth reaching, a resource figure, and the log.
import { H, RESOURCE_BY_ID, SEASON_SOLS, SHIPS, UPGRADES, W } from './config.js';
import { CONTRACTS, DISCOVERY_COUNT, FEATS, SYSTEMS } from './data.js';
import { systemLayout } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

let regions = []; // clickable regions of the last painted frame: {x,y,w,h,action,data}
export function getRegions() {
  return regions;
}
function region(x, y, w, h, action, data) {
  regions.push({ x, y, w, h, action, data });
  return { x, y, w, h };
}

const FONT = '14px "DejaVu Sans", sans-serif';
const FONT_BIG = 'bold 20px "DejaVu Sans", sans-serif';
const FONT_TITLE = 'bold 44px "DejaVu Sans", sans-serif';

// Galaxy map transform: data coords (100..1250, 40..660) -> screen (20..860, 60..660).
function mapX(x) {
  return 20 + ((x - 100) / 1150) * 840;
}
function mapY(y) {
  return 60 + ((y - 40) / 620) * 600;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const stars = [];
  for (let i = 0; i < 160; i++) {
    stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + 0.3, a: 0.25 + Math.random() * 0.6 });
  }

  function bg() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#060a18');
    g.addColorStop(1, '#0d1230');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (const s of stars) {
      ctx.globalAlpha = s.a;
      ctx.fillStyle = '#cfe0ff';
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }
    ctx.globalAlpha = 1;
  }

  function button(x, y, w, h, label, enabled = true, accent = false) {
    ctx.fillStyle = enabled ? (accent ? '#1d4ed8' : '#1e293b') : '#111827';
    ctx.strokeStyle = enabled ? (accent ? '#60a5fa' : '#475569') : '#1f2937';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = enabled ? '#f1f5f9' : '#4b5563';
    ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    // NOTE: button() draws only; the caller adds the real region() right after it.
    return { x, y, w, h };
  }

  function topBar(state, world) {
    ctx.fillStyle = '#0b1026';
    ctx.fillRect(0, 0, W, 44);
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(0, 44.5);
    ctx.lineTo(W, 44.5);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 15px "DejaVu Sans", sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('STARFALL CHART', 12, 23);
    // Fuel gauge
    const fx = 190;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(fx, 14, 150, 16);
    ctx.fillStyle = state.fuel < 25 ? '#ef4444' : '#f59e0b';
    ctx.fillRect(fx, 14, 150 * Math.max(0, state.fuel / state.maxFuel), 16);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = FONT;
    ctx.fillText(`FUEL ${Math.floor(state.fuel)}/${state.maxFuel}`, fx + 158, 23);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(`◈ ${state.credits} cr`, 480, 23);
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(`SOL ${state.sol}/${SEASON_SOLS}`, 580, 23);
    ctx.fillStyle = '#a5ff7d';
    ctx.fillText(`CARGO ${world.cargoCount()}/${state.cargoCap}`, 680, 23);
    ctx.fillStyle = '#7dfcd6';
    ctx.fillText(`FINDS ${state.discovered.size}/${DISCOVERY_COUNT}`, 800, 23);
    ctx.fillStyle = '#e9d5ff';
    ctx.fillText(`CONTRACTS ${state.contractsDone.size}/${CONTRACTS.length}`, 920, 23);
    ctx.fillStyle = '#fde68a';
    ctx.fillText(`FEATS ${state.feats.size}/${FEATS.length}`, 1080, 23);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px "DejaVu Sans", sans-serif';
    ctx.fillText(`SCORE ${world.score()}`, 1180, 23);
  }

  function logPanel(state, x, y, w, h) {
    ctx.fillStyle = '#0b1026';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#1e293b';
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('— SHIP\'S LOG — what was found', x + 10, y + 8);
    ctx.font = '12px "DejaVu Sans", sans-serif';
    let ly = y + 30;
    const maxLines = Math.max(1, Math.floor((h - 34) / 30));
    for (const line of state.log.slice(0, maxLines)) {
      ctx.fillStyle = line.startsWith('DISCOVERY') || line.startsWith('FEAT') ? '#7dfcd6' : line.startsWith('SLINGSHOT') ? '#fbbf24' : line.startsWith('EVENT') ? '#fca5a5' : '#cbd5e1';
      wrapText(line, x + 10, ly, w - 20, 15);
      ly += 30;
    }
  }

  function wrapText(text, x, y, maxW, lh) {
    const words = text.split(' ');
    let line = '';
    let yy = y;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, yy);
        line = word;
        yy += lh;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, yy);
  }

  function hintBar(state) {
    ctx.fillStyle = '#0b1026';
    ctx.fillRect(0, H - 36, W, 36);
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(0, H - 36.5);
    ctx.lineTo(W, H - 36.5);
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const hint = state.view === 'galaxy'
      ? 'Click a star to plot a route · F fly · S scan (in system) · E survey · V sell cargo · Esc back · 12 systems · 48 planets · 84 sites · 60 discoveries'
      : 'Click a planet or site · S scan · E survey · click the station for shop & contracts · Esc back to the galaxy map';
    ctx.fillText(hint, 12, H - 18);
    if (state.message) {
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'right';
      ctx.fillText(state.message.slice(0, 90), W - 12, H - 18);
      ctx.textAlign = 'left';
    }
  }

  function drawShip(x, y, angle, flame) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (flame) {
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.moveTo(-8, 4);
      ctx.lineTo(-16 - Math.random() * 6, 0);
      ctx.lineTo(-8, -4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-8, -7);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(4, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGalaxy(state, world) {
    // Slingshot rings around every star (the signature mechanic, always visible).
    for (const s of SYSTEMS) {
      ctx.strokeStyle = 'rgba(251,191,36,0.25)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(mapX(s.x), mapY(s.y), 30, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    // Route preview.
    if (state.route) {
      const from = SYSTEMS.find((s) => s.id === state.systemId);
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mapX(from.x), mapY(from.y));
      ctx.lineTo(mapX(state.route.to.x), mapY(state.route.to.y));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
      for (const s of state.route.slingshots) {
        ctx.strokeStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(mapX(s.x), mapY(s.y), 36, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // Stars.
    for (const s of SYSTEMS) {
      const x = mapX(s.x);
      const y = mapY(s.y);
      const glow = ctx.createRadialGradient(x, y, 2, x, y, 26);
      glow.addColorStop(0, s.color);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.name, x, y + 22);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px "DejaVu Sans", sans-serif';
      ctx.fillText(state.visited.has(s.id) ? '✓ charted' : 'uncharted', x, y + 34);
      if (s.id === state.systemId) {
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 1;
      }
      region(x - 18, y - 18, 36, 36, 'system', s.id);
    }
    // Ship.
    const angle = state.travelling
      ? Math.atan2(state.travelling.to.y - state.travelling.from.y, state.travelling.to.x - state.travelling.from.x)
      : -0.4;
    drawShip(mapX(state.pos.x), mapY(state.pos.y), angle, !!state.travelling);
    // Current system label.
    const cur = SYSTEMS.find((s) => s.id === state.systemId);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = FONT_BIG;
    ctx.textAlign = 'left';
    ctx.fillText(`${cur.name} system — ${cur.star} (${cur.starClass})`, 20, 66);
    ctx.fillStyle = '#94a3b8';
    ctx.font = FONT;
    ctx.fillText(cur.hook, 20, 88);
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(`Hazard: ${cur.hazard}`, 20, 108);
    button(20, 120, 150, 30, 'ENTER SYSTEM ↓', true, true);
    region(20, 120, 150, 30, 'enter-system', null);
  }

  function drawSystem(state, world) {
    const sys = SYSTEMS.find((s) => s.id === state.systemId);
    const layout = systemLayout(sys, SYSTEMS.indexOf(sys));
    // Star + slingshot ring.
    const glow = ctx.createRadialGradient(layout.cx, layout.cy, 4, layout.cx, layout.cy, 90);
    glow.addColorStop(0, sys.color);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(layout.cx, layout.cy, 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = sys.color;
    ctx.beginPath();
    ctx.arc(layout.cx, layout.cy, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251,191,36,0.6)';
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.arc(layout.cx, layout.cy, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(sys.star, layout.cx, layout.cy + 42);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '11px "DejaVu Sans", sans-serif';
    ctx.fillText('SLINGSHOT RING — fly through to bank fuel', layout.cx, layout.cy + 58);
    // Orbits + planets.
    for (const p of layout.planets) {
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.arc(layout.cx, layout.cy, p.orbit, 0, Math.PI * 2);
      ctx.stroke();
      const key = `${sys.id}:${p.name}`;
      const done = state.discovered.has(key);
      const scanned = state.scanned.has(key);
      ctx.fillStyle = planetColor(p.type);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = done ? '#7dfcd6' : scanned ? '#38bdf8' : '#475569';
      ctx.lineWidth = done || scanned ? 2 : 1;
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.name, p.x, p.y - p.radius - 6);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px "DejaVu Sans", sans-serif';
      ctx.fillText(done ? '✓ charted' : scanned ? 'scanned' : p.type, p.x, p.y + p.radius + 12);
      region(p.x - p.radius - 6, p.y - p.radius - 6, (p.radius + 6) * 2, (p.radius + 6) * 2, 'site', p);
    }
    // POIs.
    for (const p of layout.pois) {
      const key = `${sys.id}:${p.name}`;
      const done = state.discovered.has(key);
      const icon = p.kind === 'station' ? '▣' : p.kind === 'derelict' ? '✚' : p.kind === 'anomaly' ? '◆' : '●';
      ctx.fillStyle = p.kind === 'station' ? '#fbbf24' : p.kind === 'anomaly' ? '#c4b5fd' : p.kind === 'derelict' ? '#fca5a5' : '#9fd8ff';
      ctx.font = 'bold 16px "DejaVu Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(icon, p.x, p.y + 5);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 11px "DejaVu Sans", sans-serif';
      ctx.fillText(p.name, p.x, p.y - 14);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px "DejaVu Sans", sans-serif';
      ctx.fillText(done ? '✓ charted' : p.kind, p.x, p.y + 18);
      region(p.x - 20, p.y - 20, 40, 40, 'site', p);
    }
    // Ship near the star.
    drawShip(layout.cx + 70, layout.cy - 40, -0.5, false);
    button(20, 120, 170, 30, '← BACK TO GALAXY', true, false);
    region(20, 120, 170, 30, 'back-galaxy', null);
  }

  function planetColor(type) {
    if (type.includes('lava') || type.includes('volcanic') || type.includes('furnace')) return '#ef4444';
    if (type.includes('ocean') || type.includes('sea') || type.includes('water')) return '#0ea5e9';
    if (type.includes('ice') || type.includes('frozen') || type.includes('snow') || type.includes('glacier') || type.includes('slush')) return '#bae6fd';
    if (type.includes('gas') || type.includes('storm')) return '#7dd3fc';
    if (type.includes('crystal') || type.includes('prism')) return '#7dfcd6';
    if (type.includes('desert') || type.includes('dry') || type.includes('dust') || type.includes('ash')) return '#d97706';
    if (type.includes('garden') || type.includes('farm') || type.includes('agri') || type.includes('green')) return '#4ade80';
    if (type.includes('metal') || type.includes('iron') || type.includes('mine')) return '#94a3b8';
    if (type.includes('dark') || type.includes('edge') || type.includes('shattered')) return '#6d28d9';
    if (type.includes('shrine') || type.includes('quiet') || type.includes('cave')) return '#c4b5fd';
    return '#a16207';
  }

  // --- Right panel: route preview / selected site / station shop & contracts ---
  function rightPanel(state, world) {
    const x = 880;
    const w = 400;
    ctx.fillStyle = '#0b1026';
    ctx.fillRect(x, 44, w, 640);
    ctx.strokeStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 44);
    ctx.lineTo(x + 0.5, 684);
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    if (state.view === 'galaxy') {
      ctx.fillStyle = '#fbbf24';
      ctx.font = FONT_BIG;
      ctx.fillText('ROUTE PLANNER', x + 14, 58);
      if (state.route) {
        const r = state.route;
        ctx.font = FONT;
        ctx.fillStyle = '#f1f5f9';
        const lines = [
          `Destination: ${r.to.name} — ${r.to.star} (${r.to.starClass})`,
          `Distance: ${r.ly} ly · Time: ${r.sols} sols`,
          `Fuel burn: ${r.fuel} · Slingshot refund: ${r.refund > 0 ? `−${r.refund} fuel` : 'none'}`,
          `NET FUEL: ${r.net}  (have ${Math.floor(state.fuel)})`,
          r.slingshots.length ? `Slingshot via: ${r.slingshots.map((s) => s.name).join(', ')}` : 'No slingshot on this leg — burn or pick another route.',
          r.to.hook,
          `Hazard: ${r.to.hazard}`,
        ];
        let y = 92;
        for (const line of lines) {
          ctx.fillStyle = line.startsWith('NET') ? '#fbbf24' : line.startsWith('Slingshot') ? '#7dfcd6' : '#e2e8f0';
          wrapText(line, x + 14, y, w - 28, 16);
          y += line.length > 48 ? 34 : 18;
        }
        button(x + 14, 300, 180, 36, 'FLY  [F]', state.fuel >= r.net, true);
        region(x + 14, 300, 180, 36, 'fly', null);
        button(x + 206, 300, 160, 36, 'CANCEL', true, false);
        region(x + 206, 300, 160, 36, 'cancel-route', null);
        // Route ledger (reconciled totals).
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
        ctx.fillText('— ROUTE LEDGER —', x + 14, 356);
        ctx.font = '12px "DejaVu Sans", sans-serif';
        let ly2 = 380;
        const legs = state.routeLedger.slice(0, 3);
        if (!legs.length) {
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('No legs flown yet.', x + 14, ly2);
        }
        for (const leg of legs) {
          ctx.fillStyle = '#cbd5e1';
          ctx.fillText(`• ${leg.text}`, x + 14, ly2);
          ly2 += 18;
        }
        const totFuel = state.routeLedger.reduce((n, l) => n + l.fuel, 0);
        const totSols = state.routeLedger.reduce((n, l) => n + l.sols, 0);
        ctx.fillStyle = '#f1f5f9';
        ctx.fillText(`TOTAL: ${state.routeLedger.length} legs · ${totFuel} fuel · ${totSols} sols · ${state.fuelBanked} banked in slingshots`, x + 14, ly2 + (legs.length ? 8 : 26));
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.font = FONT;
        wrapText('Click a star on the map to plot a route. Fuel and time make every route a decision: a long leg costs sols you will never get back, and a slingshot past another star banks fuel for free.', x + 14, 92, w - 28, 18);
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
        ctx.fillText('— THE VEIL REACH —', x + 14, 220);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px "DejaVu Sans", sans-serif';
        const lines = [
          `12 systems · 48 planets · 84 sites`,
          `60 discoveries · 24 contracts · 30 feats`,
          `18 refits · 12 resources · 4 factions`,
          `Visited: ${state.visited.size}/12 systems`,
          `Season ends sol ${SEASON_SOLS} — the Long Dark.`,
        ];
        let y = 246;
        for (const line of lines) {
          ctx.fillText(line, x + 14, y);
          y += 20;
        }
      }
      logPanel(state, x + 10, 470, w - 20, 204);
      return;
    }

    // System view panel.
    const site = state.selectedSite;
    ctx.fillStyle = '#fbbf24';
    ctx.font = FONT_BIG;
    ctx.fillText(site ? site.name.toUpperCase() : 'SELECT A SITE', x + 14, 58);
    if (site) {
      const key = `${site.systemId}:${site.name}`;
      const scanned = state.scanned.has(key);
      const done = state.discovered.has(key);
      ctx.font = FONT;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`${site.kind === 'planet' ? site.type : site.kind} · ${site.systemId}`, x + 14, 88);
      ctx.fillStyle = '#e2e8f0';
      wrapText(site.find, x + 14, 110, w - 28, 16);
      ctx.fillStyle = '#f1f5f9';
      ctx.fillText(`Resources: ${scanned || done ? site.res.map((r) => RESOURCE_BY_ID[r].name).join(', ') : '??? — scan first [S]'}`, x + 14, 190);
      ctx.fillText(done ? '✓ Charted — discovery logged.' : scanned ? 'Scanned — ready to survey.' : 'Unscanned.', x + 14, 212);
      button(x + 14, 236, 120, 34, 'SCAN  [S]', !scanned, false);
      region(x + 14, 236, 120, 34, 'scan', null);
      button(x + 146, 236, 140, 34, 'SURVEY  [E]', scanned && !done, true);
      region(x + 146, 236, 140, 34, 'survey', null);
      if (site.kind === 'station') {
        drawStation(state, world, x, 286, w);
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px "DejaVu Sans", sans-serif';
        ctx.fillText('Stations sell fuel and refits, and take', x + 14, 292);
        ctx.fillText('contract deliveries. Find one in each system.', x + 14, 310);
      }
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = FONT;
      wrapText('Click a planet, moon, derelict, station or anomaly. Scan it to reveal its resources, then survey it to log the discovery and fill your hold.', x + 14, 92, w - 28, 18);
      const sys = SYSTEMS.find((s) => s.id === state.systemId);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
      ctx.fillText(`— ${sys.name.toUpperCase()} —`, x + 14, 200);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '12px "DejaVu Sans", sans-serif';
      ctx.fillText(`Star: ${sys.star} (${sys.starClass})`, x + 14, 226);
      ctx.fillText(`Planets: ${sys.planets.length} · Sites: ${sys.pois.length}`, x + 14, 246);
      ctx.fillText(`Hazard: ${sys.hazard}`, x + 14, 266);
    }
    // A station panel needs the room: shrink the log when one is open.
    const stationOpen = site && site.kind === 'station';
    logPanel(state, x + 10, stationOpen ? 556 : 470, w - 20, stationOpen ? 118 : 204);
  }

  function drawStation(state, world, x, y, w) {
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 13px "DejaVu Sans", sans-serif';
    ctx.fillText('— STATION —', x + 14, y);
    button(x + 14, y + 20, 150, 30, `BUY FUEL +20 (${40} cr)`, state.credits >= 40 && state.fuel < state.maxFuel, false);
    region(x + 14, y + 20, 150, 30, 'buy-fuel', null);
    button(x + 176, y + 20, 150, 30, 'SELL CARGO  [V]', world.cargoCount() > 0, true);
    region(x + 176, y + 20, 150, 30, 'sell', null);
    // Contracts for this system.
    const cons = world.deliverableContractsFor(state.systemId).slice(0, 3);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
    ctx.fillText('Contracts here:', x + 14, y + 66);
    let yy = y + 84;
    if (!cons.length) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px "DejaVu Sans", sans-serif';
      ctx.fillText('None open in this system.', x + 14, yy);
      yy += 18;
    }
    for (const c of cons) {
      const have = state.cargo[c.resource] || 0;
      const ok = have >= c.qty;
      ctx.fillStyle = ok ? '#7dfcd6' : '#cbd5e1';
      ctx.font = '12px "DejaVu Sans", sans-serif';
      ctx.fillText(`• ${c.name} — ${have}/${c.qty} ${RESOURCE_BY_ID[c.resource].name} · ${c.pay} cr · by sol ${c.bySol}`, x + 14, yy);
      if (ok) {
        button(x + 14, yy + 4, 130, 24, 'DELIVER', true, true);
        region(x + 14, yy + 4, 130, 24, 'deliver', c.id);
        yy += 30;
      }
      yy += 18;
    }
    // Cheapest unowned upgrade as the shop teaser.
    const next = UPGRADES.filter((u) => !state.upgrades.has(u.id)).sort((a, b) => a.cost - b.cost)[0];
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
    ctx.fillText(next ? `Next refit: ${next.name} — ${next.desc} · ${next.cost} cr` : 'All 18 refits installed.', x + 14, yy + 6);
    if (next) {
      button(x + 14, yy + 22, 150, 28, 'BUY REFIT', state.credits >= next.cost, true);
      region(x + 14, yy + 22, 150, 28, 'buy-upgrade', next.id);
    }
  }

  function drawTitle(state, world) {
    bg();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = FONT_TITLE;
    ctx.fillText('STARFALL CHART', W / 2, 120);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 18px "DejaVu Sans", sans-serif';
    ctx.fillText('12 systems · 48 planets · 84 sites · 60 discoveries · 24 contracts · 30 feats', W / 2, 158);
    ctx.fillStyle = '#7dfcd6';
    ctx.font = '16px "DejaVu Sans", sans-serif';
    ctx.fillText('SLINGSHOT OR BURN — fly a gravity ring to bank fuel, or burn your tanks to get there', W / 2, 186);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = FONT;
    ctx.fillText('Chart the Veil Reach before the Long Dark arrives on sol 120. Scan worlds, log discoveries,', W / 2, 220);
    ctx.fillText('deliver contracts, refit your ship — and mind the fuel gauge.', W / 2, 242);
    // Ship picker.
    ctx.fillStyle = '#fbbf24';
    ctx.font = FONT_BIG;
    ctx.fillText('CHOOSE YOUR SHIP', W / 2, 300);
    SHIPS.forEach((ship, i) => {
      const bx = 240 + i * 280;
      const by = 330;
      ctx.fillStyle = '#0b1026';
      ctx.fillRect(bx, by, 260, 150);
      ctx.strokeStyle = state.shipId === ship.id ? '#fbbf24' : '#334155';
      ctx.lineWidth = state.shipId === ship.id ? 2 : 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, 259, 149);
      ctx.lineWidth = 1;
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 16px "DejaVu Sans", sans-serif';
      ctx.fillText(ship.name, bx + 130, by + 28);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px "DejaVu Sans", sans-serif';
      ctx.fillText(`Fuel ${ship.fuel} · Cargo ${ship.cargo}`, bx + 130, by + 54);
      ctx.fillText(`Scan ${ship.scan} · Speed ${ship.speed}x`, bx + 130, by + 72);
      wrapTextCenter(ship.blurb, bx + 130, by + 96, 230, 16);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 12px "DejaVu Sans", sans-serif';
      ctx.fillText(`Press ${i + 1} or click`, bx + 130, by + 128);
      region(bx, by, 260, 150, 'ship', ship.id);
    });
    button(W / 2 - 130, 520, 260, 44, 'BEGIN THE CHART  [Enter]', true, true);
    region(W / 2 - 130, 520, 260, 44, 'start', null);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px "DejaVu Sans", sans-serif';
    ctx.fillText('Mouse + keyboard · Click stars and planets · S scan · E survey · F fly · V sell', W / 2, 600);
    if (state.best > 0) {
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 14px "DejaVu Sans", sans-serif';
      ctx.fillText(`Best score so far: ${state.best}`, W / 2, 630);
    }
    ctx.textAlign = 'left';
  }

  function wrapTextCenter(text, cx, y, maxW, lh) {
    const words = text.split(' ');
    let line = '';
    let yy = y;
    ctx.textAlign = 'center';
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, cx, yy);
        line = word;
        yy += lh;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, cx, yy);
    ctx.textAlign = 'left';
  }

  function drawOver(state, world) {
    bg();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = FONT_TITLE;
    ctx.fillText(state.overReason.includes('Long Dark') ? 'THE LONG DARK' : 'SEASON OVER', W / 2, 110);
    ctx.fillStyle = '#f1f5f9';
    ctx.font = '18px "DejaVu Sans", sans-serif';
    ctx.fillText(state.overReason, W / 2, 148);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 30px "DejaVu Sans", sans-serif';
    ctx.fillText(`FINAL SCORE: ${world.score()}`, W / 2, 200);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '16px "DejaVu Sans", sans-serif';
    const rows = [
      `Discoveries: ${state.discovered.size}/${DISCOVERY_COUNT}  (+${state.discovered.size * 10})`,
      `Contracts delivered: ${state.contractsDone.size}/${CONTRACTS.length}  (+${state.contractsDone.size * 25})`,
      `Systems visited: ${state.visited.size}/12 · Feats: ${state.feats.size}/${FEATS.length}`,
      `Fuel banked in slingshots: ${state.fuelBanked} · Credits: ${state.credits}`,
      `Best score: ${state.best}`,
    ];
    let y = 250;
    for (const row of rows) {
      ctx.fillText(row, W / 2, y);
      y += 30;
    }
    ctx.fillStyle = '#94a3b8';
    ctx.font = FONT;
    ctx.fillText('Press Enter to chart again — the Reach resets, the Long Dark does not wait.', W / 2, y + 20);
    ctx.textAlign = 'left';
  }

  function draw(state, world) {
    regions = [];
    if (state.screen === SCREEN_TITLE) {
      drawTitle(state, world);
      return;
    }
    if (state.screen === SCREEN_OVER) {
      drawOver(state, world);
      return;
    }
    bg();
    topBar(state, world);
    if (state.view === 'galaxy') drawGalaxy(state, world);
    else drawSystem(state, world);
    rightPanel(state, world);
    hintBar(state);
  }

  return { draw, getRegions };
}
