// Pahuna Prototype Linker: wires clickable navigation between all hi-fi and lo-fi screens.
// Safe to re-run: links are overwritten and old lo-fi hotspots are replaced.
const IDS = { web: '2311:2', hifi: '2682:4', lofi: '2677:2', header: '2680:21', footer: '2680:39', sidebar: '2680:117', chip: '2680:20' };
const stats = { links: 0, hotspots: 0, errors: [], unlinked: [] };
const edges = {};
const EASE = { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 };

async function setLink(node, dest, nav) {
  const action = { type: 'NODE', destinationId: dest.id, navigation: nav || 'NAVIGATE', transition: EASE, preserveScrollPosition: false };
  if (nav === 'SCROLL_TO') action.transition = { type: 'SCROLL_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.4 };
  try { await node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [action] }]); stats.links++; return true; }
  catch (e) { stats.errors.push(node.name + ' > ' + dest.name + ': ' + e.message); return false; }
}
const edge = (a, b) => { (edges[a] = edges[a] || new Set()).add(b); };
const textOf = n => n.findAllWithCriteria({ types: ['TEXT'] }).map(t => t.characters.trim());

// ---------- HI-FI ----------
const HEADER = { 'Explore': 'Explore Surkhet', 'Stays': 'Stays', 'Food': 'Food', 'Destinations': 'Destinations', 'Experiences': 'Experiences', 'Plan a trip': 'Trip Planner', 'Learn': 'Training', 'Sign in': 'Login', 'Plan my trip': 'Trip Planner' };
const FOOTER = { 'Stays': 'Stays', 'Food': 'Food', 'Destinations': 'Destinations', 'Experiences': 'Experiences', 'Trip planner': 'Trip Planner', 'AI trip planner': 'AI Trip Planner', 'Routes & cost': 'Routes & Cost', 'Itineraries': 'Itineraries', 'About': 'About', 'Partner with us': 'Partner', 'Consulting': 'Consulting', 'Training': 'Training', 'FAQ': 'FAQ', 'Contact': 'Contact', 'Privacy': 'Privacy', 'Terms': 'Terms' };
const SIDEBAR = { 'Overview': 'Dashboard', 'My trips': 'Itineraries', 'Bookings': 'Package Detail', 'Saved': 'Stays', 'Messages': 'Contact', 'Settings': 'Register' };
const BUTTONS = {
  'Home': { 'Explore Karnali': 'Explore Surkhet', 'Explore stays': 'Stays', 'View all 48 stays': 'Stays', 'Open trip planner': 'Trip Planner', 'Try the AI planner': 'AI Trip Planner', 'Read the blog': 'Blog' },
  'Explore Surkhet': { 'Plan my trip': 'Trip Planner', 'See destinations': 'Destinations', 'Browse stays': 'Stays', 'Find food': 'Food', 'Explore places': 'Destinations', 'Check routes': 'Routes & Cost', 'All destinations': 'Destinations' },
  'Stays': { 'Map view': 'Stays Map', 'Load 12 more stays': 'Stays Map' },
  'Stays Map': { 'List view': 'Stays' },
  'Stay Details': { 'Save': 'Login', 'Share': 'Contact', 'Select': 'Contact', 'Send inquiry': 'Contact' },
  'Food': { 'Find homestays': 'Stays', 'How it works': 'FAQ' },
  'Destination Guide': { 'Add to my trip': 'Trip Planner' },
  'Itineraries': { 'Use this itinerary': 'Itinerary Detail', 'Open trip planner': 'Trip Planner', 'Try AI planner': 'AI Trip Planner' },
  'Itinerary Detail': { 'Use this itinerary': 'Trip Planner', 'Customise in planner': 'Trip Planner', 'Build a route to unlock more': 'Routes & Cost' },
  'Trip Planner': { 'Back': 'Itineraries', 'Continue to interests': 'AI Trip Planner' },
  'AI Trip Planner': { 'Draft my plan': 'Itinerary Detail', 'Save to my trips': 'Dashboard', 'Edit in planner': 'Trip Planner', 'Regenerate': 'Itinerary Detail' },
  'Routes & Cost': { 'Compare routes': 'Packages' },
  'Packages': { 'Open cost estimator': 'Routes & Cost' },
  'Package Detail': { 'Inquire now': 'Contact', 'Cost estimator': 'Routes & Cost' },
  'Consulting': { 'Book a free call': 'Contact', '*': 'Consulting Service' },
  'Consulting Service': { '*': 'Contact' },
  'Course Detail': { '*': 'Register' },
  'Blog': { 'Read the guide': 'Blog Post' },
  'About': { 'Become a partner': 'Partner', 'Contact us': 'Contact' },
  'Partner': { 'Start application': 'List Your Hotel', 'Submit application': 'Register' },
  'Contact': { 'Send message': 'FAQ' },
  'FAQ': { 'Contact us': 'Contact' },
  'Login': { 'Sign in': 'Dashboard', 'Continue with Google': 'Dashboard' },
  'Register': { 'Create account': 'Dashboard' },
  'Dashboard': { 'Plan a new trip': 'Trip Planner', 'Open itinerary': 'Itinerary Detail', 'See all 14': 'Stays' },
  'List Your Hotel': { 'Submit your details': '#Form', 'How it works': '#How it works', 'Submit listing': 'Register' },
  'Roadmap': { 'Become a partner': 'Partner', 'Get in touch': 'Contact' },
  'Admin Login': { 'Open admin dashboard': 'Dashboard', 'User login': 'Login', 'Back to site': 'Home' },
  '404': { 'Back to home': 'Home', 'Explore stays': 'Stays', 'Destinations': 'Destinations', 'Trip planner': 'Trip Planner', 'Help centre': 'FAQ' }
};
const CARDS = { 'Home': { Stay: 'Stay Details', Story: 'Blog Post', Tile: 'Experiences' }, 'Explore Surkhet': { Stay: 'Destination Guide' }, 'Stays': { Stay: 'Stay Details' }, 'Food': { Stay: 'Food Details' }, 'Food Details': { Stay: 'Stays Map' }, 'Destinations': { Stay: 'Destination Guide' }, 'Experiences': { Story: 'Package Detail' }, 'Consulting': { Stay: 'Consulting Service' }, 'Training': { Stay: 'Course Detail' }, 'Blog': { Story: 'Blog Post' }, 'Blog Post': { Story: 'Blog' } };
// text-only links: the nearest card-sized box around the text becomes clickable
const TEXTS = {
  'Stays Map': [[/\/ night/, 'Stay Details']], 'Destination Guide': [[/\/ night/, 'Stay Details']], 'Dashboard': [[/Rs .*\/ night/, 'Stay Details']],
  'Packages': [[/\/ day/, 'Package Detail']],
  'Login': [[/Forgot password/, 'Contact', 1], [/Partner sign in/, 'Register', 1]], 'Register': [[/Already registered/, 'Login', 1]],
  'Home': [[/^Find your retreat$/, 'Stays'], [/^Find an adventure$/, 'Experiences'], [/^Explore new places$/, 'Destinations']]
};

