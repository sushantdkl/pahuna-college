// Pahuna Hi-fi Builder - builds the remaining hi-fi pages in the "🎨 Hi-fi Redesign" section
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
page('Explore Surkhet', async (f) => {
  await splitHero(f, { eyebrow: 'The valley at a glance', title: 'Surkhet, the gateway to Karnali.', ital: 'Karnali.', nep: 'सुर्खेत उपत्यका', body: 'A green valley ringed by hills, one hour by air from Kathmandu. Start here, then go deeper into Karnali.', img: H.wide, actions: [['Plan my trip'], ['See destinations', 'Secondary']], caption: 'Birendranagar from the Kakrebihar ridge' });
  const s = block(f, { name: 'Start here', bg: 'surface' }); heading(s, 'Start with what you need', 'Four ways in', null);
  const r = row(s, 24); await iconCard(r, 'bed', 'Stays', '48 verified hotels, homestays and lodges.', { link: 'Browse stays' }); await iconCard(r, 'food', 'Food', 'Dal-bhat, sel roti and Karnali specials.', { link: 'Find food' }); await iconCard(r, 'compass', 'Destinations', 'Temples, lakes and ridges near the valley.', { link: 'Explore places' }); await iconCard(r, 'route', 'Routes & cost', 'Bus, jeep and flight options with prices.', { link: 'Check routes' });
  const t = block(f, { name: 'Top places' }); await sectionHead(t, 'Most visited', 'Places locals love', 'Short trips from Birendranagar you can do in a morning.', 'All destinations');
  const g = row(t, 24); await stay(g, 'Bulbule Taal', 'Birendranagar · 2 km', 'Best Oct-Mar · Easy', '15 min', H.sunset, { unit: ' by taxi', cta: 'Read guide →' }); await stay(g, 'Kakrebihar', 'Birendranagar · 4 km', 'Heritage · 2-3 h', '20 min', H.kakre, { unit: ' by taxi', cta: 'Read guide →' }); await stay(g, 'Deuti Bajai Temple', 'Surkhet · 6 km', 'Pilgrimage · 1-2 h', '25 min', H.dest2, { unit: ' by taxi', cta: 'Read guide →' });
  const k = block(f, { name: 'Know before you go', bg: 'surface-alt', py: 56 }); heading(k, 'Know before you go', 'Practical basics', null);
  const kr = row(k, 24); for (const [ic, a, b] of [['cal', 'Best time', 'October to April: clear skies, 15-28°C'], ['plane', 'Getting there', '1 h flight from Kathmandu, or 14 h by bus'], ['chat', 'Language', 'Nepali; English in most hotels'], ['wallet', 'Money', 'NPR cash; ATMs in Birendranagar']]) { const c = card(kr, { gap: 10 }); c.appendChild(icon(ic, 'marigold', 22)); c.appendChild(await T(a, 'Label M', 'ink')); await para(c, b, 'Body S', 'ink-2'); }
  footer(f);
});

page('Stays', async (f) => {
  const h = await textHero(f, { crumbs: ['Home', 'Stays'], eyebrow: '48 verified stays', title: 'Stays in Surkhet', body: 'Hotels, homestays and lodges checked by our local team. Prices are per night.', py: 48 });
  const fb = block(f, { name: 'Filters', py: 0, gap: 16 }); const r1 = row(fb, 12, { cross: 'CENTER' }); await search(r1, 'Search by name or area'); r1.appendChild(btn('Map view', 'Secondary', false));
  const r2 = row(fb, 12, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); const cr = await chips(r2, ['All stays', 'Hotels', 'Homestays', 'Resorts', 'Eco lodges', 'Under Rs 3,000'], 0); cr.layoutSizingHorizontal = 'HUG';
  const so = AL('HORIZONTAL', { gap: 8, cross: 'CENTER' }); so.appendChild(await T('Sort: Recommended', 'Label S', 'ink')); so.appendChild(icon('chev', 'ink-2', 16)); r2.appendChild(so);
  const g = block(f, { name: 'Results', py: 40 }); g.appendChild(await T('Showing 6 of 48 stays', 'Body S', 'muted'));
  const at = grid(g, 6);
  const data = [['Valley View Resort', 'Birendranagar', '4.9 · 128 reviews', 'Rs 5,500', H.valley], ['Karnali River Eco Lodge', 'Chisapani', '4.7 · 86 reviews', 'Rs 4,200', H.lodge], ['Bulbule Heritage Inn', 'Bulbule', '4.8 · 64 reviews', 'Rs 3,800', H.inn], ['Kakrebihar Homestay', 'Kakrebihar', '4.9 · 41 reviews', 'Rs 2,400', H.g2], ['Hotel Surkhet Inn', 'Birendranagar', '4.5 · 210 reviews', 'Rs 3,200', H.g3], ['Gutu Hill Lodge', 'Gutu, Surkhet', '4.6 · 23 reviews', 'Rs 2,900', H.g4]];
  for (let i = 0; i < data.length; i++) await stay(at(i), data[i][0], data[i][1] + ', Surkhet', data[i][2], data[i][3], data[i][4]);
  const m = row(g, 0, { main: 'CENTER' }); m.appendChild(btn('Load 12 more stays', 'Secondary', false));
  footer(f);
});

