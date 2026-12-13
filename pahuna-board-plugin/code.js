// Brings the FigJam board up to the 58-story backlog. Safe to re-run: nothing is added twice.
const STORIES = [
  ['As Kamala, I want my own dashboard that shows what needs a reply, so that no guest is left waiting.', 'Kamala'],
  ['As Kamala, I want to update my free rooms and prices myself, so that travellers see the right information.', 'Kamala'],
  ['As Kamala, I want to add a listing and see its status, so that I know when it is live.', 'Kamala'],
  ['As Kamala, I want to confirm or decline a reservation on my stay, so that my guest gets a quick answer.', 'Kamala'],
  ["As Kamala, I want to answer questions about my stay in one place, so that I don't lose a guest.", 'Kamala'],
  ["As Aarav, I want to see replies to my inquiries on my profile, so that I don't have to wait for a call.", 'Aarav'],
  ['As the Pahuna admin, I want approval to give the host provider access, so that I do not create accounts by hand.', 'the Pahuna admin'],
  ['As the Pahuna admin, I want to link a listing to its provider, so that only the right person can edit it.', 'the Pahuna admin'],
];
const log = [];
const setText = async (t, s) => { for (const f of t.getRangeAllFontNames(0, t.characters.length)) await figma.loadFontAsync(f); t.characters = s; };
const copy = async (src, sec, x, y, s) => { const c = src.clone(); sec.appendChild(c); c.x = x; c.y = y; await setText(c.type === 'TEXT' ? c : c.text, s); return c; };
const wide = (s, w) => s.resizeWithoutConstraints(Math.max(s.width, w), s.height);
(async () => {
  const page = figma.currentPage; await page.loadAsync();
  const sec = n => page.children.find(s => s.type === 'SECTION' && s.name.startsWith(n + '. '));
  const texts = s => s.children.filter(c => c.type === 'TEXT'), notes = s => s.children.filter(c => c.type === 'STICKY');
  const s9 = sec(9), s10 = sec(10), s11 = sec(11), s5 = sec(5);

  if (!notes(s9).some(n => /^US51/.test(n.text.characters))) {
    const admin = texts(s9).find(t => t.characters === 'Admin');
    const like = who => notes(s9).find(n => n.text.characters.includes('As ' + who + ','));
    await copy(admin, s9, 4016, 190, 'Third user role (Sprint 8)');
    for (let i = 0; i < STORIES.length; i++) {
      const src = like(STORIES[i][1]) || notes(s9).find(n => n.text.characters.includes('As ' + STORIES[i][1]));
      const headLine = src.text.characters.split('\n')[0].replace(/US\d+/, 'US' + (51 + i)).replace(/Sprint \d/, 'Sprint 8');
      await copy(src, s9, 4016 + (i >= 5 ? 304 : 0), 250 + (i % 5) * 272, headLine + '\n' + STORIES[i][0]);
    }
    wide(s9, 4624); if (s11.x < 4624 + 200) s11.x = 4624 + 208;
    const title = texts(s9).find(t => /^9\. /.test(t.characters)); await setText(title, title.characters.replace('50 stories', '58 stories'));
    s9.name = '9. User stories (58)'; log.push('8 stories added');
  }
  if (!texts(s10).some(t => t.characters === 'Sprint 8')) {
    const h = texts(s10).find(t => t.characters === 'Sprint 7'), col = notes(s10).filter(n => Math.abs(n.x - 1888) < 5).sort((a, b) => a.y - b.y);
    await copy(h, s10, 2192, h.y, 'Sprint 8');
    await copy(col[0], s10, 2192, col[0].y, 'GOAL\nThird user role - service provider dashboard, approval and ownership rules, replies on the visitor profile');
    await copy(col[1], s10, 2192, col[1].y, ['US51 own dashboard for hosts', 'US52 update rooms and prices', 'US53 add a listing and see its status', 'US54 confirm or decline reservations', 'US55 answer questions in one place', 'US56 replies on the visitor profile', 'US57 approval gives provider access', 'US58 link a listing to its provider'].join('\n'));
    wide(s10, 2496);
    const title = texts(s10).find(t => /^10\. /.test(t.characters)); await setText(title, '10. Sprint backlog - seven two-week sprints and a short eighth sprint (all Done)'); log.push('Sprint 8 added');
  }
  if (!notes(s5).some(n => /Sunita/.test(n.text.characters))) {
    const src = notes(s5).find(n => /^SECONDARY/.test(n.text.characters));
    await copy(src, s5, 1504, 160, 'PROTO-PERSONA (assumptions, not interviewed) - Sunita Oli - Platform Administrator\n\nChecks listings, approves partners and follows up inquiries.\n\nNeeds: to see what is waiting, and to give hosts access without creating accounts by hand.'); log.push('Proto-persona added');
  }
  figma.viewport.scrollAndZoomIntoView([s9, s10]);
  figma.showUI('<pre style="font:14px/1.6 monospace;margin:14px">' + (log.join('\n') || 'Nothing to add') + '\nStories on board: ' + notes(s9).length + '</pre>', { width: 420, height: 180, title: 'Pahuna Board Updater' });
})().catch(e => figma.showUI('<pre style="white-space:pre-wrap">FAILED ' + String(e.stack || e).replace(/</g, '&lt;') + '</pre>', { width: 600, height: 300 }));
