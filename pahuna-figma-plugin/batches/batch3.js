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
page('Partner', async (f) => {
  await splitHero(f, { eyebrow: 'Partner with Pahuna', title: 'List your stay in Karnali.', ital: 'in Karnali.', body: 'Free to join. We visit, photograph and verify your place, then send you guests.', img: H.inn, actions: [['Start application']] });
  const b = block(f, { name: 'Benefits', bg: 'surface' }); heading(b, 'Why hosts join', 'What you get', null); const r = row(b, 24);
  await iconCard(r, 'wallet', 'Keep 92%', 'A small 8% fee only when a guest stays.'); await iconCard(r, 'sparkle', 'Free photos', 'Our team photographs your place on the verification visit.'); await iconCard(r, 'book', 'Free training', 'Access to Pahuna Academy courses.');
  const fm = block(f, { name: 'Application', dir: 'HORIZONTAL', gap: 64 }); fm.counterAxisAlignItems = 'MIN';
  const L = col(fm, 20, { w: 400 }); heading(L, 'Application', 'Tell us about your place', 'Takes about 3 minutes. We reply within 2 working days.', 400);
  L.appendChild(await T('What happens next', 'Label M', 'ink')); await steps(col(L, 0), ['Apply', 'Visit', 'Go live'], 0);
  const c = card(fm, { gap: 20, p: 36, name: 'Form' }); input(c, 'Business name', 'e.g. Bulbule Heritage Inn'); c.appendChild(await T('Type of business', 'Label S', 'ink')); await chips(c, ['Hotel', 'Homestay', 'Restaurant', 'Experience', 'Guide'], 1);
  const r2 = row(c, 16); input(r2, 'District', 'Surkhet'); input(r2, 'Rooms', '4'); const r3 = row(c, 16); input(r3, 'Your name', 'Kamala B.K.'); input(r3, 'Phone', '98XXXXXXXX');
  input(c, 'Anything else?', 'Tell us what makes your place special', { h: 110 });
  const sb = row(c, 16, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); sb.appendChild(await T('By applying you agree to the partner terms.', 'Caption', 'muted')); sb.appendChild(btn('Submit application'));
  footer(f);
});

page('Contact', async (f) => {
  const b = block(f, { name: 'Contact', dir: 'HORIZONTAL', gap: 72, py: 72 }); b.counterAxisAlignItems = 'MIN';
  const L = col(b, 24, { w: 440 }); await eyebrow(L, 'Contact us'); L.appendChild(await T('We are in Birendranagar. Say namaste.', 'Display L', 'green-900', { w: 440, ital: 'Say namaste.' })); await para(L, 'Questions about a stay, a route or partnering? We reply within one working day.', 'Body L', 'ink-2');
  for (const [ic, t, s] of [['mail', 'hello@pahuna.app', 'Email · replies within 24 h'], ['phone', '+977 83-5XXXXX', 'Sun–Fri, 9:00–17:00'], ['pin', 'Ward 6, Birendranagar', 'Surkhet, Karnali Province']]) { const r = row(L, 16, { cross: 'CENTER' }); const bx = AL('HORIZONTAL', { p: 12, bg: 'green-100', radius: 'md' }); bx.appendChild(icon(ic, 'green-700', 20)); r.appendChild(bx); const tt = col(r, 2); tt.appendChild(await T(t, 'Label M', 'ink')); tt.appendChild(await T(s, 'Caption', 'muted')); }
  const c = card(b, { gap: 20, p: 36, name: 'Form' }); c.appendChild(await T('Send a message', 'Display M', 'green-900'));
  const r = row(c, 16); input(r, 'Name', 'Emma Keller'); input(r, 'Email', 'emma@example.com'); c.appendChild(await T('Topic', 'Label S', 'ink')); await chips(c, ['A stay', 'Routes', 'Partnering', 'Something else'], 0);
  input(c, 'Message', 'How can we help?', { h: 140 }); const sb = btn('Send message'); c.appendChild(sb);
  const mp = block(f, { name: 'Map', py: 0 }); await mapArt(mp, 1152, 320, 1, 0, ['Pahuna office · Ward 6']);
  const sp = block(f, { name: 'Spacer', py: 40 });
  footer(f);
});

