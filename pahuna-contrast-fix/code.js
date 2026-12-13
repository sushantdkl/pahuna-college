// Darkens three Pahuna colour variables so small text passes WCAG AA (4.5:1) on cream, white and sand backgrounds.
const NEW = { 'color/muted': '#5F6562', 'color/marigold': '#8A5A12', 'color/terracotta': '#9A4220' };
const rgb = h => { const n = parseInt(h.slice(1), 16); return { r: (n >> 16 & 255) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255, a: 1 }; };
(async () => {
  const col = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'Pahuna');
  if (!col) return figma.closePlugin('❌ Pahuna variable collection not found');
  const mode = col.modes[0].modeId; const done = [];
  for (const v of await figma.variables.getLocalVariablesAsync('COLOR')) {
    if (v.variableCollectionId === col.id && NEW[v.name]) { v.setValueForMode(mode, rgb(NEW[v.name])); done.push(v.name); }
  }
  figma.closePlugin(done.length === 3 ? '✅ Contrast fixed: ' + done.join(', ') : '⚠️ Updated only: ' + done.join(', '));
})().catch(e => figma.closePlugin('❌ ' + e.message));