page('Stays Map', async (f) => {
  const b = block(f, { name: 'Map layout', py: 32, gap: 20 }); await crumbs(b, ['Home', 'Stays', 'Map']);
  const top = row(b, 12, { cross: 'CENTER' }); await search(top, 'Search this area'); const cr = await chips(top, ['Any price', 'Homestays', 'Free parking'], 0); cr.layoutSizingHorizontal = 'HUG'; top.appendChild(btn('List view', 'Secondary', false));
  const sp = row(b, 24, { name: 'Split' }); const L = col(sp, 12, { w: 420, name: 'List' });
  L.appendChild(await T('23 stays in this area', 'Label M', 'ink'));
  const items = [['Valley View Resort', '4.9', 'Rs 5,500', H.valley], ['Bulbule Heritage Inn', '4.8', 'Rs 3,800', H.inn], ['Karnali River Eco Lodge', '4.7', 'Rs 4,200', H.lodge], ['Kakrebihar Homestay', '4.9', 'Rs 2,400', H.g2]];
  for (let i = 0; i < items.length; i++) {
    const c = AL('HORIZONTAL', { gap: 14, p: 12, bg: 'surface', radius: 'lg', stroke: i === 1 ? 'green-700' : 'line', cross: 'CENTER', name: 'List item' }); add(L, c, { fw: true }); if (i === 1) c.strokeWeight = 2;
    c.appendChild(pic(96, 80, items[i][3], 'md')); const t = col(c, 4); t.appendChild(await T(items[i][0], 'Label M', 'green-900')); t.appendChild(await T('★ ' + items[i][1] + ' · Birendranagar', 'Caption', 'ink-2')); t.appendChild(await T(items[i][2] + ' / night', 'Label S', 'ink'));
  }
  const mp = await mapArt(sp, 708, 720, 7, 2); await finishPins(mp);
  const pop = AL('HORIZONTAL', { gap: 12, p: 10, bg: 'surface', radius: 'lg', stroke: 'line', cross: 'CENTER', name: 'Popover' }); mp.appendChild(pop); pop.x = 230; pop.y = 470;
  pop.appendChild(pic(80, 64, H.inn, 'md')); const pt = AL('VERTICAL', { gap: 4 }); pt.appendChild(await T('Bulbule Heritage Inn', 'Label M', 'green-900')); pt.appendChild(await T('★ 4.8 · Rs 3,800 / night', 'Caption', 'ink-2')); pop.appendChild(pt);
  const zm = AL('VERTICAL', { bg: 'surface', radius: 'md', stroke: 'line', name: 'Zoom' }); mp.appendChild(zm); zm.x = 652; zm.y = 20; for (const k of ['plus', 'minus']) { const z = AL('HORIZONTAL', { p: 10 }); z.appendChild(icon(k, 'ink', 16)); zm.appendChild(z); }
  footer(f);
});

