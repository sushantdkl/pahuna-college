// Pahuna Hi-fi Builder — builds the remaining hi-fi pages in the "🎨 Hi-fi Redesign" section
// using the Pahuna design system (variables, text styles, components) already in this file.
// Safe to re-run: pages with the same name are replaced.

const IDS = {
  webPage: '2311:2', hifiSection: '2682:4',
  button: '2680:15', chip: '2680:20', nav: '2680:21', footer: '2680:39', heading: '2680:72',
  stay: '2680:78', story: '2680:96', input: '2680:102', stat: '2680:106', sidebar: '2680:117'
};
const H = {
  rara: 'ca09a5d672edbef3b2b5411d6e98c340ea1ffc76',
  valley: 'e6d2034fe8712319263150bc1f201b96c785a176', lodge: '40cf8a6194247c10a3f1145083a117fdb08f5f3b', inn: '67d8516dae616d9189fa18e8f889ad25ba7649b9',
  raft: 'ecf43486ce05aae7b2287db10e1bf5b4e5f02fa1', tharu: '2452771dcd14311700f7eab8282afb45c6a6c10f', kakre: '3e43c8990880423ec6f4e37aaa2d03719cc2ec20', sunset: 'a7a92fcda3f8c686b8fff9363d1ba0721c9db47c',
  tea: '16490459820ff4d1b54c4942591833b91c53d60a', guide: 'dc2d77bae224d424ee39a3f7963bed9078d240d5', flags: '99460fb5e1d2176020b35ff7564331d47fef60d2',
  dest1: 'b99b23110b8051ac6170dca13f2fb728a44eaaaa', dest2: 'ef6f559a0fef0d3dc9d3a2311b1630338ec6d459', dest3: '6c09a2da8c7d1462dedd3907d55328e290b3e549', dest4: '32a99445c6fafa68feb143f951f4148d30197e88',
  big: '4c4e3039e7b40ef275d5a41cb2e82c6cc259600f', avatar: '7a406a9f432d390aeae8491897f64132c10e371a', mountain: '1915e235c55634c1c961c5fb8e4eb36afd5c7a8e', mountain2: '018b7721570083be4f1ffb20a09cd66d5a54820f',
  wide: '8b8fcab1d6bbe72e6838fb6a0e36a58f7948cd84', d5: 'c1de02619453f830091db9c6885d01ba6f14df49', d6: '52c5221567bc8542219a02a19d98a77c5d0597c9', d7: 'd244d16b5f3379c304267b03a51b2eac48a737a2',
  g1: '38709edfa5fc792c571da6d5faa8fb8a4926f6a3', g2: 'f63c66894aaf06ab8156c4607e92b3c06b66ccf0', g3: 'ed6ebc02e251c90167086188bf70cde73c5dc736', g4: '81da3f12ca307e62a9be0dd8a335656af15135a0', g5: 'd877a196af1823127213841ee1346cf7413c0fac', g6: 'b38a1cfad1e51697a5f4993d089f57ff063f5140'
};
const RARA_CROP = [[0.508, 0, 0.436], [0, 0.672, 0.04]];

const ICON = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  mountain: '<path d="M3 19l6-10 4 6 2-3 6 7z"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  star: '<path d="M12 4l2.4 5 5.6.8-4 3.9.9 5.5L12 16.6 7.1 19.2 8 13.7 4 9.8 9.6 9z"/>', pin: '<path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
  food: '<path d="M5 3v8a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9"/>', sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  leaf: '<path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15z"/><path d="M5 19l8-8"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h2M3 9h18"/>', shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  bus: '<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M7 20v-3M17 20v-3"/>', plane: '<path d="M3 13l18-7-5 15-3-6z"/>',
  car: '<path d="M4 16V12l2-5h12l2 5v4zM4 16v2M20 16v2"/><circle cx="8" cy="13.5" r="1"/><circle cx="16" cy="13.5" r="1"/>', chev: '<path d="M9 6l6 6-6 6"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'
};
const HEX = { 'green-700': '#1F5A4C', 'green-900': '#173E33', marigold: '#A8731F', 'ink-2': '#4A524E', muted: '#7A807C', 'on-green': '#F6F4EC', terracotta: '#B4532A' };

