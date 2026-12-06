// Staged screenshot scenes (?shot=name&seed=N): deterministic, rich frames for the
// dossier's contact sheet. Each scene paints twice, then sets window.__shotReady.
import { SYSTEMS } from './data.js';

export function stageShot(name, world) {
  const s = world.state;
  if (name === 'start') {
    s.screen = 'title';
    s.shipId = 'kestrel';
    return { screen: 'title' };
  }
  if (name === 'play') {
    // Mid-season galaxy view: half the Reach visited, a route plotted, log full.
    // Cover fiction is fully reconciled: the ledger lists the 3 legs actually
    // flown (Solace→Ember→Tidepool→Veil), the log's slingshot line banks the same
    // 8 fuel the TOTAL shows, and the plotted leg Veil→Tidepool slingshots via
    // Marrow — the signature mechanic IS the cover's example leg. The ship is
    // caught mid-flight (travelling) so plume + drift trail + velocity vector show.
    world.startGame('kestrel');
    s.visited.add('ember');
    s.visited.add('tidepool');
    s.visited.add('marrow');
    s.visited.add('veil');
    s.visited.add('harvest');
    s.systemId = 'veil';
    s.pos = { x: 772, y: 264 };
    s.travelling = { from: { x: 880, y: 330 }, to: { x: 520, y: 110 }, t: 0.27, dur: 0.9 };
    s.fuel = 96;
    s.credits = 740;
    s.sol = 34;
    s.cargo = { ice: 6, iron: 4, helium: 3, crystal: 2 };
    s.fuelBanked = 8;
    s.route = world.planRoute('tidepool');
    s.targetId = 'tidepool';
    s.routeLedger = [
      { text: 'Tidepool → Veil — 9 ly, 46 fuel, 9 sols', fuel: 46, sols: 9 },
      { text: 'Ember → Tidepool — 4 ly, 24 fuel, 4 sols', fuel: 24, sols: 4 },
      { text: 'Solace → Ember — 5 ly, 30 fuel, 5 sols', fuel: 30, sols: 5 },
    ];
    const veil = SYSTEMS.find((x) => x.id === 'veil');
    s.scanned.add('veil:Lumen');
    s.discovered.add('veil:Lumen');
    s.discovered.add('solace:Haven');
    s.discovered.add('ember:Furnace');
    s.discovered.add('tidepool:Azure');
    s.discovered.add('marrow:Marrow Prime');
    s.discovered.add('harvest:Sheaf');
    s.contractsDone.add('c01');
    s.contractsDone.add('c03');
    s.feats.add('f01');
    s.feats.add('f02');
    s.feats.add('f03');
    s.feats.add('f04');
    s.feats.add('f05');
    s.log.length = 0;
    world.log('DISCOVERY — Lumen: Crystal forests that sing when the wind moves through them.');
    world.log('SLINGSHOT — flew past Marrow on the way to Veil and banked 8 fuel.');
    world.log('CONTRACT — Ice for Haven delivered: +180 credits, Veil Charter standing up.');
    world.log('SCAN — Eventide: Dark Matter, Platinum + more (upgrade scanner).');
    world.log('EVENT — Drifting Cache: A sealed cache drifts by, stencilled with a Charter mark.');
    world.log('Arrived Veil (A0V white star). The nebula heart of the Reach.');
    s.view = 'galaxy';
    return { screen: 'play' };
  }
  if (name === 'survey') {
    // System view: Furnace surveyed (discovery logged, cargo filled) and its deep
    // survey still open — the DEEP SURVEY [D] button is the visible action, so the
    // v4 mechanic shows in the frame instead of only in the log.
    world.startGame('moth');
    s.systemId = 'ember';
    s.visited.add('ember');
    s.fuel = 96;
    s.credits = 410;
    s.sol = 18;
    s.cargo = { ice: 3, iron: 2, titanium: 2, platinum: 2 };
    const ember = SYSTEMS.find((x) => x.id === 'ember');
    s.pos = { x: ember.x, y: ember.y };
    const furnace = ember.planets[0];
    s.selectedSite = { ...furnace, kind: 'planet', systemId: 'ember' };
    s.scanned.add('ember:Furnace');
    s.surveyed.add('ember:Furnace');
    s.discovered.add('ember:Furnace');
    s.discovered.add('solace:Haven');
    s.log.length = 0;
    world.log('Arrived Ember (M1V red dwarf). A dim red star with a furnace world.');
    world.log('DISCOVERY — Haven: Terraced farms under a green sky — the Charter\'s breadbasket.');
    world.log('SCAN — Furnace: Titanium, Platinum.');
    world.log('DISCOVERY — Furnace: Rivers of molten metal. Mining drones skim the flow and come back glowing.');
    world.log('Survey paid 25 credits. Cargo +4 units.');
    s.view = 'system';
    return { screen: 'play' };
  }
  if (name === 'station') {
    // System view with the station selected: shop + contracts + sell visible.
    // A veteran hull: all 18 v1–v3 refits installed, so the shop teaser shows the
    // cheapest v4 refit (Deep Probe, 400 cr) instead of Aux Tank I again.
    world.startGame('dart');
    s.systemId = 'solace';
    s.fuel = 60;
    s.credits = 620;
    s.sol = 22;
    s.cargo = { ice: 6, iron: 8, silica: 4 };
    for (const id of ['tank1', 'tank2', 'tank3', 'scoop1', 'scoop2', 'scan1', 'scan2', 'scan3', 'hold1', 'hold2', 'engine1', 'engine2', 'shield1', 'drill1', 'drill2', 'lab1', 'nav1', 'radio1']) s.upgrades.add(id);
    const solace = SYSTEMS.find((x) => x.id === 'solace');
    s.pos = { x: solace.x, y: solace.y };
    s.selectedSite = { ...solace.pois[0], kind: 'station', systemId: 'solace' };
    s.scanned.add('solace:Charter Spire');
    s.discovered.add('solace:Haven');
    s.discovered.add('solace:Brine');
    s.log.length = 0;
    world.log('DISCOVERY — Brine: A sea that never freezes; fishing skiffs harvest icebergs.');
    // v4.3: the log line below says c01 was delivered, so the flag must agree —
    // otherwise the frame contradicts itself (CONTRACTS 0/32 + an active DELIVER
    // button for a contract the log claims is done). Done contracts are filtered
    // out of the station panel (world.deliverableContractsFor), so c01 simply
    // stops listing and only the Iron contract keeps its DELIVER button.
    s.contractsDone.add('c01');
    world.log('CONTRACT — Ice for Haven delivered: +180 credits, Veil Charter standing up.');
    world.log('SCAN — Charter Spire: Fuel.');
    s.view = 'system';
    return { screen: 'play' };
  }
  if (name === 'end') {
    world.startGame('kestrel');
    s.sol = 120;
    s.credits = 1840;
    s.fuelBanked = 96;
    s.discovered.add('solace:Haven');
    s.discovered.add('ember:Furnace');
    s.discovered.add('veil:Lumen');
    s.discovered.add('far dark:Terminus');
    s.contractsDone.add('c01');
    s.contractsDone.add('c03');
    s.contractsDone.add('c23');
    s.feats.add('f01');
    s.feats.add('f21');
    s.visited.add('far dark');
    s.visited.add('gallow');
    world.endGame('The Long Dark arrived on sol 120.');
    return { screen: 'over' };
  }
  return { screen: 'title' };
}