page('Stay Details', async (f) => {
  const h = block(f, { name: 'Header', py: 40, gap: 16 }); await crumbs(h, ['Home', 'Stays', 'Valley View Resort']);
  const t = row(h, 24, { main: 'SPACE_BETWEEN', cross: 'MAX' }); const tl = col(t, 10); await eyebrow(tl, 'Resort · Birendranagar, Surkhet'); tl.appendChild(await T('Valley View Resort', 'Display L', 'green-900'));
  const meta = row(tl, 16, { cross: 'CENTER' }); meta.appendChild(icon('star', 'marigold', 16)); meta.appendChild(await T('4.9 · 128 reviews', 'Label S', 'ink')); meta.appendChild(await T('·  Verified by Pahuna', 'Label S', 'green-700'));
  const ta = AL('HORIZONTAL', { gap: 12 }); t.appendChild(ta); ta.appendChild(btn('Save', 'Secondary', false)); ta.appendChild(btn('Share', 'Secondary', false));
  const gal = row(h, 12, { name: 'Gallery' }); gal.appendChild(pic(700, 440, H.g1, 'lg')); const gr = col(gal, 12, { name: 'Thumbs' }); const a = row(gr, 12); a.appendChild(pic(214, 214, H.g2, 'lg')); a.appendChild(pic(214, 214, H.g3, 'lg')); const b2 = row(gr, 12); b2.appendChild(pic(214, 214, H.g4, 'lg')); b2.appendChild(pic(214, 214, H.g5, 'lg'));
  const body = block(f, { name: 'Body', dir: 'HORIZONTAL', gap: 64, py: 40 }); body.counterAxisAlignItems = 'MIN';
  const L = col(body, 36, { name: 'Content' });
  const ab = col(L, 12); ab.appendChild(await T('About this stay', 'Display M', 'green-900')); await para(ab, 'A family-run resort on the valley edge with views over Birendranagar. Ten minutes to Bulbule, breakfast from the garden, and hosts who will plan your Kakrebihar walk with you.', 'Body L', 'ink-2');
  const am = col(L, 14); am.appendChild(await T('What this place offers', 'Display S', 'green-900')); const ag = grid(am, 6, 3, 16); const ams = [['leaf', 'Garden breakfast'], ['car', 'Free parking'], ['shield', '24 h reception'], ['mountain', 'Valley view'], ['users', 'Family rooms'], ['chat', 'English-speaking host']];
  for (let i = 0; i < ams.length; i++) { const c = AL('HORIZONTAL', { gap: 10, cross: 'CENTER' }); add(ag(i), c, { fw: true }); c.appendChild(icon(ams[i][0], 'green-700', 18)); c.appendChild(await T(ams[i][1], 'Body S', 'ink')); }
  divider(L);
  const rm = col(L, 14); rm.appendChild(await T('Rooms', 'Display S', 'green-900'));
  for (const [n, d, p] of [['Deluxe valley room', '2 guests · Queen bed · Balcony', 'Rs 5,500'], ['Family suite', '4 guests · 2 beds · Garden view', 'Rs 8,200']]) { const r = AL('HORIZONTAL', { p: 20, gap: 16, bg: 'surface', radius: 'lg', stroke: 'line', cross: 'CENTER', main: 'SPACE_BETWEEN' }); add(rm, r, { fw: true }); const rt = col(r, 4); rt.appendChild(await T(n, 'Label M', 'ink')); rt.appendChild(await T(d, 'Caption', 'ink-2')); const rp = AL('HORIZONTAL', { gap: 16, cross: 'CENTER' }); rp.appendChild(await T(p + ' / night', 'Label M', 'green-900')); rp.appendChild(btn('Select', 'Secondary', false)); r.appendChild(rp); }
  const lc = col(L, 14); lc.appendChild(await T('Where you will be', 'Display S', 'green-900')); const mp = await mapArt(lc, 700, 260, 3, 0); await finishPins(mp); lc.appendChild(await T('Ward 6, Birendranagar · 10 min to Bulbule · 25 min to the airport', 'Body S', 'ink-2'));
  const R = card(body, { w: 360, gap: 18, name: 'Booking card' }); const pr = AL('HORIZONTAL', { gap: 6, cross: 'BASELINE' }); pr.appendChild(await T('Rs 5,500', 'Display M', 'green-900')); pr.appendChild(await T('/ night', 'Body S', 'muted')); R.appendChild(pr);
  const dr = row(R, 12); input(dr, 'Check in', '14 Dec'); input(dr, 'Check out', '16 Dec'); input(R, 'Guests', '2 adults');
  divider(R); await kv(R, 'Rs 5,500 × 2 nights', 'Rs 11,000'); await kv(R, 'Taxes (13%)', 'Rs 1,430'); await kv(R, 'Estimated total', 'Rs 12,430', { strong: true, c: 'green-900' });
  const b = btn('Send inquiry', 'Primary'); add(R, b, { fw: true }); b.primaryAxisAlignItems = 'CENTER'; await para(R, 'No payment now. The host replies within 24 hours.', 'Caption', 'muted');
  footer(f);
});

