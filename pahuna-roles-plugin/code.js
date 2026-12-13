// Pahuna Role Screens: adds linked lo-fi and hi-fi screens for the service provider,
// the administrator and the visitor's answers. Safe to re-run: its own section is replaced.
const IDS = { web: '2311:2', hifi: '2682:4', lofi: '2677:2', sidebar: '2680:117' };
const NAME = 'Provider and admin role screens';
const rgb = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const HI = { key: 'Hi-fi', bg: '#F6F4ED', card: '#FFFFFF', line: '#DDD6C6', ink: '#1B2420', soft: '#4A524E', main: '#1F5A4C', onMain: '#F6F4EC', pick: '#E9F1EE', good: ['#E9F1EE', '#1F5A4C'], wait: ['#FBF1DF', '#7A4E0D'], quiet: ['#EFEDE8', '#4A524E'], title: { family: 'Cormorant Garamond', style: 'Bold' }, body: { family: 'Plus Jakarta Sans', style: 'Regular' }, strong: { family: 'Plus Jakarta Sans', style: 'SemiBold' }, vars: { '#F6F4ED': 'color/bg', '#FFFFFF': 'color/surface', '#1B2420': 'color/ink', '#4A524E': 'color/ink-2', '#1F5A4C': 'color/green-700', '#F6F4EC': 'color/on-green', '#DDD6C6': 'color/line' } };
const LO = { key: 'Lo-fi', bg: '#FFFFFF', card: '#FFFFFF', line: '#999999', ink: '#404040', soft: '#6B6B6B', main: '#4D4D4D', onMain: '#FFFFFF', pick: '#DDDDDD', good: ['#E6E6E6', '#404040'], wait: ['#CFCFCF', '#333333'], quiet: ['#F2F2F2', '#6B6B6B'], title: { family: 'Inter', style: 'Bold' }, body: { family: 'Inter', style: 'Regular' }, strong: { family: 'Inter', style: 'Semi Bold' }, vars: {} };
let K = HI, VARS = {};
const paint = h => { const p = { type: 'SOLID', color: rgb(h) }, v = VARS[K.vars[h]]; return v ? figma.variables.setBoundVariableForPaint(p, 'color', v) : p; };

function box(dir, o) {
  o = o || {}; const f = figma.createFrame(); f.name = o.name || 'Group'; f.layoutMode = dir === 'row' ? 'HORIZONTAL' : 'VERTICAL';
  f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; f.itemSpacing = o.gap || 0;
  f.paddingLeft = f.paddingRight = o.px != null ? o.px : o.p || 0; f.paddingTop = f.paddingBottom = o.py != null ? o.py : o.p || 0;
  f.fills = o.bg ? [paint(o.bg)] : []; if (o.line) { f.strokes = [paint(o.line)]; f.strokeWeight = 1; } f.cornerRadius = o.r || 0;
  if (o.between) f.primaryAxisAlignItems = 'SPACE_BETWEEN'; if (o.mid) f.counterAxisAlignItems = 'CENTER'; return f;
}
const put = (p, c, fill) => { p.appendChild(c); if (fill) c.layoutSizingHorizontal = 'FILL'; return c; };
function txt(p, s, size, o) {
  o = o || {}; const t = figma.createText(); t.fontName = o.title ? K.title : o.b ? K.strong : K.body; t.characters = s; t.fontSize = size; t.lineHeight = { unit: 'PERCENT', value: o.title ? 120 : 150 }; t.fills = [paint(o.c || K.ink)]; p.appendChild(t);
  if (o.fill) { t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; } return t;
}
const LINKS = [];
const to = (n, dest) => { LINKS.push([n, K.key, dest]); return n; };
function btn(p, label, dest, second) { const b = box('row', { name: 'Button / ' + label, px: 18, py: 11, r: 8, bg: second ? K.card : K.main, line: second ? K.line : null }); txt(b, label, 14, { b: 1, c: second ? K.ink : K.onMain }); p.appendChild(b); if (dest) to(b, dest); return b; }
function tag(p, label, tone) { const b = box('row', { name: 'Status', px: 12, py: 4, r: 99, bg: K[tone][0] }); txt(b, label, 12, { b: 1, c: K[tone][1] }); p.appendChild(b); return b; }
function field(p, label, val) { const f = put(p, box('col', { name: 'Field / ' + label, gap: 6 }), true); txt(f, label, 13, { b: 1 }); const i = put(f, box('row', { px: 14, py: 11, r: 8, bg: K.card, line: K.line }), true); txt(i, val || ' ', 14, { c: K.soft }); return f; }
function card(p, gap) { return put(p, box('col', { name: 'Card', p: 24, gap: gap || 14, r: 10, bg: K.card, line: K.line }), true); }
function head(p, t, s, act) { const r = put(p, box('row', { name: 'Page header', between: 1, mid: 1 }), true); const c = box('col', { gap: 6 }); r.appendChild(c); txt(c, t, 34, { title: 1 }); txt(c, s, 15, { c: K.soft }); if (act) btn(r, act[0], act[1]); }
function top(p, t, s, status, tone) { const r = put(p, box('row', { name: 'Title row', between: 1 }), true); const c = box('col', { gap: 2 }); r.appendChild(c); txt(c, t, 20, { b: 1 }); if (s) txt(c, s, 14, { c: K.soft }); tag(r, status, tone); }
function facts(p, list) { const r = put(p, box('row', { name: 'Details', gap: 20 }), true); for (const [l, v] of list) { const c = put(r, box('col', { gap: 2 }), true); txt(c, l, 13, { c: K.soft }); txt(c, v, 14, { b: 1, fill: 1 }); } }
function counts(p, list) { const r = put(p, box('row', { name: 'Counts', r: 10, bg: K.card, line: K.line }), true); for (const [l, v, d] of list) { const c = put(r, box('col', { p: 20, gap: 4 }), true); txt(c, l, 14, { c: K.soft }); txt(c, v, 32, { b: 1 }); if (d) to(c, d); } }
function note(p, s) { const n = put(p, box('row', { name: 'Message', px: 18, py: 14, r: 8, bg: K.good[0] }), true); txt(n, s, 14, { b: 1, c: K.good[1], fill: 1 }); }