async function linkHifi(web) {
  const sec = await figma.getNodeByIdAsync(IDS.hifi); const F = {};
  for (const f of sec.children) if (f.type === 'FRAME') F[f.name.replace('Hi-fi / ', '')] = f;
  const nested = async (id, map) => {
    const root = await figma.getNodeByIdAsync(id);
    for (const t of root.findAllWithCriteria({ types: ['TEXT'] })) {
      const label = t.characters.trim(); let dest = map[label]; if (!dest) continue;
      let n = t, p = t.parent;
      while (p && p.id !== root.id && textOf(p).length === 1) { n = p; p = p.parent; }
      if (n.id.startsWith('I') && n.type !== 'INSTANCE') { let q = n; while (q && q.type !== 'INSTANCE') q = q.parent; if (q && q.id !== root.id) n = q; }
      await setLink(n, F[dest]);
    }
    const logo = root.findOne(n => /^(Logo|Brand)$/.test(n.name)) || (() => { const t = root.findOne(n => n.type === 'TEXT' && n.characters.trim() === 'Pahuna'); return t && t.parent !== root ? t.parent : t; })();
    if (logo) await setLink(logo, F['Home']);
  };
  await nested(IDS.header, HEADER); await nested(IDS.footer, FOOTER); await nested(IDS.sidebar, SIDEBAR);
  // chips toggle between their variants
  const set = await figma.getNodeByIdAsync(IDS.chip);
  if (set && set.type === 'COMPONENT_SET' && set.children.length === 2) { await setLink(set.children[0], set.children[1], 'CHANGE_TO'); await setLink(set.children[1], set.children[0], 'CHANGE_TO'); }

  for (const [name, f] of Object.entries(F)) {
    const go = async (node, dest) => {
      if (dest[0] === '#') { const d = f.children.find(c => c.name === dest.slice(1)); if (d) await setLink(node, d, 'SCROLL_TO'); else stats.errors.push(name + ': no section ' + dest); return; }
      if (!F[dest]) { stats.errors.push('missing screen ' + dest); return; }
      if (dest === name) return; if (await setLink(node, F[dest])) edge('H:' + name, 'H:' + dest);
    };
    const B = BUTTONS[name] || {}, C = CARDS[name] || {};
    const walk = async n => {
      if (n.visible === false) return;
      if (n.type === 'INSTANCE') {
        if (n.name === 'Site header') { Object.values(HEADER).forEach(d => edge('H:' + name, 'H:' + d)); edge('H:' + name, 'H:Home'); return; }
        if (n.name === 'Site footer') { Object.values(FOOTER).forEach(d => edge('H:' + name, 'H:' + d)); return; }
        if (n.name === 'Dashboard sidebar') { Object.values(SIDEBAR).forEach(d => edge('H:' + name, 'H:' + d)); return; }
        if (n.name === 'Button') { const l = textOf(n)[0] || ''; const d = B[l] || B['*']; if (d) await go(n, d); else stats.unlinked.push(name + ': ' + l); return; }
        if (n.name === 'Card / Stay') { if (C.Stay) await go(n, C.Stay); else stats.unlinked.push(name + ': card'); return; }
        if (n.name === 'Card / Story') { if (C.Story) await go(n, C.Story); else stats.unlinked.push(name + ': story'); return; }
        return;
      }
      if (C.Tile && n.name.startsWith('Tile/')) { await go(n, C.Tile); return; }
      if ('children' in n) for (const c of [...n.children]) await walk(c);
    };
    await walk(f);
    const done = new Set();
    for (const [re, dest, own] of (TEXTS[name] || [])) for (const t of f.findAllWithCriteria({ types: ['TEXT'] }).filter(x => re.test(x.characters))) {
      let n = t;
      if (!own) { let p = t.parent; while (p && p.id !== f.id && p.width <= 460 && p.height <= 560 && p.parent.id !== f.id) { n = p; p = p.parent; } }
      if (done.has(n.id)) continue; done.add(n.id); await go(n, dest);
    }
    if (name === 'About') { const nums = f.children.find(c => c.name === 'Numbers'); if (nums) await go(nums, 'Roadmap'); }
    if (/^(Login|Register|Admin Login)$/.test(name)) { const t = f.children[0].findOne(n => n.type === 'TEXT' && n.characters.trim() === 'Pahuna'); if (t) await go(t.parent.id === f.children[0].id ? t : t.parent, 'Home'); }
  }
  return F;
}