page('FAQ', async (f) => {
  const h = await textHero(f, { eyebrow: 'Help centre', title: 'Questions, answered.', ital: 'answered.', body: 'Search or browse by topic.', py: 56 }); await search(h, 'Search questions, e.g. “cancel inquiry”', 640);
  const b = block(f, { name: 'FAQ', dir: 'HORIZONTAL', gap: 64, py: 24 }); b.counterAxisAlignItems = 'MIN';
  const L = col(b, 6, { w: 240, name: 'Topics' }); for (const [t, s] of [['Booking & inquiries', true], ['Payments', false], ['Travel to Surkhet', false], ['Partners', false], ['Account', false]]) { const it = AL('HORIZONTAL', { px: 14, py: 10, radius: 'md', bg: s ? 'green-100' : null }); add(L, it, { fw: true }); it.appendChild(await T(t, 'Label S', s ? 'green-900' : 'ink-2')); }
  await accordion(b, [['Do I pay when I send an inquiry?', 'No. An inquiry is free. The host confirms availability and price first, and you pay the host directly or through Pahuna once you agree.'], ['How fast do hosts reply?', 'Most hosts reply within a few hours, and all within 24 hours.'], ['Can I cancel an inquiry?', 'Yes, from My trips at any time before you confirm.'], ['Are prices final?', 'Listed prices are checked monthly. Final prices come from the host.'], ['Is Surkhet safe for solo travellers?', 'Yes. Follow normal precautions and avoid night travel on mountain roads.'], ['Do hosts speak English?', 'Most hotels do; many homestays have basic English. Our team can help translate.']], 0);
  const c = block(f, { name: 'Still need help', py: 56 }); const p = card(c, { gap: 12, p: 36, bg: 'surface-alt', stroke: false }); p.appendChild(await T('Still have a question?', 'Display M', 'green-900')); await para(p, 'Our Birendranagar team replies within one working day.', 'Body M', 'ink-2'); p.appendChild(btn('Contact us'));
  footer(f);
});

page('Privacy', f => legal(f, 'Privacy Policy', '1 Dec 2026', [['1. What we collect', 'Your name, email and phone when you send an inquiry or create an account, and basic usage data to improve the site.'], ['2. How we use it', 'To pass your inquiry to the host you chose, to reply to you, and to keep the service safe. We never sell your data.'], ['3. Who we share it with', 'Only the host or partner you contact, and service providers who run our infrastructure.'], ['4. How long we keep it', 'Inquiry records for 2 years, then they are deleted or anonymised.'], ['5. Your rights', 'Ask us to see, correct or delete your data at any time: privacy@pahuna.app.']]));
page('Terms', f => legal(f, 'Terms of Service', '1 Dec 2026', [['1. About Pahuna', 'Pahuna connects travellers with independent hosts and partners in Karnali Province.'], ['2. Inquiries and bookings', 'An inquiry is not a booking. A booking exists once the host confirms it in writing.'], ['3. Prices and payments', 'Hosts set prices. Displayed prices are estimates until confirmed.'], ['4. Cancellations', 'Each host sets a cancellation policy, shown before you confirm.'], ['5. Responsibility', 'Hosts are responsible for their services. Pahuna verifies listings but cannot guarantee every detail.'], ['6. Contact', 'Questions about these terms: legal@pahuna.app.']]));

page('Login', async (f) => {
  const L = figma.createFrame(); L.name = 'Image side'; L.resize(620, 860); IMG(L, H.mountain); f.appendChild(L);
  const ov = AL('VERTICAL', { p: 48, gap: 12, name: 'Overlay' }); L.appendChild(ov); ov.x = 0; ov.y = 620; ov.resize(620, 240); ov.primaryAxisSizingMode = 'FIXED'; ov.counterAxisSizingMode = 'FIXED'; ov.primaryAxisAlignItems = 'MAX'; ov.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: { r: 0.09, g: 0.24, b: 0.2, a: 0 } }, { position: 1, color: { r: 0.09, g: 0.24, b: 0.2, a: 0.85 } }] }];
  ov.appendChild(await T('स्वागत छ', 'Nepali', 'marigold-100')); ov.appendChild(await T('Your Karnali journeys, in one place.', 'Display M', 'on-green', { w: 480 }));
  const R = AL('VERTICAL', { name: 'Form side', px: 96, gap: 24, main: 'CENTER', bg: 'bg' }); add(f, R, { fw: true, fh: true });
  const lg = AL('HORIZONTAL', { gap: 8, cross: 'BASELINE' }); const lt = await T('Pahuna', 'Display S', 'green-900'); lt.fontSize = 30; lg.appendChild(lt); lg.appendChild(await T('पाहुना', 'Label S', 'marigold')); R.appendChild(lg);
  R.appendChild(await T('Welcome back', 'Display L', 'green-900')); await para(R, 'Sign in to see your trips, saved places and inquiries.', 'Body M', 'ink-2');
  input(R, 'Email', 'you@example.com'); input(R, 'Password', '••••••••');
  const fr = row(R, 0, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); const rm = AL('HORIZONTAL', { gap: 8, cross: 'CENTER' }); const bx = figma.createRectangle(); bx.resize(18, 18); fill(bx, 'green-700'); rad(bx, 'sm'); rm.appendChild(bx); rm.appendChild(await T('Keep me signed in', 'Body S', 'ink')); fr.appendChild(rm); fr.appendChild(await T('Forgot password?', 'Label S', 'green-700'));
  const sb = btn('Sign in'); add(R, sb, { fw: true }); sb.primaryAxisAlignItems = 'CENTER';
  const orr = row(R, 12, { cross: 'CENTER' }); divider(orr); orr.appendChild(await T('or', 'Caption', 'muted')); divider(orr);
  const gb = btn('Continue with Google', 'Secondary', false); add(R, gb, { fw: true }); gb.primaryAxisAlignItems = 'CENTER';
  R.appendChild(await T('Run a stay or experience?  Partner sign in →', 'Label S', 'green-700'));
});