page('Food', async (f) => {
  await splitHero(f, { eyebrow: 'Karnali on a plate', title: 'Taste the hills of Karnali.', ital: 'Karnali.', nep: 'मीठो खाना, न्यानो स्वागत', body: 'Where to eat dal-bhat, Jumli marsi rice and sel roti in Surkhet, picked by people who live here.', img: H.tea, search: 'Search dishes or restaurants', caption: 'Morning chiya at a Birendranagar tea stall' });
  const g = block(f, { name: 'Dishes', gap: 24 }); await chips(g, ['All', 'Dal-bhat & sets', 'Karnali specials', 'Street food', 'Sweets', 'Tea & drinks'], 0);
  const at = grid(g, 6); const d = [['Thakali dal-bhat set', 'Main · Most places', '4.8 · 312 reviews', 'Rs 350', H.d5], ['Jumli marsi rice & lentils', 'Karnali special', '4.9 · 88 reviews', 'Rs 420', H.d6], ['Sel roti & aloo', 'Breakfast · Street', '4.7 · 140 reviews', 'Rs 120', H.d7], ['Local chicken curry', 'Main · Dinner', '4.6 · 96 reviews', 'Rs 550', H.dest1], ['Sinki soup', 'Fermented greens', '4.5 · 37 reviews', 'Rs 180', H.dest3], ['Masala chiya', 'Tea · All day', '4.9 · 402 reviews', 'Rs 40', H.tea]];
  for (let i = 0; i < d.length; i++) await stay(at(i), d[i][0], d[i][1], d[i][2], d[i][3], d[i][4], { unit: ' avg', cta: 'Where to eat →' });
  await ctaBand(f, 'Eat with a local family', 'local family', 'Book a home-cooked dinner through a Pahuna homestay. Vegetarian options everywhere.', 'Find homestays', 'How it works');
  footer(f);
});

page('Food Details', async (f) => {
  const b = block(f, { name: 'Dish', py: 40, gap: 24 }); await crumbs(b, ['Home', 'Food', 'Thakali dal-bhat set']);
  const r = row(b, 56, { cross: 'CENTER' }); r.appendChild(pic(600, 440, H.d5, 'lg'));
  const t = col(r, 18); await eyebrow(t, 'Main · Served all day'); t.appendChild(await T('Thakali dal-bhat set', 'Display L', 'green-900', { w: 480 })); t.appendChild(await T('दाल भात तरकारी', 'Nepali', 'ink'));
  await para(t, 'Rice, black lentil dal, seasonal greens, pickles and ghee, refilled until you say “pugyo” (enough). The everyday meal of Karnali and the best value in town.', 'Body L', 'ink-2');
  const tags = row(t, 8); await pill(tags, 'Vegetarian option'); await pill(tags, 'Mild spice', 'gold'); await pill(tags, 'Gluten-free', 'grey');
  await kv(t, 'Typical price', 'Rs 300-450', { strong: true }); await kv(t, 'Best time', 'Lunch, 11:00-14:00');
  const w = block(f, { name: 'Where to try', bg: 'surface' }); heading(w, 'Where to try it', 'Three places we trust', null);
  const at = grid(w, 3); const pl = [['Thakali Bhanchha Ghar', 'Birendranagar Chowk · 0.4 km', '4.8 · 210 reviews', 'Rs 380', H.d5], ['Karnali Bhojanalaya', 'Near bus park · 1.2 km', '4.6 · 95 reviews', 'Rs 320', H.d6], ['Valley View Kitchen', 'Valley View Resort · 2 km', '4.9 · 64 reviews', 'Rs 450', H.valley]];
  for (let i = 0; i < 3; i++) await stay(at(i), pl[i][0], pl[i][1], pl[i][2], pl[i][3], pl[i][4], { unit: ' per set', cta: 'Get directions →' });
  footer(f);
});