// ---------- LO-FI ---------- flat wireframes, so transparent hotspots are laid on top
const NAV = 'Home   Explore   Stays   Food   Destinations   Trip Planner   Contact   Services ▾   Blog';
const NAVMAP = { 'Home': 'Home', 'Explore': 'Explore Surkhet', 'Stays': 'Stays', 'Food': 'Food', 'Destinations': 'Destinations', 'Trip Planner': 'Trip Planner', 'Contact': 'Contact', 'Services ▾': 'Consulting', 'Blog': 'Blog' };
const FOOT = [['About', 'About'], ['FAQ', 'FAQ'], ['Privacy Policy', 'Privacy Policy'], ['Terms & Conditions', 'Terms & Conditions']];
// cards: one destination per row of cards, top to bottom. b: button label -> screen. t: tile label -> screen
const LO = {
  'Home': { b: { 'Explore Karnali': 'Explore Surkhet', 'Open Trip Planner': 'Trip Planner' }, c: ['Stay Details', 'Destination Guide'], t: { 'Hotels & Stays': 'Stays', 'Food & Cafés': 'Food', 'Trip & Routes': 'Routes & Cost', '[icon] Tile': 'Experiences' } },
  'Explore Surkhet': { b: { 'Plan from Surkhet': 'Trip Planner', 'Learn more': ['Stays', 'Food'] }, c: ['Destination Guide'], t: { '[icon] Tile': 'Experiences' } },
  'Stays': { b: { 'Find my best stay': 'Stay Details', 'Open map': 'Stays Map' }, c: ['Stay Details', 'Stay Details'] },
  'Stays Map': { c: ['Stay Details'], t: { 'Map with markers': 'Stay Details' } },
  'Stay Details': { c: ['Stays'], t: { 'Sticky side card:': 'Contact', 'Map with markers': 'Stays Map' } },
  'Food': { b: { 'Browse food places': 'Food Details', 'Food inquiry': 'Contact' }, c: ['Food Details'], t: { 'Cafés': 'Food Details', 'Momo': 'Food Details', 'Family': 'Food Details', 'Viewpoint': 'Food Details', 'Local': 'Food Details', 'Events': 'Experiences' } },
  'Food Details': { c: ['Food'], t: { 'Sticky side card:': 'Contact' } },
  'Destinations': { b: { 'Build my route': 'Routes & Cost', 'Find stays': 'Stays' }, c: ['Destination Guide', 'Destination Guide'] },
  'Destination Guide': { b: { 'Use this route': 'Routes & Cost' }, c: ['Stay Details'], t: { 'Sticky side card:': 'Trip Planner', '[icon] Tile': 'Experiences' } },
  'Experiences': { b: { 'Explore': 'Itineraries' }, c: ['Itineraries'] },
  'Itineraries': { b: { 'Customise': 'Trip Planner' }, c: ['Trip Planner'] },
  'Trip Planner': { b: { 'Start planning': 'AI Trip Planner', 'Send inquiry': 'Contact', 'Use this route': 'Routes & Cost' }, t: { 'Where?': 'Destinations', 'How many days?': 'Itineraries', 'Budget': 'Routes & Cost', 'Travel style': 'Experiences' } },
  'AI Trip Planner': { b: { 'Generate plan': 'Itineraries', 'Generate': 'Itineraries', 'Learn more': 'Trip Planner' } },
  'Routes & Cost': { b: { 'Build my route': 'Trip Planner', 'Destinations': 'Destinations', 'Estimate': 'Itineraries' }, c: ['Destination Guide'] },
  'Consulting': { b: { 'Talk to us': 'Contact' }, c: ['Consultant Detail'] },
  'Consultant Detail': { c: ['Training'], t: { 'Sticky side card:': 'Contact' } },
  'Training': { b: { 'Browse courses': 'Course Detail' }, c: ['Course Detail'] },
  'Course Detail': { t: { 'Sticky side card:': 'Login' } },
  'Blog': { b: { 'Read latest': 'Blog Post' }, c: ['Blog Post', 'Blog Post'] },
  'Blog Post': { b: { 'Share': 'Contact' }, c: ['Blog'] },
  'About': { b: { 'Partner with us': 'Partner', 'Learn more': 'Blog' }, c: ['Contact'] },
  'Partner': { b: { 'Apply': ['Login', 'Login'] } },
  'Contact': { b: { 'Send message': 'FAQ', 'Submit': 'FAQ' } },
  'FAQ': { b: { 'Contact': 'Contact' } }, 'Privacy Policy': { b: { 'Contact': 'Contact' } }, 'Terms & Conditions': { b: { 'Contact': 'Contact' } },
  'Login': { b: { 'Sign in': 'Dashboard' } }, '404': { b: { 'Back home': 'Home' } },
  'Dashboard': { t: { 'Sidebar nav': 'Home', 'Recent inquiries table': 'Contact' } }
};
async function linkLofi() {
  const sec = await figma.getNodeByIdAsync(IDS.lofi); const F = {};
  for (const f of sec.children) if (f.type === 'FRAME') F[f.name.replace('Lo-fi / ', '')] = f;
  await Promise.all(['Regular', 'Bold', 'Medium', 'Semi Bold'].map(s => figma.loadFontAsync({ family: 'Inter', style: s }).catch(() => {})));
  const m = figma.createText(); const width = s => { m.characters = '|' + s + '|'; const a = m.width; m.characters = '||'; return a - m.width; };
  for (const [name, f] of Object.entries(F)) {
    for (const c of [...f.children]) if (c.name.startsWith('Hotspot')) c.remove();
    const spot = async (x, y, w, h, dest) => {
      if (!F[dest]) { stats.errors.push('lo-fi missing ' + dest); return; } if (dest === name) return;
      const r = figma.createRectangle(); r.name = 'Hotspot > ' + dest; r.resize(Math.max(w, 8), Math.max(h, 8)); r.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 0 }]; f.appendChild(r); r.x = x; r.y = y;
      stats.hotspots++; if (await setLink(r, F[dest])) edge('L:' + name, 'L:' + dest);
    };
    const kids = [...f.children], texts = kids.filter(k => k.type === 'TEXT'), rects = kids.filter(k => k.type === 'RECTANGLE');
    const boxOf = t => rects.filter(r => r.x <= t.x && r.y <= t.y && r.x + r.width >= t.x + 4 && r.y + r.height >= t.y + 4).sort((a, b) => a.width * a.height - b.width * b.height)[0];
    const cfg = LO[name] || {}; const used = {};
    const nav = texts.find(t => t.characters === NAV);
    if (nav) { m.fontName = nav.fontName; m.fontSize = nav.fontSize; let x = 0; const gap = width('   ');
      for (const part of NAV.split('   ')) { const w = width(part); await spot(nav.x + x - 4, nav.y - 10, w + 8, 36, NAVMAP[part]); x += w + gap; } }
    const actions = [];
    for (const t of texts) {
      const s = t.characters.trim(), first = s.split('\n')[0];
      if (s === 'PAHUNA') { await spot(t.x, t.y - 8, t.width, t.height + 16, 'Home'); continue; }
      const box = boxOf(t);
      if (s === 'Action') { actions.push(box || t); continue; }
      if (s === 'Get in Touch' || (s === 'Send Inquiry' && box)) { if (box) await spot(box.x, box.y, 150, 44, 'Contact'); continue; }
      if (cfg.b && cfg.b[s] && box && box.width <= 160) { let d = cfg.b[s]; if (Array.isArray(d)) { used[s] = used[s] || 0; d = d[Math.min(used[s]++, d.length - 1)]; } await spot(box.x, box.y, box.width, box.height, d); continue; }
      if (cfg.t && cfg.t[first] && box && box.width > 160) await spot(box.x, box.y, box.width, box.height, cfg.t[first]);
    }
    const rows = [...new Set(actions.map(a => Math.round(a.y)))].sort((a, b) => a - b);
    for (const a of actions) { const d = (cfg.c || [])[rows.indexOf(Math.round(a.y))]; if (!d) { stats.unlinked.push('lo-fi ' + name + ': card'); continue; }
      const card = rects.filter(r => r.x <= a.x && r.y <= a.y && r.x + r.width >= a.x + a.width && Math.round(r.height) === 320)[0] || a; await spot(card.x, card.y, card.width, card.height, d); }
    // footer: name the four columns so each one leads somewhere sensible
    const foot = texts.filter(t => t.y > f.height - 220 && t.y < f.height - 100).sort((a, b) => a.x - b.x).slice(0, 4);
    if (foot.length === 4) for (let i = 0; i < 4; i++) { if (foot[i].characters === 'Footer column') { await figma.loadFontAsync(foot[i].fontName); foot[i].characters = FOOT[i][0]; } await spot(foot[i].x - 8, foot[i].y - 10, 190, 40, FOOT[i][1]); }
  }
  m.remove(); return F;
}
const reach = start => { const seen = new Set([start]), q = [start]; while (q.length) for (const n of edges[q.shift()] || []) if (!seen.has(n)) { seen.add(n); q.push(n); } return seen; };

