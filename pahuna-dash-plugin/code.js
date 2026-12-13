// Replaces em and en dashes with a plain "-" in text and layer names, keeping text styling.
// Works in Figma design files (all pages except the archive) and FigJam boards.
const BAD = /[–—]/;
let fixed = 0, names = 0; const errors = [];
async function fixText(t) {
  if (!BAD.test(t.characters)) return;
  const fonts = t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : [];
  for (const f of fonts) await figma.loadFontAsync(f);
  for (let i = t.characters.length - 1; i >= 0; i--) if (BAD.test(t.characters[i])) { t.insertCharacters(i + 1, '-', 'BEFORE'); t.deleteCharacters(i, i + 1); }
  fixed++;
}
(async () => {
  for (const page of figma.root.children) {
    if (/Archive/.test(page.name)) continue;
    if (BAD.test(page.name)) { page.name = page.name.replace(/[–—]/g, '-'); names++; }
    await page.loadAsync();
    // components first, so their instances pick the change up
    const all = page.findAll(() => true);
    const inInstance = n => n.id.startsWith('I');
    for (const n of [...all.filter(n => !inInstance(n)), ...all.filter(inInstance)]) {
      try {
        if (n.type === 'TEXT') await fixText(n);
        else if ('text' in n && n.text && typeof n.text.characters === 'string') await fixText(n.text);
        if (!inInstance(n) && BAD.test(n.name)) { n.name = n.name.replace(/[–—]/g, '-'); names++; }
      } catch (e) { errors.push(n.name.slice(0, 30) + ': ' + e.message); }
    }
  }
  let left = 0;
  for (const page of figma.root.children) if (!/Archive/.test(page.name)) left += page.findAll(n => (n.type === 'TEXT' && BAD.test(n.characters)) || ('text' in n && n.text && BAD.test(n.text.characters || ''))).length;
  figma.showUI('<pre style="font:14px/1.6 monospace;white-space:pre-wrap;margin:14px">Texts fixed: ' + fixed + '\nNames fixed: ' + names + '\nLong dashes left: ' + left + '\nErrors (' + errors.length + '): ' + errors.slice(0, 8).join(' | ').replace(/</g, '&lt;') + '</pre>', { width: 520, height: 260, title: 'Pahuna Dash Fixer' });
})().catch(e => figma.showUI('<pre style="white-space:pre-wrap">FAILED ' + String(e.stack || e).replace(/</g, '&lt;') + '</pre>', { width: 520, height: 260 }));