page('Dashboard', async (f) => {
  const sb = C.sidebar.createInstance(); f.appendChild(sb); sb.layoutSizingVertical = 'FILL';
  const ov = sb.findOne(x => x.name === 'item/Overview'); if (ov) { fill(ov, 'green-100'); ov.findAll(x => x.type === 'TEXT').forEach(t => fill(t, 'green-900')); }
  const M = AL('VERTICAL', { name: 'Main', p: 40, gap: 28, bg: 'bg' }); add(f, M, { fw: true });
  const top = row(M, 16, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); const g = col(top, 4); g.appendChild(await T('Namaste, Aarav', 'Display L', 'green-900', { ital: 'Aarav' })); g.appendChild(await T('Wednesday, 10 December · 12°C in Birendranagar', 'Body S', 'ink-2'));
  const ta = AL('HORIZONTAL', { gap: 12, cross: 'CENTER' }); top.appendChild(ta); await search(ta, 'Search', 220); ta.appendChild(btn('Plan a new trip'));
  const st = row(M, 20); stat(st, 'Upcoming trips', '2', 'Next: Surkhet, 14 Dec'); stat(st, 'Open inquiries', '3', '1 reply waiting'); stat(st, 'Saved places', '14', '3 added this week'); stat(st, 'Trip budget', 'Rs 31k', 'Rs 4k under plan');
  const mid = row(M, 20, { name: 'Middle' }); mid.counterAxisAlignItems = 'MIN';
  const up = card(mid, { gap: 16, name: 'Next trip' }); const uh = row(up, 12, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); uh.appendChild(await T('Next trip', 'Display S', 'green-900')); await pill(uh, 'In 4 days', 'gold');
  const ur = row(up, 20, { cross: 'CENTER' }); ur.appendChild(pic(200, 140, H.sunset, 'md')); const ut = col(ur, 6); ut.appendChild(await T('Surkhet valley weekend', 'Label M', 'ink')); ut.appendChild(await T('14–17 Dec · 2 adults · Valley View Resort', 'Body S', 'ink-2')); ut.appendChild(btn('Open itinerary', 'Link'));
  for (const [tm, x, done] of [['14 Dec', 'Fly KTM → Surkhet, 10:40', true], ['14 Dec', 'Bulbule sunset walk', false], ['15 Dec', 'Kakrebihar sunrise + Tharu evening', false]]) { const r = row(up, 12, { cross: 'CENTER' }); r.appendChild(icon(done ? 'check' : 'clock', done ? 'green-700' : 'muted', 18)); const a = await T(tm, 'Label S', 'ink'); r.appendChild(a); a.resize(56, a.height); r.appendChild(await T(x, 'Body S', 'ink-2')); }
  const sv = card(mid, { w: 320, gap: 14, name: 'Saved' }); sv.appendChild(await T('Saved places', 'Display S', 'green-900'));
  for (const [n, s, hs] of [['Rara Lake', 'Mugu · Destination', H.rara], ['Kakrebihar Homestay', 'Rs 2,400 / night', H.g2], ['Rafting the Karnali', 'Full day · Rs 4,500', H.raft]]) { const r = row(sv, 12, { cross: 'CENTER' }); r.appendChild(pic(56, 48, hs, 'md', 'Image', hs === H.rara ? RARA_CROP : null)); const t = col(r, 2); t.appendChild(await T(n, 'Label S', 'ink')); t.appendChild(await T(s, 'Caption', 'muted')); }
  sv.appendChild(btn('See all 14', 'Link'));
  M.appendChild(await T('Recent inquiries', 'Display S', 'green-900'));
  await table(M, ['Stay / service', 'Dates', 'Guests', 'Est. total', 'Status'], [['Valley View Resort', '14–17 Dec', '2', 'Rs 12,430', 'Confirmed'], ['Tharu village evening', '15 Dec', '2', 'Rs 3,600', 'Pending reply'], ['Karnali rafting', '16 Dec', '2', 'Rs 9,000', 'Pending reply'], ['Bulbule Heritage Inn', '2–4 Nov', '1', 'Rs 7,600', 'Done']], [260, 150, 90, 150, 160], 4);
});

page('404', async (f) => {
  const b = block(f, { name: 'Not found', dir: 'HORIZONTAL', gap: 64, py: 96, cross: 'CENTER' });
  const L = col(b, 20); await eyebrow(L, 'Error 404'); L.appendChild(await T('This trail doesn’t exist… yet.', 'Display XL', 'green-900', { w: 540, ital: 'yet.' })); L.appendChild(await T('बाटो हरायो?', 'Nepali', 'ink'));
  await para(L, 'The page may have moved, or the link has a typo. These will get you back on the path:', 'Body L', 'ink-2');
  const a = row(L, 16, { cross: 'CENTER' }); a.appendChild(btn('Back to home')); a.appendChild(btn('Explore stays', 'Secondary', false));
  const q = row(L, 24); for (const l of ['Destinations', 'Trip planner', 'Help centre']) q.appendChild(btn(l, 'Link'));
  b.appendChild(pic(520, 460, H.mountain, 'lg'));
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