const PNAV = [['Overview', 'Provider Overview'], ['My listings', 'Provider Listings'], ['Reservations', 'Provider Reservations'], ['Inquiries', 'Provider Inquiries']];
const ANAV = [['Overview', 'Admin Overview'], ['Users', 'Admin Users'], ['Partners', 'Admin Partners'], ['Stays & Services', 'Admin Listings']];
const SCREENS = [
  ['Provider Overview', 'p', 'Overview', m => { head(m, 'Welcome, Kamala', 'See what needs your attention today and keep your listings up to date.'); counts(m, [['Reservations to answer', '1', 'Provider Reservations'], ['Inquiries to answer', '1', 'Provider Inquiries'], ['Published listings', '1', 'Provider Listings'], ['Waiting for approval', '0', 'Provider Listings']]); const c = card(m); txt(c, 'Latest reservations', 18, { b: 1 }); top(c, 'Aarav Sharma', 'Bulbule Homestay, 27 Dec to 29 Dec', 'Needs your reply', 'wait'); btn(c, 'Open reservations', 'Provider Reservations', 1); }],
  ['Provider Listings', 'p', 'My listings', m => { head(m, 'My listings', 'Keep prices, rooms and contact details correct.', ['Add a listing', 'Provider Add Listing']); const c = card(m); top(c, 'Bulbule Homestay', 'Homestay, Birendranagar-6, Surkhet', 'Published', 'good'); facts(c, [['Price a night', 'NPR 1,500 to 2,500'], ['Rooms free', '2 of 3']]); const r = put(c, box('row', { gap: 12 })); btn(r, 'Edit details', 'Provider Add Listing', 1); btn(r, 'View page', 'Stay Details', 1); }],
  ['Provider Add Listing', 'p', 'My listings', m => { const c = card(m, 18); txt(c, 'Add a listing', 30, { title: 1 }); txt(c, 'An admin checks new listings before travellers can see them.', 14, { c: K.soft }); for (const pair of [[['Name', 'Lakeside Homestay'], ['Type', 'Homestay']], [['Address', 'Birendranagar-6, Surkhet'], ['Contact phone', '98XXXXXXXX']], [['Lowest price a night (NPR)', '1500'], ['Highest price a night (NPR)', '2500']], [['Total rooms', '3'], ['Rooms free now', '2']]]) { const r = put(c, box('row', { gap: 20 }), true); pair.forEach(([l, v]) => field(r, l, v)); } field(c, 'Description', 'Three quiet rooms near Bulbule Lake with home-cooked meals.'); const r = put(c, box('row', { gap: 12 })); btn(r, 'Cancel', 'Provider Listings', 1); btn(r, 'Send for approval', 'Provider Listing Sent'); }],
  ['Provider Listing Sent', 'p', 'My listings', m => { note(m, 'Listing sent for approval. We will publish it after a quick check.'); head(m, 'My listings', 'Keep prices, rooms and contact details correct.', ['Add a listing', 'Provider Add Listing']); let c = card(m); top(c, 'Lakeside Homestay', 'Homestay, Birendranagar-6, Surkhet', 'Waiting for approval', 'wait'); btn(c, 'Edit details', 'Provider Add Listing', 1); c = card(m); top(c, 'Bulbule Homestay', 'Homestay, Birendranagar-6, Surkhet', 'Published', 'good'); btn(c, 'View page', 'Stay Details', 1); }],
  ['Provider Reservations', 'p', 'Reservations', m => { head(m, 'Reservations', 'Confirm or decline each room request. The traveller sees your answer on their profile.'); const c = card(m, 18); top(c, 'Aarav Sharma', 'Bulbule Homestay, Double room', 'Needs your reply', 'wait'); facts(c, [['Dates', '27 Dec to 29 Dec'], ['Guests and rooms', '2 guests, 1 room'], ['Estimated total', 'NPR 3,000'], ['Contact', '98XXXXXXXX']]); txt(c, 'Request: We will arrive late, around 8 pm.', 14, { c: K.soft }); const r = put(c, box('row', { gap: 12 })); btn(r, 'Confirm', 'Provider Reservation Confirmed'); btn(r, 'Decline', 'Provider Overview', 1); }],
  ['Provider Reservation Confirmed', 'p', 'Reservations', m => { note(m, 'Reservation confirmed. Aarav can see your answer now.'); head(m, 'Reservations', 'Confirm or decline each room request.'); const c = card(m, 18); top(c, 'Aarav Sharma', 'Bulbule Homestay, Double room', 'Confirmed', 'good'); facts(c, [['Dates', '27 Dec to 29 Dec'], ['Guests and rooms', '2 guests, 1 room'], ['Estimated total', 'NPR 3,000']]); const r = put(c, box('row', { gap: 12 })); btn(r, 'Next: answer an inquiry', 'Provider Inquiries'); btn(r, 'See the visitor’s view', 'Visitor Answers', 1); }],
  ['Provider Inquiries', 'p', 'Inquiries', m => { head(m, 'Inquiries', 'Answer questions travellers ask about your listings.'); const c = card(m, 16); top(c, 'Parking and breakfast', 'Aarav Sharma about Bulbule Homestay', 'New', 'wait'); txt(c, 'Do you have space to park one car, and is breakfast included?', 15, { fill: 1 }); field(c, 'Your reply', 'Yes, there is space for one car, and breakfast is included.'); btn(c, 'Send reply', 'Provider Reply Sent'); }],
  ['Provider Reply Sent', 'p', 'Inquiries', m => { note(m, 'Reply sent.'); head(m, 'Inquiries', 'Answer questions travellers ask about your listings.'); const c = card(m, 16); top(c, 'Parking and breakfast', 'Aarav Sharma about Bulbule Homestay', 'Replied', 'good'); txt(c, 'Your reply: Yes, there is space for one car, and breakfast is included.', 15, { fill: 1 }); btn(c, 'See the visitor’s view', 'Visitor Answers', 1); }],
  ['Visitor Answers', 'v', '', m => { head(m, 'My profile', 'Your room requests and questions, with the answers.', ['Explore stays', 'Stays']); let c = card(m, 16); txt(c, 'My reservations', 18, { b: 1 }); top(c, 'Bulbule Homestay', '27 Dec to 29 Dec, 1 room, NPR 3,000', 'Confirmed', 'good'); c = card(m, 12); txt(c, 'My inquiries', 18, { b: 1 }); top(c, 'Parking and breakfast', 'Bulbule Homestay', 'Answered', 'good'); txt(c, 'Reply: Yes, there is space for one car, and breakfast is included.', 15, { fill: 1 }); btn(c, 'Back to home', 'Home', 1); }],
  ['Admin Overview', 'a', 'Overview', m => { head(m, 'Dashboard overview', 'Accounts, bookings and content activity.'); counts(m, [['Users', '24', 'Admin Users'], ['Partner applications', '1', 'Admin Partners'], ['Listings to check', '1', 'Admin Listings'], ['New inquiries', '2', null]]); const c = card(m); txt(c, 'Needs attention', 18, { b: 1 }); top(c, 'Lakeside Homestay', 'New listing from Kamala B.K.', 'Waiting', 'wait'); btn(c, 'Check the listing', 'Admin Listings'); }],
  ['Admin Users', 'a', 'Users', m => { head(m, 'Users', 'See and manage travellers, service providers and administrators.'); const c = card(m, 16); for (const [n, e, r, t] of [['Aarav Sharma', 'Visitor account', 'Traveler', 'quiet'], ['Kamala B.K.', 'Manages 2 listings', 'Service provider', 'good'], ['Pahuna Admin', 'Platform team', 'Administrator', 'quiet']]) top(c, n, e, r, t); }],
  ['Admin Partners', 'a', 'Partners', m => { head(m, 'Partner applications', 'Approval turns the applicant’s account into a service provider account.'); const c = card(m, 18); top(c, 'Bulbule Homestay', 'Kamala B.K., Birendranagar, 3 rooms', 'Pending', 'wait'); const r = put(c, box('row', { gap: 12 })); btn(r, 'Approve', 'Admin Users'); btn(r, 'Reject', 'Admin Overview', 1); }],
  ['Admin Listings', 'a', 'Stays & Services', m => { head(m, 'Check a listing', 'Publish it only when the details are right.'); const c = card(m, 18); top(c, 'Lakeside Homestay', 'Homestay, Birendranagar-6, Surkhet', 'Waiting for approval', 'wait'); let r = put(c, box('row', { gap: 20 }), true); field(r, 'Managed by (service provider)', 'Kamala B.K.'); field(r, 'Contact phone', '98XXXXXXXX'); r = put(c, box('row', { gap: 20 }), true); field(r, 'Active listing', 'Off'); field(r, 'Verified', 'Off'); r = put(c, box('row', { gap: 12 })); btn(r, 'Publish and verify', 'Admin Listing Published'); btn(r, 'Not now', 'Admin Overview', 1); }],
  ['Admin Listing Published', 'a', 'Stays & Services', m => { note(m, 'Lakeside Homestay is now on the public Stays page.'); head(m, 'Stays & Services', 'All listings on Pahuna.'); let c = card(m); top(c, 'Lakeside Homestay', 'Managed by Kamala B.K.', 'Published', 'good'); btn(c, 'See the public Stays page', 'Stays', 1); c = card(m); top(c, 'Bulbule Homestay', 'Managed by Kamala B.K.', 'Published', 'good'); }],
];