page('Destinations', async (f) => {
  await splitHero(f, { eyebrow: '10 districts of Karnali', title: 'Lakes, ridges and old stones.', ital: 'old stones.', body: 'From Bulbule in the valley to Rara in Mugu. Guides written with locals, with travel times from Birendranagar.', img: H.rara, crop: RARA_CROP, caption: 'Rara Lake, Mugu', search: 'Search a place or district' });
  const g = block(f, { name: 'All destinations', gap: 24 }); await chips(g, ['All districts', 'Surkhet', 'Mugu', 'Jumla', 'Dailekh', 'Humla', 'Kalikot'], 0);
  const at = grid(g, 6); const d = [['Rara Lake', 'Mugu', 'Best Apr-Nov · Moderate', '1 h flight', H.rara], ['Bulbule Taal', 'Surkhet', 'Best Oct-Mar · Easy', '15 min', H.sunset], ['Kakrebihar', 'Surkhet', 'Heritage · Easy', '20 min', H.kakre], ['Panchakoshi', 'Dailekh', 'Pilgrimage · Moderate', '3 h drive', H.dest1], ['Sinja Valley', 'Jumla', 'History · Moderate', '1 day', H.dest4], ['Limi Valley', 'Humla', 'Trek · Hard', '3 days', H.mountain]];
  for (let i = 0; i < 6; i++) { const c = await stay(at(i), d[i][0], d[i][1] + ' district', d[i][2], d[i][3], d[i][4], { unit: ' from Surkhet', cta: 'Read guide →' }); if (i === 0) { const im = c.findOne(x => x.name === 'Image'); IMG(im, H.rara, RARA_CROP); } }
  footer(f);
});

page('Destination Guide', async (f) => {
  const h = block(f, { name: 'Header', py: 40, gap: 20 }); await crumbs(h, ['Home', 'Destinations', 'Surkhet', 'Kakrebihar']);
  await eyebrow(h, 'Heritage · Surkhet district'); h.appendChild(await T('Kakrebihar', 'Display XL', 'green-900')); h.appendChild(await T('काँक्रेविहार', 'Nepali', 'ink'));
  const im = pic(1152, 460, H.kakre, 'lg'); add(h, im, { fw: true });
  const body = block(f, { name: 'Body', dir: 'HORIZONTAL', gap: 64, py: 40 }); body.counterAxisAlignItems = 'MIN';
  const L = col(body, 18, { name: 'Article' });
  await articleBody(L, [['Overview', ['The stone ruins of a 12th-century Buddhist and Hindu temple sit in a quiet sal forest above Birendranagar. Carved stones lie where they fell, and a short loop walk takes you past all of them.']], ['How to get there', ['Taxi or scooter from Birendranagar takes about 20 minutes. Paths inside the site are gentle and suit most visitors.']], ['Good to know', []]]);
  await bullets(L, ['Go early: morning light is best and it is cooler.', 'Remove shoes near the main shrine.', 'There is no café on site; carry water.', 'Combine with Bulbule Taal on the way back.']);
  const R = col(body, 20, { w: 360 }); const c = card(R, { gap: 14, name: 'Facts' }); c.appendChild(await T('Quick facts', 'Display S', 'green-900'));
  await kv(c, 'From Birendranagar', '4 km · 20 min'); await kv(c, 'Entry', 'Free'); await kv(c, 'Time needed', '2-3 hours'); await kv(c, 'Best time', 'Oct-Mar, mornings'); await kv(c, 'Difficulty', 'Easy');
  const ab = btn('Add to my trip', 'Primary'); add(c, ab, { fw: true }); ab.primaryAxisAlignItems = 'CENTER';
  const n = card(R, { gap: 14, name: 'Nearby stays' }); n.appendChild(await T('Stay nearby', 'Display S', 'green-900'));
  for (const [nm, p, hs] of [['Kakrebihar Homestay', 'Rs 2,400', H.g2], ['Valley View Resort', 'Rs 5,500', H.valley]]) { const r = row(n, 12, { cross: 'CENTER' }); r.appendChild(pic(64, 56, hs, 'md')); const t = col(r, 2); t.appendChild(await T(nm, 'Label S', 'ink')); t.appendChild(await T(p + ' / night', 'Caption', 'ink-2')); }
  footer(f);
});