(async () => {
  const web = await figma.getNodeByIdAsync(IDS.web); await figma.setCurrentPageAsync(web);
  const H = await linkHifi(web), L = await linkLofi();
  web.flowStartingPoints = [{ nodeId: H['Home'].id, name: 'Pahuna hi-fi: start here' }, { nodeId: H['Admin Login'].id, name: 'Pahuna hi-fi: admin' }, { nodeId: H['404'].id, name: 'Pahuna hi-fi: page not found' }, { nodeId: L['Home'].id, name: 'Pahuna lo-fi: start here' }, { nodeId: L['404'].id, name: 'Pahuna lo-fi: page not found' }];
  const rh = reach('H:Home'), rl = reach('L:Home');
  const inh = H['Stays'].findOne(n => n.type === 'INSTANCE' && n.name === 'Site header').findAll(n => 'reactions' in n && n.reactions.length).length;
  const report = ['Links set: ' + stats.links, 'Lo-fi hotspots: ' + stats.hotspots, 'Header links inherited on Stays: ' + inh,
    'Hi-fi reachable from Home: ' + rh.size + '/' + Object.keys(H).length, '  not reachable: ' + Object.keys(H).filter(k => !rh.has('H:' + k)).join(', '),
    'Lo-fi reachable from Home: ' + rl.size + '/' + Object.keys(L).length, '  not reachable: ' + Object.keys(L).filter(k => !rl.has('L:' + k)).join(', '),
    'Unlinked: ' + (stats.unlinked.join(' | ') || 'none'), 'Errors (' + stats.errors.length + '): ' + stats.errors.slice(0, 12).join(' | ')].join('\n');
  figma.showUI('<pre style="font:13px/1.5 monospace;white-space:pre-wrap;margin:12px">' + report.replace(/</g, '&lt;') + '</pre>', { width: 620, height: 420, title: 'Pahuna Prototype Linker' });
})().catch(e => figma.showUI('<pre style="white-space:pre-wrap">FAILED: ' + String(e.stack || e).replace(/</g, '&lt;') + '</pre>', { width: 620, height: 300 }));