let V = {}, S = {}, C = {};
const P = c => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', V['color/' + c]);
const fill = (n, c) => { n.fills = c ? [P(c)] : []; };
const stroke = (n, c, w = 1, side) => {
  n.strokes = [P(c)];
  if (side) { n.strokeTopWeight = side.includes('t') ? w : 0; n.strokeBottomWeight = side.includes('b') ? w : 0; n.strokeLeftWeight = side.includes('l') ? w : 0; n.strokeRightWeight = side.includes('r') ? w : 0; }
  else n.strokeWeight = w;
};
const rad = (n, r) => { for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) n.setBoundVariable(k, V['radius/' + r]); };
const AL = (dir, o = {}) => {
  const f = figma.createAutoLayout(dir); f.name = o.name || 'Frame'; fill(f, o.bg || null);
  if (o.gap != null) f.itemSpacing = o.gap;
  const py = o.py != null ? o.py : (o.p || 0), px = o.px != null ? o.px : (o.p || 0);
  f.paddingTop = f.paddingBottom = py; f.paddingLeft = f.paddingRight = px;
  if (o.cross) f.counterAxisAlignItems = o.cross; if (o.main) f.primaryAxisAlignItems = o.main;
  if (o.radius) rad(f, o.radius); if (o.stroke) stroke(f, o.stroke);
  return f;
};
const add = (p, c, o = {}) => { p.appendChild(c); if (o.fw) c.layoutSizingHorizontal = 'FILL'; if (o.fh) c.layoutSizingVertical = 'FILL'; return c; };
async function T(str, st, c = 'ink', o = {}) {
  const t = figma.createText(); t.fontName = S[st].fontName; t.characters = str;
  await t.setTextStyleIdAsync(S[st].id); fill(t, c);
  if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, Math.max(1, t.height)); }
  if (o.name) t.name = o.name; if (o.op != null) t.opacity = o.op;
  if (o.ital) { const i = str.indexOf(o.ital); if (i >= 0) t.setRangeFontName(i, i + o.ital.length, { family: 'Cormorant Garamond', style: 'Medium Italic' }); }
  return t;
}
// paragraph that fills its parent's width
async function para(p, str, st = 'Body M', c = 'ink-2', o = {}) {
  const t = await T(str, st, c, o); p.appendChild(t); t.textAutoResize = 'HEIGHT'; t.layoutSizingHorizontal = 'FILL'; return t;
}
const icon = (k, c = 'green-700', s = 20) => {
  const n = figma.createNodeFromSvg(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${HEX[c] || c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${ICON[k]}</svg>`);
  n.name = 'icon/' + k; n.resize(s, s); return n;
};
const IMG = (n, hash, crop) => { n.fills = [crop ? { type: 'IMAGE', imageHash: hash, scaleMode: 'CROP', imageTransform: crop } : { type: 'IMAGE', imageHash: hash, scaleMode: 'FILL' }]; };
const pic = (w, h, hash, r = 'lg', name = 'Image', crop) => { const im = figma.createRectangle(); im.name = name; im.resize(w, h); IMG(im, hash, crop); if (r) rad(im, r); return im; };
const setP = (inst, props) => {
  const m = {}; for (const k of Object.keys(inst.componentProperties)) m[k.split('#')[0]] = k;
  const o = {}; for (const [k, v] of Object.entries(props)) if (m[k]) o[m[k]] = v; inst.setProperties(o); return inst;
};
const btn = (label, style = 'Primary', arrow = true) => setP(C.button.children.find(c => c.name === 'Style=' + style).createInstance(), { Label: label, 'Show arrow': arrow });
const chip = (l, sel) => setP(C.chip.children.find(c => c.name === 'State=' + (sel ? 'Selected' : 'Default')).createInstance(), { Label: l });
function heading(p, e, t, b, w = 640) {
  const h = C.heading.createInstance(); setP(h, b ? { Eyebrow: e, Title: t, Body: b } : { Eyebrow: e, Title: t, 'Show body': false });
  p.appendChild(h); h.resize(w, h.height); h.layoutSizingVertical = 'HUG'; return h;
}
async function stay(p, n, l, r, price, hash, o = {}) {
  const c = setP(C.stay.createInstance(), { Name: n, Location: l, Rating: r, Price: price, CTA: o.cta || 'View stay →' });
  if (hash) IMG(c.findOne(x => x.name === 'Image'), hash);
  if (o.unit != null) { const u = c.findOne(x => x.type === 'TEXT' && x.characters === '/ night'); if (u) { if (o.unit === '') u.visible = false; else u.characters = o.unit; } }
  add(p, c, { fw: true }); return c;
}
function story(p, t, ti, e, m, hash) {
  const c = setP(C.story.createInstance(), { Tag: t, Title: ti, Excerpt: e, Meta: m });
  if (hash) IMG(c.findOne(x => x.name === 'Image'), hash); add(p, c, { fw: true }); return c;
}
function input(p, label, ph, o = {}) {
  const i = setP(C.input.createInstance(), { Label: label, Placeholder: ph }); add(p, i, { fw: !o.w });
  if (o.w) i.resize(o.w, i.height);
  if (o.h) { const f = i.findOne(x => x.name === 'Field'); f.resize(f.width, o.h); f.counterAxisAlignItems = 'MIN'; f.paddingTop = 14; }
  i.layoutSizingVertical = 'HUG'; return i;
}
function stat(p, l, v, n) { const s = setP(C.stat.createInstance(), { Label: l, Value: v, Note: n }); add(p, s, { fw: true }); s.layoutSizingVertical = 'HUG'; return s; }

// ---------- layout builders
let SEC, created = [];
async function newPage(name, idx, active, opt = {}) {
  for (const old of SEC.children.filter(c => c.name === 'Hi-fi / ' + name)) old.remove();
  const f = AL(opt.dir || 'VERTICAL', { name: 'Hi-fi / ' + name, bg: 'bg' });
  f.resize(1280, 100); if (opt.dir === 'HORIZONTAL') { f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'AUTO'; } else { f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'FIXED'; } f.clipsContent = true;
  SEC.appendChild(f); f.x = 80 + (idx % 6) * 1480; f.y = 200 + Math.floor(idx / 6) * 6200;
  if (!opt.noNav) {
    const n = C.nav.createInstance(); add(f, n, { fw: true });
    if (active) { const t = n.findOne(x => x.name === 'nav/' + active); if (t) { fill(t, 'green-900'); t.textDecoration = 'UNDERLINE'; } }
  }
  created.push(f.id); return f;
}
const block = (f, o = {}) => add(f, AL(o.dir || 'VERTICAL', { name: o.name || 'Section', gap: o.gap != null ? o.gap : 32, px: o.px != null ? o.px : 64, py: o.py != null ? o.py : 80, bg: o.bg, cross: o.cross, main: o.main }), { fw: true });
const row = (p, gap = 24, o = {}) => add(p, AL('HORIZONTAL', { gap, name: o.name || 'Row', cross: o.cross, main: o.main, py: o.py, px: o.px, bg: o.bg }), { fw: o.hug ? false : true });
const col = (p, gap = 16, o = {}) => { const c = AL('VERTICAL', { gap, name: o.name || 'Column', p: o.p, bg: o.bg, radius: o.radius, stroke: o.stroke, cross: o.cross }); p.appendChild(c); if (o.w) { c.resize(o.w, 10); c.primaryAxisSizingMode = 'AUTO'; c.layoutSizingHorizontal = 'FIXED'; } else if (!o.hug) c.layoutSizingHorizontal = 'FILL'; return c; };
const card = (p, o = {}) => col(p, o.gap != null ? o.gap : 16, { p: o.p != null ? o.p : 28, bg: o.bg || 'surface', radius: 'lg', stroke: o.stroke === false ? null : 'line', w: o.w, name: o.name || 'Card' });
async function eyebrow(p, text, c = 'marigold') {
  const e = AL('HORIZONTAL', { gap: 12, cross: 'CENTER', name: 'Eyebrow' }); const ln = figma.createRectangle(); ln.resize(28, 1); fill(ln, c);
  e.appendChild(ln); e.appendChild(await T(text, 'Eyebrow', c)); p.appendChild(e); return e;
}
async function crumbs(p, items) {
  const r = AL('HORIZONTAL', { gap: 8, cross: 'CENTER', name: 'Breadcrumb' });
  for (let i = 0; i < items.length; i++) { if (i) r.appendChild(await T('/', 'Caption', 'muted')); r.appendChild(await T(items[i], 'Caption', i === items.length - 1 ? 'ink' : 'muted')); }
  p.appendChild(r); return r;
}
const divider = p => { const d = figma.createRectangle(); d.name = 'Divider'; d.resize(100, 1); fill(d, 'line'); add(p, d, { fw: true }); return d; };
async function chips(p, labels, sel = 0) { const r = row(p, 8, { name: 'Chips', cross: 'CENTER' }); labels.forEach((l, i) => r.appendChild(chip(l, Array.isArray(sel) ? sel.includes(i) : i === sel))); return r; }
async function search(p, ph, w) {
  const s = AL('HORIZONTAL', { name: 'Search', gap: 12, px: 18, cross: 'CENTER', bg: 'surface', radius: 'md', stroke: 'line' });
  p.appendChild(s); s.resize(w || 400, 52); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'FIXED'; if (!w) s.layoutSizingHorizontal = 'FILL';
  s.appendChild(icon('search', 'muted', 18)); s.appendChild(await T(ph, 'Body M', 'muted')); return s;
}
async function kv(p, k, v, o = {}) { const r = row(p, 16, { main: 'SPACE_BETWEEN', cross: 'CENTER', name: 'KV/' + k }); r.appendChild(await T(k, 'Body S', 'ink-2')); r.appendChild(await T(v, o.strong ? 'Label M' : 'Label S', o.c || 'ink')); return r; }
async function bullets(p, items, ic = 'check') { const c = col(p, 12, { name: 'List' }); for (const it of items) { const r = row(c, 12, { cross: 'MIN' }); r.appendChild(icon(ic, 'green-700', 18)); await para(r, it, 'Body S', 'ink-2'); } return c; }
async function iconCard(p, ic, title, body, o = {}) {
  const c = card(p, { gap: 14, name: 'Feature/' + title }); const b = AL('HORIZONTAL', { p: 12, bg: 'green-100', radius: 'md' }); b.appendChild(icon(ic, 'green-700', 22)); c.appendChild(b);
  c.appendChild(await T(title, 'Display S', 'green-900')); await para(c, body, 'Body S', 'ink-2'); if (o.link) c.appendChild(btn(o.link, 'Link')); return c;
}
async function pill(p, text, tone = 'green') {
  const map = { green: ['green-100', 'green-700'], gold: ['marigold-100', 'marigold'], red: ['terracotta-100', 'terracotta'], grey: ['surface-alt', 'ink-2'] };
  const b = AL('HORIZONTAL', { px: 10, py: 4, bg: map[tone][0], radius: 'pill', name: 'Badge' }); b.appendChild(await T(text, 'Label S', map[tone][1])); p.appendChild(b); return b;
}
async function splitHero(f, o) {
  const hero = block(f, { name: 'Hero', py: 56, gap: 32 }); if (o.crumbs) await crumbs(hero, o.crumbs);
  const top = row(hero, 64, { cross: 'CENTER', name: 'Hero row' }); const L = col(top, 22, { name: 'Copy' });
  await eyebrow(L, o.eyebrow);
  L.appendChild(await T(o.title, o.size || 'Display L', 'green-900', { w: 520, ital: o.ital }));
  if (o.nep) L.appendChild(await T(o.nep, 'Nepali', 'ink'));
  L.appendChild(await T(o.body, 'Body L', 'ink-2', { w: 480 }));
  if (o.search) await search(L, o.search, 480);
  if (o.actions) { const a = row(L, 16, { cross: 'CENTER' }); o.actions.forEach(([l, s]) => a.appendChild(btn(l, s || 'Primary'))); }
  const R = col(top, 10, { w: o.imgW || 560, name: 'Photo' }); R.appendChild(pic(o.imgW || 560, o.imgH || 400, o.img, 'md', 'Photo', o.crop));
  if (o.caption) R.appendChild(await T(o.caption, 'Caption', 'muted'));
  return hero;
}
async function textHero(f, o) {
  const h = block(f, { name: 'Hero', py: o.py || 64, gap: 20, bg: o.bg }); if (o.crumbs) await crumbs(h, o.crumbs);
  await eyebrow(h, o.eyebrow); h.appendChild(await T(o.title, o.size || 'Display L', 'green-900', { w: o.w || 760, ital: o.ital }));
  if (o.nep) h.appendChild(await T(o.nep, 'Nepali', 'ink'));
  if (o.body) h.appendChild(await T(o.body, 'Body L', 'ink-2', { w: 640 }));
  return h;
}
const footer = f => add(f, C.footer.createInstance(), { fw: true });
async function sectionHead(p, e, t, b, link) { const r = row(p, 24, { cross: 'MAX', main: 'SPACE_BETWEEN', name: 'Section head' }); heading(r, e, t, b); if (link) r.appendChild(btn(link, 'Link')); return r; }
async function mapArt(p, w, h, pins = 5, sel = 2, labels) {
  const fr = figma.createFrame(); fr.name = 'Map'; fr.resize(w, h); fill(fr, 'surface-alt'); rad(fr, 'lg'); fr.clipsContent = true; p.appendChild(fr);
  const roads = figma.createNodeFromSvg(`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M${-0.05*w} ${0.7*h} C${0.2*w} ${0.6*h} ${0.35*w} ${0.8*h} ${0.55*w} ${0.62*h} S${0.85*w} ${0.4*h} ${1.05*w} ${0.48*h}" stroke="#BFD4DC" stroke-width="10"/><path d="M${0.1*w} 0 L${0.3*w} ${0.4*h} L${0.28*w} ${h}" stroke="#FFFFFF" stroke-width="5"/><path d="M0 ${0.3*h} L${0.45*w} ${0.35*h} L${w} ${0.22*h}" stroke="#FFFFFF" stroke-width="5"/><path d="M${0.6*w} 0 L${0.58*w} ${0.5*h} L${0.75*w} ${h}" stroke="#FFFFFF" stroke-width="3"/></svg>`);
  roads.name = 'Roads & river'; fr.appendChild(roads); roads.x = 0; roads.y = 0;
  const spots = [[0.22, 0.3], [0.48, 0.38], [0.36, 0.58], [0.7, 0.28], [0.62, 0.7], [0.82, 0.55], [0.15, 0.72]];
  const prices = ['Rs 5,500', 'Rs 4,200', 'Rs 3,800', 'Rs 2,900', 'Rs 6,800', 'Rs 3,200', 'Rs 4,500'];
  for (let i = 0; i < pins; i++) {
    const [x, y] = spots[i]; const pinN = AL('HORIZONTAL', { px: 10, py: 6, radius: 'pill', bg: i === sel ? 'green-900' : 'surface', name: 'Pin' });
    if (i !== sel) stroke(pinN, 'line'); fr.appendChild(pinN); pinN.x = x * w; pinN.y = y * h;
    pinN.appendChild(await T((labels && labels[i]) || prices[i], 'Label S', i === sel ? 'on-green' : 'ink'));
  }
  return fr;
}
async function finishPins(fr) { }
async function table(p, headers, rows, widths, statusCol) {
  const t = col(p, 0, { name: 'Table', bg: 'surface', radius: 'lg', stroke: 'line' }); t.clipsContent = true;
  const mk = async (cells, head) => {
    const r = AL('HORIZONTAL', { px: 24, py: head ? 14 : 18, cross: 'CENTER', name: head ? 'Header' : 'Row', bg: head ? 'surface-alt' : null }); add(t, r, { fw: true });
    if (!head) stroke(r, 'line', 1, 't');
    for (let i = 0; i < cells.length; i++) {
      const cell = AL('HORIZONTAL', { name: 'Cell' }); r.appendChild(cell); cell.resize(widths[i], 20); cell.primaryAxisSizingMode = 'FIXED'; cell.counterAxisSizingMode = 'AUTO';
      if (!head && i === statusCol) { const tone = /Confirm|Paid|Done|Active|Published/.test(cells[i]) ? 'green' : /Pend|Review|Wait/.test(cells[i]) ? 'gold' : /Cancel|Flag|Fail/.test(cells[i]) ? 'red' : 'grey'; await pill(cell, cells[i], tone); }
      else cell.appendChild(await T(cells[i], head ? 'Eyebrow' : (i === 0 ? 'Label S' : 'Body S'), head ? 'muted' : (i === 0 ? 'ink' : 'ink-2')));
    }
  };
  await mk(headers, true); for (const r of rows) await mk(r, false); return t;
}
async function accordion(p, items, open = 0) {
  const c = col(p, 0, { name: 'Accordion' });
  for (let i = 0; i < items.length; i++) {
    const it = col(c, 12, { name: 'Item' }); it.paddingTop = it.paddingBottom = 22; stroke(it, 'line', 1, 'b');
    const h = row(it, 16, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); h.appendChild(await T(items[i][0], 'Label M', i === open ? 'green-900' : 'ink')); h.appendChild(icon(i === open ? 'minus' : 'plus', i === open ? 'green-700' : 'ink-2', 20));
    if (i === open) await para(it, items[i][1], 'Body M', 'ink-2');
  }
  return c;
}
async function steps(p, labels, active) {
  const r = row(p, 0, { name: 'Stepper', cross: 'CENTER' });
  for (let i = 0; i < labels.length; i++) {
    const s = AL('HORIZONTAL', { gap: 12, cross: 'CENTER', py: 16, name: 'Step ' + (i + 1) }); add(r, s, { fw: true });
    stroke(s, i <= active ? 'green-700' : 'line', i <= active ? 2 : 1, 't');
    const dot = AL('HORIZONTAL', { main: 'CENTER', cross: 'CENTER', radius: 'pill', bg: i < active ? 'green-700' : (i === active ? 'green-900' : 'surface') }); dot.resize(28, 28); dot.primaryAxisSizingMode = 'FIXED'; dot.counterAxisSizingMode = 'FIXED';
    if (i > active) stroke(dot, 'line');
    if (i < active) dot.appendChild(icon('check', 'on-green', 14)); else dot.appendChild(await T(String(i + 1), 'Label S', i === active ? 'on-green' : 'muted'));
    s.appendChild(dot); s.appendChild(await T(labels[i], 'Label S', i <= active ? 'ink' : 'muted'));
  }
  return r;
}
async function avatarRow(p, hash, name, sub, size = 40) {
  const r = AL('HORIZONTAL', { gap: 12, cross: 'CENTER', name: 'Person' }); const a = figma.createEllipse(); a.resize(size, size); IMG(a, hash); r.appendChild(a);
  const t = AL('VERTICAL', { gap: 2 }); t.appendChild(await T(name, 'Label S', 'ink')); t.appendChild(await T(sub, 'Caption', 'muted')); r.appendChild(t); p.appendChild(r); return r;
}
const grid = (p, n, perRow = 3, gap = 24) => { const rows = []; for (let i = 0; i < Math.ceil(n / perRow); i++) rows.push(row(p, gap, { name: 'Grid row' })); return i => rows[Math.floor(i / perRow)]; };
async function ctaBand(f, title, ital, body, primary, secondary) {
  const b = block(f, { name: 'CTA', py: 48 });
  const pan = AL('HORIZONTAL', { name: 'Panel', p: 48, gap: 40, bg: 'green-900', cross: 'CENTER', main: 'SPACE_BETWEEN', radius: 'lg' }); add(b, pan, { fw: true });
  const l = col(pan, 12, { w: 640 }); l.appendChild(await T(title, 'Display M', 'on-green', { w: 640, ital })); l.appendChild(await T(body, 'Body M', 'on-green', { w: 560, op: 0.8 }));
  const r = AL('HORIZONTAL', { gap: 12, cross: 'CENTER' }); pan.appendChild(r);
  const b1 = btn(primary, 'Primary'); fill(b1, 'bg'); b1.findAll(x => x.type === 'TEXT').forEach(t => fill(t, 'green-900')); b1.findAll(x => x.type === 'VECTOR').forEach(v => v.strokes = [P('green-900')]); r.appendChild(b1);
  if (secondary) { const b2 = btn(secondary, 'Secondary', false); b2.strokes = [P('on-green')]; b2.findAll(x => x.type === 'TEXT').forEach(t => fill(t, 'on-green')); r.appendChild(b2); }
}
async function articleBody(p, sections) {
  for (const [h, ps] of sections) { if (h) p.appendChild(await T(h, 'Display S', 'green-900')); for (const t of ps) await para(p, t, 'Body M', 'ink-2'); }
}

// ================= PAGES =================


const PAGES = [];
const page = (name, fn) => PAGES.push([name, fn]);
const ORDER = ["Explore Surkhet", "Stays", "Stays Map", "Stay Details", "Food", "Food Details", "Destinations", "Destination Guide", "Experiences", "Itineraries", "Trip Planner", "AI Trip Planner", "Routes & Cost", "Consulting", "Consultant Detail", "Training", "Course Detail", "Blog", "Blog Post", "About", "Partner", "Contact", "FAQ", "Privacy", "Terms", "Login", "Dashboard", "404"];
async function legal(f, title, updated, secs) {
  await textHero(f, { crumbs: ['Home', title], eyebrow: 'Last updated ' + updated, title, py: 56 });
  const b = block(f, { name: 'Legal', dir: 'HORIZONTAL', gap: 72, py: 24 }); b.counterAxisAlignItems = 'MIN';
  const toc = col(b, 10, { w: 240, name: 'On this page' }); toc.appendChild(await T('On this page', 'Eyebrow', 'muted')); for (let i = 0; i < secs.length; i++) toc.appendChild(await T(secs[i][0], 'Label S', i === 0 ? 'green-900' : 'ink-2'));
  const a = col(b, 18, { w: 720 }); for (const [h, t] of secs) { a.appendChild(await T(h, 'Display S', 'green-900')); await para(a, t, 'Body M', 'ink-2'); }
  const s = block(f, { name: 'Spacer', py: 32 }); footer(f);
}
page('Trip Planner', async (f) => {
  await textHero(f, { eyebrow: 'Trip planner', title: 'Plan your Surkhet trip in four steps.', ital: 'four steps.', body: 'Your answers are saved as you go. You can change anything before you send it.', py: 48 });
  const b = block(f, { name: 'Planner', py: 16, gap: 32 }); await steps(b, ['Dates', 'Budget & pace', 'Interests', 'Review'], 1);
  const r = row(b, 32, { name: 'Body' }); r.counterAxisAlignItems = 'MIN';
  const L = card(r, { gap: 24, p: 36, name: 'Form' }); L.appendChild(await T('What budget feels right?', 'Display M', 'green-900')); await para(L, 'Per person, per day, including stay and food. Travel to Surkhet is added later.', 'Body S', 'ink-2');
  const opts = row(L, 16); for (const [n, p, d, sel] of [['Simple', 'Rs 2–3k', 'Homestays and local food', false], ['Comfortable', 'Rs 4–6k', 'Good hotels, some guided trips', true], ['Special', 'Rs 8k+', 'Best rooms, private guides', false]]) { const o = card(opts, { gap: 8, p: 20, bg: sel ? 'green-100' : 'surface' }); if (sel) { o.strokes = [P('green-700')]; o.strokeWeight = 2; } o.appendChild(await T(n, 'Label M', sel ? 'green-900' : 'ink')); o.appendChild(await T(p, 'Display S', 'green-900')); await para(o, d, 'Caption', 'ink-2'); }
  L.appendChild(await T('Pace', 'Label M', 'ink')); await chips(L, ['Slow', 'Balanced', 'Packed'], 1);
  const nav = row(L, 12, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); nav.paddingTop = 8; nav.appendChild(btn('Back', 'Link', false)); nav.appendChild(btn('Continue to interests', 'Primary'));
  const R = card(r, { w: 340, gap: 14, bg: 'surface-alt', stroke: false, name: 'Summary' }); R.appendChild(await T('Your trip so far', 'Display S', 'green-900'));
  await kv(R, 'Dates', '14–17 Dec · 3 nights'); await kv(R, 'Travellers', '2 adults'); await kv(R, 'Budget', 'Comfortable'); await kv(R, 'Pace', 'Balanced'); divider(R); await kv(R, 'Estimated total', 'Rs 31,000', { strong: true, c: 'green-900' }); await para(R, 'Estimate only. Final prices come from hosts.', 'Caption', 'muted');
  footer(f);
});

page('AI Trip Planner', async (f) => {
  await textHero(f, { eyebrow: 'AI trip planner · Beta', title: 'Describe your trip. We draft the plan.', ital: 'We draft the plan.', body: 'Write it the way you would tell a friend. You can edit every stop before saving.', py: 48 });
  const b = block(f, { name: 'Planner', dir: 'HORIZONTAL', gap: 32, py: 16 }); b.counterAxisAlignItems = 'MIN';
  const L = card(b, { w: 440, gap: 18, p: 28, name: 'Prompt' }); L.appendChild(await T('Your request', 'Label M', 'ink'));
  const ta = AL('VERTICAL', { p: 16, bg: 'bg', radius: 'md', stroke: 'line', name: 'Textarea' }); add(L, ta, { fw: true }); ta.resize(ta.width, 150); ta.primaryAxisSizingMode = 'FIXED'; await para(ta, '3 days in Surkhet with my parents in December. Easy walks, vegetarian food, one cultural evening. Mid budget.', 'Body M', 'ink');
  L.appendChild(await T('Try one of these', 'Caption', 'muted')); const s1 = row(L, 8); s1.layoutWrap = 'WRAP'; s1.counterAxisSpacing = 8; for (const l of ['Weekend for two', 'Rafting + homestay', 'Rara in a week', 'Family-friendly']) s1.appendChild(chip(l));
  const g = btn('Draft my plan', 'Primary'); add(L, g, { fw: true }); g.primaryAxisAlignItems = 'CENTER';
  const R = card(b, { gap: 20, p: 32, name: 'Result' }); const rh = row(R, 12, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); const rl = AL('HORIZONTAL', { gap: 10, cross: 'CENTER' }); rl.appendChild(icon('sparkle', 'marigold', 20)); rl.appendChild(await T('Draft: Gentle Surkhet, 3 days', 'Display S', 'green-900')); rh.appendChild(rl); await pill(rh, 'Rs 28,400 est.', 'gold');
  const days = [['Day 1', [['14:00', 'Check in, Valley View Resort'], ['16:30', 'Bulbule Taal walk and boat'], ['19:00', 'Thakali dinner, Birendranagar']]], ['Day 2', [['07:00', 'Kakrebihar sunrise (easy paths)'], ['12:30', 'Lunch at a homestay'], ['18:00', 'Tharu cultural evening']]], ['Day 3', [['08:00', 'Deuti Bajai temple'], ['11:00', 'Market and sel roti'], ['14:00', 'Airport, 25 min']]]];
  for (const [d, items] of days) { const dc = col(R, 10); dc.appendChild(await T(d, 'Eyebrow', 'marigold')); for (const [tm, x] of items) { const r = row(dc, 16, { cross: 'CENTER' }); const tt = await T(tm, 'Label S', 'green-700'); r.appendChild(tt); tt.resize(48, tt.height); r.appendChild(await T(x, 'Body M', 'ink')); } }
  const note = AL('HORIZONTAL', { gap: 10, p: 14, bg: 'marigold-100', radius: 'md', cross: 'CENTER' }); add(R, note, { fw: true }); note.appendChild(icon('shield', 'marigold', 18)); await para(note, 'AI suggestions can be wrong. Check opening times with hosts before you travel.', 'Caption', 'ink');
  const act = row(R, 12); act.appendChild(btn('Save to my trips', 'Primary')); act.appendChild(btn('Edit in planner', 'Secondary', false)); act.appendChild(btn('Regenerate', 'Link', false));
  footer(f);
});

page('Routes & Cost', async (f) => {
  await textHero(f, { eyebrow: 'Routes & cost', title: 'Getting to Surkhet, priced honestly.', ital: 'priced honestly.', body: 'Compare flights, buses and jeeps with typical 2026 fares and travel times.', py: 48 });
  const b = block(f, { name: 'Calculator', py: 16, gap: 24 });
  const c = card(b, { gap: 20, p: 28, name: 'Route form' }); const r = row(c, 16, { cross: 'MAX' }); input(r, 'From', 'Kathmandu'); input(r, 'To', 'Birendranagar, Surkhet'); input(r, 'Travellers', '2'); const go = btn('Compare routes'); r.appendChild(go);
  await chips(c, ['All modes', 'Flight', 'Tourist bus', 'Night bus', 'Private jeep'], 0);
  await table(b, ['Mode', 'Time', 'Cost per person', 'Departures', 'Comfort'], [['Flight (Buddha, Yeti)', '1 h', 'Rs 9,500–12,000', 'Daily · 3 flights', 'Best'], ['Tourist bus', '13–14 h', 'Rs 2,200', 'Daily · 06:30', 'Good'], ['Night bus', '15 h', 'Rs 1,800', 'Daily · 16:00', 'Basic'], ['Private jeep', '12 h', 'Rs 28,000 per jeep', 'On request', 'Good']], [300, 140, 240, 220, 180], 4);
  const tips = block(f, { name: 'Tips', py: 48 }); heading(tips, 'Local tips', 'Before you book', null); const tr = row(tips, 24);
  await iconCard(tr, 'cal', 'Book flights early', 'Dashain and Tihar flights sell out weeks ahead.'); await iconCard(tr, 'bus', 'Pick a day bus', 'Daylight roads are safer and the views are better.'); await iconCard(tr, 'wallet', 'Carry cash', 'Bus counters and taxis rarely take cards.');
  footer(f);
});

page('Consulting', async (f) => {
  await splitHero(f, { eyebrow: 'For hosts and businesses', title: 'Grow tourism in Karnali with people who know it.', ital: 'people who know it.', body: 'One-to-one advice on pricing, listings, hospitality and marketing for homestays, hotels and guides.', img: H.guide, actions: [['Book a free call'], ['See services', 'Secondary']] });
  const s = block(f, { name: 'Services', bg: 'surface' }); heading(s, 'What we help with', 'Three services', null); const r = row(s, 24);
  await iconCard(r, 'wallet', 'Pricing & revenue', 'Set fair seasonal prices and fill quiet months.', { link: 'From Rs 2,500 / session' }); await iconCard(r, 'users', 'Hospitality training', 'Guest care, hygiene and English for your team.', { link: 'From Rs 6,000 / day' }); await iconCard(r, 'sparkle', 'Listing & marketing', 'Photos, descriptions and reviews that convert.', { link: 'From Rs 3,500' });
  const c = block(f, { name: 'Consultants' }); await sectionHead(c, 'Our consultants', 'Local experts', 'Vetted by Pahuna. Every session has a written summary.', 'View all 12');
  const g = row(c, 24); for (const [n, role, tag, p, hs] of [['Sita Thapa', 'Hospitality · 12 yrs', '4.9 · 46 sessions', 'Rs 2,500', H.avatar], ['Ramesh K.C.', 'Tourism marketing', '4.8 · 31 sessions', 'Rs 3,000', H.guide], ['Maya Rokaya', 'Homestay operations', '5.0 · 22 sessions', 'Rs 2,000', H.avatar]]) await stay(g, n, role, tag, p, hs, { unit: ' / hour', cta: 'View profile →' });
  footer(f);
});

page('Consultant Detail', async (f) => {
  const h = block(f, { name: 'Profile header', py: 48, gap: 24 }); await crumbs(h, ['Home', 'Consulting', 'Sita Thapa']);
  const r = row(h, 32, { cross: 'CENTER' }); const a = figma.createEllipse(); a.resize(128, 128); IMG(a, H.avatar); r.appendChild(a);
  const t = col(r, 10); await eyebrow(t, 'Hospitality consultant · Birendranagar'); t.appendChild(await T('Sita Thapa', 'Display L', 'green-900')); const m = row(t, 8); await pill(m, '★ 4.9 · 46 sessions', 'gold'); await pill(m, 'Nepali · English', 'grey'); await pill(m, 'Verified', 'green');
  const body = block(f, { name: 'Body', dir: 'HORIZONTAL', gap: 64, py: 24 }); body.counterAxisAlignItems = 'MIN';
  const L = col(body, 28); await articleBody(L, [['About', ['Twelve years running front-of-house in Pokhara and Surkhet. Sita helps small hotels and homestays welcome guests well, with simple checklists and training your staff will actually use.']]]);
  L.appendChild(await T('Services', 'Display S', 'green-900'));
  for (const [n, d, p] of [['Guest experience audit', 'Visit + written report, 1 day', 'Rs 6,000'], ['Staff training session', '3 hours, up to 10 people', 'Rs 4,500'], ['Video call advice', '60 minutes', 'Rs 2,500']]) { const s = AL('HORIZONTAL', { p: 20, bg: 'surface', radius: 'lg', stroke: 'line', main: 'SPACE_BETWEEN', cross: 'CENTER' }); add(L, s, { fw: true }); const st = col(s, 4); st.appendChild(await T(n, 'Label M', 'ink')); st.appendChild(await T(d, 'Caption', 'ink-2')); s.appendChild(await T(p, 'Label M', 'green-900')); }
  L.appendChild(await T('What hosts say', 'Display S', 'green-900'));
  for (const [q, w] of [['“Our reviews went from 4.1 to 4.7 in three months.”', 'Bulbule Heritage Inn'], ['“Practical, kind and very clear.”', 'Gutu Hill Lodge']]) { const q1 = card(L, { gap: 10 }); q1.appendChild(await T(q, 'Display S', 'green-900', { w: 600 })); q1.appendChild(await T(w, 'Caption', 'muted')); }
  const R = card(body, { w: 360, gap: 16, name: 'Book session' }); R.appendChild(await T('Book a session', 'Display S', 'green-900')); input(R, 'Service', 'Video call advice'); input(R, 'Preferred date', 'Mon, 22 Dec'); await chips(R, ['10:00', '14:00', '16:30'], 1);
  divider(R); await kv(R, 'Total', 'Rs 2,500', { strong: true, c: 'green-900' }); const bb = btn('Request booking'); add(R, bb, { fw: true }); bb.primaryAxisAlignItems = 'CENTER'; await para(R, 'Free to cancel up to 24 hours before.', 'Caption', 'muted');
  footer(f);
});

page('Training', async (f) => {
  await splitHero(f, { eyebrow: 'Pahuna Academy', title: 'Skills for Karnali’s hosts and guides.', ital: 'hosts and guides.', body: 'Short, practical courses in Nepali and English. Learn on your phone, get a certificate.', img: H.tharu, search: 'Search courses' });
  const g = block(f, { name: 'Courses', gap: 24 }); await chips(g, ['All courses', 'Hospitality', 'Guiding', 'Food safety', 'Digital', 'Free'], 0);
  const at = grid(g, 6); const cs = [['Himalayan Hospitality Essentials', 'Hospitality · 6 weeks', '4.9 · 312 learners', 'Rs 4,000', H.valley], ['Safe River Guiding', 'Guiding · 4 weeks', '4.8 · 96 learners', 'Rs 6,500', H.raft], ['Food Safety for Homestays', 'Food safety · 2 weeks', '4.7 · 180 learners', 'Free', H.d5], ['Photographing Your Stay', 'Digital · 1 week', '4.8 · 140 learners', 'Rs 1,500', H.g1], ['Cultural Storytelling', 'Guiding · 3 weeks', '4.9 · 58 learners', 'Rs 2,500', H.tharu], ['English for Hosts', 'Hospitality · 8 weeks', '4.6 · 220 learners', 'Rs 3,000', H.tea]];
  for (let i = 0; i < 6; i++) await stay(at(i), ...cs[i], { unit: '', cta: 'View course →' });
  footer(f);
});

page('Course Detail', async (f) => {
  const h = block(f, { name: 'Header', py: 48, gap: 18, bg: 'surface-alt' }); await crumbs(h, ['Home', 'Training', 'Himalayan Hospitality Essentials']);
  await eyebrow(h, 'Hospitality · Beginner · Nepali & English'); h.appendChild(await T('Himalayan Hospitality Essentials', 'Display L', 'green-900', { w: 760, ital: 'Essentials' }));
  h.appendChild(await T('Welcome guests the Karnali way: warm, clean, well-organised. Built with Surkhet hosts.', 'Body L', 'ink-2', { w: 640 }));
  const m = row(h, 8); await pill(m, '★ 4.9 · 312 learners', 'gold'); await pill(m, '6 weeks · 2 h/week', 'grey'); await pill(m, 'Certificate', 'green');
  const body = block(f, { name: 'Body', dir: 'HORIZONTAL', gap: 64, py: 48 }); body.counterAxisAlignItems = 'MIN';
  const L = col(body, 24); L.appendChild(await T('What you will learn', 'Display M', 'green-900'));
  await bullets(L, ['Greeting, check-in and check-out that guests remember', 'Room cleaning standards and simple checklists', 'Handling complaints calmly', 'Pricing basics and getting good reviews']);
  L.appendChild(await T('Curriculum', 'Display M', 'green-900'));
  const mods = [['01', 'The Pahuna welcome', '4 lessons · 45 min'], ['02', 'Rooms that feel cared for', '5 lessons · 60 min'], ['03', 'Food and hygiene', '4 lessons · 50 min'], ['04', 'When things go wrong', '3 lessons · 40 min'], ['05', 'Reviews and repeat guests', '4 lessons · 45 min']];
  const mc = col(L, 0, { bg: 'surface', radius: 'lg', stroke: 'line' }); mc.clipsContent = true;
  for (let i = 0; i < mods.length; i++) { const r = AL('HORIZONTAL', { px: 24, py: 18, gap: 20, cross: 'CENTER' }); add(mc, r, { fw: true }); if (i) stroke(r, 'line', 1, 't'); r.appendChild(await T(mods[i][0], 'Display S', 'marigold')); const t = col(r, 2); t.appendChild(await T(mods[i][1], 'Label M', 'ink')); t.appendChild(await T(mods[i][2], 'Caption', 'muted')); r.appendChild(icon('chev', 'ink-2', 18)); }
  const R = col(body, 16, { w: 360 }); R.appendChild(pic(360, 200, H.valley, 'lg'));
  const c = card(R, { gap: 14 }); const pr = AL('HORIZONTAL', { gap: 8, cross: 'BASELINE' }); pr.appendChild(await T('Rs 4,000', 'Display M', 'green-900')); pr.appendChild(await T('one-time', 'Body S', 'muted')); c.appendChild(pr);
  const en = btn('Enrol now'); add(c, en, { fw: true }); en.primaryAxisAlignItems = 'CENTER'; const pv = btn('Preview first lesson', 'Secondary', false); add(c, pv, { fw: true }); pv.primaryAxisAlignItems = 'CENTER';
  await bullets(c, ['24 video lessons', 'Printable checklists', 'Certificate on completion', '7-day refund']);
  footer(f);
});

page('Blog', async (f) => {
  await textHero(f, { eyebrow: 'Travel guides & tips', title: 'Stories from Karnali.', ital: 'Karnali.', body: 'Guides, seasonal tips and people we met on the road.', py: 56 });
  const fe = block(f, { name: 'Featured', py: 8 }); const c = AL('HORIZONTAL', { gap: 48, cross: 'CENTER', name: 'Featured post' }); add(fe, c, { fw: true });
  c.appendChild(pic(660, 400, H.flags, 'lg')); const t = col(c, 14); await pill(t, 'Featured guide', 'gold'); t.appendChild(await T('The ultimate guide to Surkhet', 'Display L', 'green-900', { w: 440 })); await para(t, 'Where to stay, what to eat and how to spend three perfect days in the valley.', 'Body L', 'ink-2'); await avatarRow(t, H.avatar, 'Aarav Sharma', '12 min read · Nov 2026'); t.appendChild(btn('Read the guide', 'Link'));
  const g = block(f, { name: 'Posts', gap: 24 }); await chips(g, ['All', 'Guides', 'Food', 'Culture', 'Adventure', 'Tips'], 0);
  const at = grid(g, 6); const ps = [['Culture', 'The warmth of a Surkhet morning', 'Tea by the Bheri and what locals mean by pahuna.', '6 min read', H.tea], ['Guide', 'Meeting the guardians of Karnali', 'River guides on safety, seasons and respect.', '8 min read', H.guide], ['Tips', 'Hidden trails of the far west', 'Quiet ridges where you walk alone.', '5 min read', H.flags], ['Food', 'A dal-bhat map of Birendranagar', 'Seven sets worth the queue.', '4 min read', H.d5], ['Adventure', 'Rafting season, explained', 'When the Karnali is friendly and when it is not.', '7 min read', H.raft], ['Culture', 'Dancing with the Tharu', 'An evening in a village near Surkhet.', '6 min read', H.tharu]];
  for (let i = 0; i < 6; i++) story(at(i), ...ps[i]);
  footer(f);
});

page('Blog Post', async (f) => {
  const h = block(f, { name: 'Header', py: 48, gap: 20, cross: 'CENTER' }); const hc = col(h, 18, { w: 760 }); await crumbs(hc, ['Home', 'Blog', 'Guides']);
  await pill(hc, 'Guide', 'gold'); hc.appendChild(await T('The ultimate guide to Surkhet', 'Display XL', 'green-900', { w: 760, ital: 'Surkhet' })); await para(hc, 'Where to stay, what to eat and how to spend three perfect days in the valley.', 'Body L', 'ink-2'); await avatarRow(hc, H.avatar, 'Aarav Sharma', 'Local writer · 12 min read · 18 Nov 2026');
  const im = pic(1152, 520, H.flags, 'lg'); add(h, im, { fw: true });
  const b = block(f, { name: 'Article', py: 24, cross: 'CENTER' }); const a = col(b, 18, { w: 720 });
  await articleBody(a, [[null, ['Surkhet is where most journeys into Karnali begin, and too many travellers rush through it. Give the valley three days and it pays you back with quiet lakes, old stones and very good food.']], ['Day one: the valley floor', ['Land in the morning, check in, and walk to Bulbule Taal for the late afternoon. Stay for the sunset over the water, then eat dal-bhat in Birendranagar Chowk.']]]);
  const q = AL('VERTICAL', { px: 28, py: 8, name: 'Pull quote' }); stroke(q, 'marigold', 3, 'l'); add(a, q, { fw: true }); await para(q, '“In Karnali a guest is called pahuna, and a pahuna is never sent away hungry.”', 'Display M', 'green-900');
  await articleBody(a, [['Day two: Kakrebihar and a Tharu evening', ['Go to Kakrebihar at sunrise, rest at midday, and spend the evening with a Tharu family for dinner and the stick dance.']], ['Day three: temples and the market', ['Visit Deuti Bajai, then wander the morning market for sel roti before your flight.']]]);
  const r = block(f, { name: 'Related', bg: 'surface' }); heading(r, 'Keep reading', 'Related stories', null); const g = row(r, 24); story(g, 'Food', 'A dal-bhat map of Birendranagar', 'Seven sets worth the queue.', '4 min read', H.d5); story(g, 'Culture', 'Dancing with the Tharu', 'An evening in a village near Surkhet.', '6 min read', H.tharu); story(g, 'Adventure', 'Rafting season, explained', 'When the Karnali is friendly.', '7 min read', H.raft);
  footer(f);
});

page('About', async (f) => {
  await splitHero(f, { eyebrow: 'Our mission', title: 'Every traveller a guest. Every host a partner.', ital: 'a partner.', nep: 'अतिथि देवो भव', body: 'Pahuna started in Birendranagar to bring fair, well-informed travel to Karnali, with the money staying in local hands.', img: H.mountain2 });
  const s = block(f, { name: 'Numbers', dir: 'HORIZONTAL', bg: 'surface-alt', py: 48, main: 'SPACE_BETWEEN' });
  for (const [v, l] of [['48', 'local stays listed'], ['92%', 'of booking value to hosts'], ['1,200+', 'travellers hosted'], ['2024', 'founded in Surkhet']]) { const c = AL('VERTICAL', { gap: 4 }); c.appendChild(await T(v, 'Stat', 'green-900')); c.appendChild(await T(l, 'Body S', 'ink-2')); s.appendChild(c); }
  const v = block(f, { name: 'Values' }); heading(v, 'What we believe', 'Our values', null); const vr = row(v, 24);
  await iconCard(vr, 'leaf', 'Local first', 'Hosts set their own prices and keep most of what guests pay.'); await iconCard(vr, 'shield', 'Honest information', 'Real prices, real travel times, checked in person.'); await iconCard(vr, 'users', 'Respectful travel', 'Culture shared on the community’s terms.');
  const t = block(f, { name: 'Team', bg: 'surface' }); heading(t, 'The people', 'Team in Birendranagar', null); const tr = row(t, 24);
  for (const [n, r] of [['Sushant Dhakal', 'Founder & product'], ['Sita Thapa', 'Hospitality lead'], ['Ramesh K.C.', 'Partnerships'], ['Maya Rokaya', 'Community & content']]) { const c = col(tr, 12); c.appendChild(pic(264, 280, H.avatar, 'lg')); c.appendChild(await T(n, 'Display S', 'green-900')); c.appendChild(await T(r, 'Body S', 'ink-2')); }
  await ctaBand(f, 'Host travellers with Pahuna', 'with Pahuna', 'List your stay, experience or restaurant. Free to join.', 'Become a partner', 'Contact us');
  footer(f);
});

// ================= RUN =================
async function main() {
  const pg = figma.root.children.find(p => p.id === IDS.webPage);
  if (!pg) throw new Error('Web page not found (id ' + IDS.webPage + '). Run this plugin in the Pahuna file.');
  await figma.setCurrentPageAsync(pg);
  for (const v of await figma.variables.getLocalVariablesAsync()) V[v.name] = v;
  for (const s of await figma.getLocalTextStylesAsync()) S[s.name.replace('Pahuna/', '')] = s;
  if (!V['color/bg'] || !S['Display L']) throw new Error('Pahuna variables/text styles missing.');
  for (const fn of [['Cormorant Garamond', 'Medium'], ['Cormorant Garamond', 'SemiBold'], ['Cormorant Garamond', 'Medium Italic'], ['Plus Jakarta Sans', 'Regular'], ['Plus Jakarta Sans', 'Medium'], ['Plus Jakarta Sans', 'SemiBold'], ['Plus Jakarta Sans', 'Bold'], ['Mukta', 'SemiBold'], ['Inter', 'Regular']]) await figma.loadFontAsync({ family: fn[0], style: fn[1] });
  for (const [k, id] of Object.entries(IDS)) { if (k === 'webPage' || k === 'hifiSection') continue; C[k] = await figma.getNodeByIdAsync(id); if (!C[k]) throw new Error('Component missing: ' + k + ' (' + id + ')'); }
  SEC = await figma.getNodeByIdAsync(IDS.hifiSection);
  if (!SEC) throw new Error('Hi-fi section missing (' + IDS.hifiSection + ')');

  // Fix: Section heading component was fixed at 10px tall -> make it hug, and re-hug Home's headings
  C.heading.primaryAxisSizingMode = 'AUTO';
  for (const inst of pg.findAll(n => n.type === 'INSTANCE' && n.mainComponent && n.mainComponent.id === IDS.heading)) { try { inst.layoutSizingVertical = 'HUG'; } catch (e) { } }

  const failed = [];
  for (let i = 0; i < PAGES.length; i++) {
    const [name, fn] = PAGES[i];
    
    try { const f = await newPage(name, ORDER.indexOf(name) + 1, navFor(name), (name === 'Login' || name === 'Dashboard') ? { noNav: true, dir: 'HORIZONTAL' } : {}); await fn(f); }
    catch (e) { failed.push(name + ': ' + (e && e.message)); console.error(name, e); }
  }
  // grow the section to fit
  let maxX = 0, maxY = 0; for (const c of SEC.children) { maxX = Math.max(maxX, c.x + c.width); maxY = Math.max(maxY, c.y + c.height); }
  SEC.resizeWithoutConstraints(maxX + 80, maxY + 200);
  return failed;
}
function navFor(n) {
  if (/Stay/.test(n)) return 'Stays'; if (/Food/.test(n)) return 'Food'; if (/Destination/.test(n)) return 'Destinations'; if (/Experience/.test(n)) return 'Experiences';
  if (/Trip|Itiner|Routes/.test(n)) return 'Plan a trip'; if (/Training|Course|Consult|Blog/.test(n)) return 'Learn'; if (/Explore/.test(n)) return 'Explore'; return null;
}

return await main();