page('Experiences', async (f) => {
  await splitHero(f, { eyebrow: 'Beyond the stay', title: 'Experiences with local hands.', ital: 'local hands.', body: 'Rafting, Tharu evenings, heritage walks and cooking classes, run by people from Karnali.', img: H.raft, caption: 'Rafting the Karnali near Chisapani' });
  const g = block(f, { name: 'All experiences', gap: 24 }); await chips(g, ['All', 'Adventure', 'Culture', 'Nature', 'Food', 'Half day'], 0);
  const at = grid(g, 6); const e = [['Adventure', 'Rafting the wild Karnali', 'Grade III-IV rapids with certified guides and riverside lunch.', 'Full day · from Rs 4,500', H.raft], ['Culture', 'A Tharu village evening', 'Stick dance, dinner and stories with a Tharu family.', '3 h · from Rs 1,800', H.tharu], ['Heritage', 'Kakrebihar sunrise walk', 'A guided loop through the ruins at first light.', '2 h · from Rs 900', H.kakre], ['Nature', 'Sunset boat at Bulbule', 'Quiet water, birds and the valley turning gold.', '1 h · from Rs 600', H.sunset], ['Food', 'Cook dal-bhat with Kamala', 'Market visit, cooking and lunch in a family kitchen.', '4 h · from Rs 2,200', H.tea], ['Trek', 'Ridge walk to Gutu', 'Villages, terraces and a homestay night.', '2 days · from Rs 7,500', H.flags]];
  for (let i = 0; i < 6; i++) story(at(i), ...e[i]);
  footer(f);
});

page('Itineraries', async (f) => {
  await textHero(f, { eyebrow: 'Ready-made plans', title: 'Itineraries you can start today.', ital: 'start today.', body: 'Tested routes with day-by-day stops, travel times and real costs. Use one as-is or change it in the planner.' });
  const b = block(f, { name: 'List', py: 24, gap: 28 });
  const its = [['3 days · Easy', 'Surkhet valley weekend', ['Day 1  Arrive, Bulbule Taal at sunset', 'Day 2  Kakrebihar sunrise, Deuti Bajai, Tharu evening', 'Day 3  Market breakfast, fly home'], 'from Rs 12,000', H.sunset], ['5 days · Moderate', 'Karnali river and ridges', ['Day 1-2  Surkhet valley', 'Day 3  Drive to Chisapani, rafting', 'Day 4  Gutu ridge homestay', 'Day 5  Return to Birendranagar'], 'from Rs 26,500', H.raft], ['7 days · Adventurous', 'Rara Lake by air', ['Day 1  Surkhet', 'Day 2  Fly to Talcha, walk to Rara', 'Day 3-5  Around the lake', 'Day 6-7  Fly back via Surkhet'], 'from Rs 58,000', H.rara]];
  for (let i = 0; i < its.length; i++) {
    const c = AL('HORIZONTAL', { gap: 40, p: 24, bg: 'surface', radius: 'lg', stroke: 'line', cross: 'CENTER', name: 'Itinerary' }); add(b, c, { fw: true });
    c.appendChild(pic(380, 260, its[i][4], 'md', 'Image', i === 2 ? RARA_CROP : null)); const t = col(c, 12); await eyebrow(t, its[i][0]); t.appendChild(await T(its[i][1], 'Display M', 'green-900'));
    for (const d of its[i][2]) t.appendChild(await T(d, 'Body S', 'ink-2'));
    const ft = row(t, 16, { main: 'SPACE_BETWEEN', cross: 'CENTER' }); ft.paddingTop = 8; ft.appendChild(await T(its[i][3] + ' per person', 'Label M', 'ink')); ft.appendChild(btn('Use this itinerary', 'Link'));
  }
  await ctaBand(f, 'Want something different?', 'different?', 'Tell us your days and budget and the planner will build a route for you.', 'Open trip planner', 'Try AI planner');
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