function screen(sec, def, x, y) {
  const [name, kind, active, draw] = def;
  const f = box('row', { name: K.key + ' / ' + name, bg: K.bg }); sec.appendChild(f); f.x = x; f.y = y;
  f.primaryAxisSizingMode = 'FIXED'; f.resize(1280, 860); f.counterAxisSizingMode = 'FIXED'; f.clipsContent = true;
  const s = box('col', { name: 'Side menu', px: 16, py: 22, gap: 6, bg: K.card, line: K.line }); f.appendChild(s); s.counterAxisSizingMode = 'FIXED'; s.resize(250, 860); s.layoutSizingVertical = 'FILL';
  const brand = put(s, box('col', { name: 'Logo', px: 12, py: 8 }), true); txt(brand, 'Pahuna', 24, { title: 1, c: K.main }); txt(brand, kind === 'p' ? 'For partners' : kind === 'a' ? 'Administrator' : 'Visitor', 12, { c: K.soft }); to(brand, 'Home');
  const nav = kind === 'p' ? PNAV : kind === 'a' ? ANAV : [['Home', 'Home'], ['Stays', 'Stays'], ['My profile', 'Visitor Answers']];
  for (const [l, dest] of nav) { const on = l === active || dest === name; const i = put(s, box('row', { name: 'Menu / ' + l, px: 12, py: 11, r: 8, bg: on ? K.pick : null }), true); txt(i, l, 14, { b: on, c: on ? K.main : K.soft }); if (dest !== name) to(i, dest); }
  const out = put(s, box('row', { name: 'Menu / Logout', px: 12, py: 11 }), true); txt(out, 'Logout', 14, { c: K.soft }); to(out, kind === 'a' ? 'Admin Login' : 'Login');
  const m = box('col', { name: 'Content', p: 40, gap: 24 }); f.appendChild(m); m.layoutSizingHorizontal = 'FILL'; draw(m);
  return f;
}

(async () => {
  const web = await figma.getNodeByIdAsync(IDS.web); await figma.setCurrentPageAsync(web);
  for (const f of [HI.title, HI.body, HI.strong, LO.title, LO.body, LO.strong]) await figma.loadFontAsync(f);
  for (const v of await figma.variables.getLocalVariablesAsync('COLOR')) VARS[v.name] = v;
  for (const old of web.children.filter(c => c.type === 'SECTION' && c.name === NAME)) old.remove();
  const sec = figma.createSection(); sec.name = NAME; web.appendChild(sec);
  const hifi = await figma.getNodeByIdAsync(IDS.hifi), lofi = await figma.getNodeByIdAsync(IDS.lofi);
  sec.x = Math.max(hifi.x + hifi.width, lofi.x + lofi.width) + 600; sec.y = lofi.y;
  const F = { 'Hi-fi': {}, 'Lo-fi': {} };
  for (const f of hifi.children) if (f.type === 'FRAME') F['Hi-fi'][f.name.replace('Hi-fi / ', '')] = f;
  for (const f of lofi.children) if (f.type === 'FRAME') F['Lo-fi'][f.name.replace('Lo-fi / ', '')] = f;
  F['Lo-fi']['Admin Login'] = F['Lo-fi']['Login'];
  let row = 0;
  for (const theme of [LO, HI]) { K = theme; SCREENS.forEach((s, i) => { F[theme.key][s[0]] = screen(sec, s, 120 + (i % 5) * 1440, 200 + (row + Math.floor(i / 5)) * 1060); }); row += 3; }
  sec.resizeWithoutConstraints(120 + 5 * 1440, 200 + row * 1060);

  const errors = []; let links = 0;
  const link = async (n, dest, label) => { if (!dest) { errors.push('no screen: ' + label); return; } try { await n.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }, preserveScrollPosition: false }] }]); links++; } catch (e) { errors.push(label + ': ' + e.message); } };
  for (const [n, key, dest] of LINKS) await link(n, F[key][dest], key + ' > ' + dest);
  // connect the existing screens to the new ones
  const H = F['Hi-fi'], byText = (f, re) => f.findOne(t => t.type === 'TEXT' && re.test(t.characters));
  const ps = byText(H['Login'], /Partner sign in/); if (ps) await link(ps, H['Provider Overview'], 'partner sign in'); else errors.push('Login: partner link not found');
  const ab = H['Admin Login'].findOne(n => n.type === 'INSTANCE' && n.name === 'Button' && n.findOne(t => t.type === 'TEXT' && /Open admin dashboard/.test(t.characters))); if (ab) await link(ab, H['Admin Overview'], 'admin login'); else errors.push('Admin Login: button not found');
  const side = await figma.getNodeByIdAsync(IDS.sidebar), msg = byText(side, /^Messages$/); if (msg) { let n = msg; while (n.parent.id !== side.id && n.parent.findAllWithCriteria({ types: ['TEXT'] }).length === 1) n = n.parent; await link(n, H['Visitor Answers'], 'messages'); }

  const keep = web.flowStartingPoints.filter(f => !/provider|admin/i.test(f.name));
  web.flowStartingPoints = [...keep, { nodeId: H['Provider Overview'].id, name: 'Pahuna hi-fi: service provider' }, { nodeId: H['Admin Login'].id, name: 'Pahuna hi-fi: administrator' }, { nodeId: F['Lo-fi']['Provider Overview'].id, name: 'Pahuna lo-fi: service provider' }, { nodeId: F['Lo-fi']['Admin Overview'].id, name: 'Pahuna lo-fi: administrator' }];
  const tall = SCREENS.filter(s => H[s[0]].children[1].height > 860).map(s => s[0]);
  const bound = Object.values(HI.vars).filter(v => VARS[v]).length;
  figma.viewport.scrollAndZoomIntoView([sec]);
  figma.showUI('<pre style="font:13px/1.6 monospace;white-space:pre-wrap;margin:14px">Screens added: ' + SCREENS.length * 2 + '\nLinks set: ' + links + '\nColours linked to variables: ' + bound + ' of ' + Object.keys(HI.vars).length + '\nFlows: ' + web.flowStartingPoints.map(f => f.name + ' [' + f.nodeId + ']').join('\n       ') + '\nToo tall: ' + (tall.join(', ') || 'none') + '\nErrors (' + errors.length + '): ' + errors.slice(0, 8).join(' | ').replace(/</g, '&lt;') + '</pre>', { width: 620, height: 400, title: 'Pahuna Role Screens' });
})().catch(e => figma.showUI('<pre style="white-space:pre-wrap">FAILED ' + String(e.stack || e).replace(/</g, '&lt;') + '</pre>', { width: 620, height: 300 }));
