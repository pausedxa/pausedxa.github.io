/* pause.dxa website (multi-page, Khoj-inspired, live since 24 Dec 2026). Reads content/site.json and content/gigs.json.
   Every page is a split screen: a dark panel with a list on the left, the chosen item on the right. */
const ROOT = '';
const A = f => ROOT + 'assets/' + f;
const NAV = [['index.html','Home'],['about.html','About us'],['projects.html','Projects'],['cymatics.html','Cymatics'],
             ['performances.html','Performances'],['listen.html','Listen'],['features.html','Features'],['contact.html','Work with us']];
const EMAIL = 'pause.dxa@gmail.com';
const TRACKS = [
  ['pause','sound immersion · 2023','track-1'],
  ['some forest','ambient · 2023','some-forest'],
  ['azhagu bhoomi loop one','pretty earth · 2024','azhagu-bhoomi-loop-one'],
  ['tuning out?','2024','tuning-out'],
  ['binaural + other','2024','binaural-other'],
];
const MONTHS = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const brand = s => s.replace(/pause\.dxa/g,'<span class="brand">pause.dxa</span>');
const cap = s => s.replace(/^./, c => c.toUpperCase());
const P = (...xs) => xs.filter(Boolean).map(x => `<p>${x}</p>`).join('');

function gigDate(g){ const [d,m] = g.date.split(' '); const mi = MONTHS.indexOf((m||'').slice(0,3).toLowerCase()); if (mi<0) return null; const x = new Date(g.year, mi, parseInt(d) || 1); return isNaN(x) ? null : x; }
function isUpcoming(g){ const d = gigDate(g); const t = new Date(); t.setHours(0,0,0,0); return d && d >= t; }
const cleanSub = g => (g.subtitle||'').replace(/^upcoming\s*·?\s*/i,'').trim();
const short = d => d ? `${cap(MONTHS[d.getMonth()])} ${d.getFullYear()}` : '';

function gigItem(g, i){
  const d = gigDate(g), up = isUpcoming(g);
  return { d: short(d) || g.year, t: g.title, c: g.place, up,
    img: g.image || null, full: !!g.image,
    html: `${g.img ? '' : `<div class="bigdate">${esc(g.date)}<br>${g.year}</div>`}
      <h2>${esc(g.title)}</h2><div class="txt">${P(g.img ? `${esc(g.date)} ${g.year}` : '', esc(cleanSub(g)), esc(g.place))}</div>`,
    link: g.link, label: g.link_label || 'details' };
}

/* ---------- page definitions ---------- */
const PAGES = {
  'index.html'(S, G){
    const p = S.projects, f = S.features, up = G.filter(isUpcoming).reverse();
    return { title: 'pause.dxa', brandTitle: true, intro: fmt(S.about.intro),
      pills: `<button class="pill" id="listen"><span class="dot"></span><span>press to listen</span></button><button class="pill" id="watch"><span class="tri"></span><span>press to watch live set</span></button>`,
      start: { img: 'bsf-omnivoid-2026.jpg', full: true, wide: true, html: `<h2>${fmt(S.opening.tagline)}</h2><div class="txt"><p>${esc(S.performances.photo_caption)}</p></div>` },
      groups: [
        ['Upcoming', up.map((g,i) => Object.assign(gigItem(g,i), { still:true }))],
        ['Projects', [
          { d:'2026', t:p.bsf_title, c:p.bsf_label, img:'bsf-omnivoid-2026.jpg', html:`<h2>${fmt(p.bsf_title)}</h2><div class="txt">${P(fmt(S.bedtime_sonic_fables.intro))}</div>`, link:'projects.html', label:'Projects' },
          { d:'2023', t:p.tsiy_title, c:p.tsiy_label, img:'tsiy-garden-duo.jpg', html:`<h2>${fmt(p.tsiy_title)}</h2><div class="txt">${P(fmt(p.tsiy_text_1))}</div>`, link:'projects.html', label:'Projects' },
          { d:'2026', t:p.dnd_title, c:p.dnd_label, img:'dnd-cymatics-patterns.jpg', html:`<h2>${fmt(p.dnd_title)}</h2><div class="txt">${P(fmt(p.dnd_text))}</div>`, link:'projects.html', label:'Projects' },
        ]],
        ['Features', [
          ...PAGES['features.html'](S).groups[0][1].slice(0, 2),
        ]],
      ] };
  },

  'about.html'(S){
    const a = S.about, d = S.dhrupad;
    return { title: 'About us', intro: brand(fmt(a.intro)),
      start: { img:'nomads-stepwell-duo.jpg', wide:true, html:`<div class="txt">${P(brand(fmt(a.text)))}<p class="cat">${esc(S.upcoming.photo_credit)}</p></div>` },
      groups: [['', [
        { d:'', t:'Sahitya', c:a.sahitya_roles, img:'deck-sahitya.jpg', html:`<h2>Sahitya</h2><div class="cat">${esc(a.sahitya_roles)}</div><div class="txt" style="margin-top:12px">${P(fmt(a.sahitya_bio))}</div>` },
        { d:'', t:'Harsh', c:a.harsh_roles, img:'deck-harsh.jpg', html:`<h2>Harsh</h2><div class="cat">${esc(a.harsh_roles)}</div><div class="txt" style="margin-top:12px">${P(fmt(a.harsh_bio))}</div>` },
      ]], ['Elements of the performance', [
        { d:'', t:'Dhrupad', c:'the tradition we draw from', wide:true, html:`<h2>Dhrupad</h2><div class="txt">${P(fmt(d.intro), fmt(d.text_1), fmt(d.text_2))}</div>
            <div class="stages">${[1,2,3,4].map(i=>`<div><b>${esc(d['stage_'+i+'_name'])}</b><span>${fmt(d['stage_'+i+'_text'])}</span></div>`).join('')}</div>
            <p class="cat">${fmt(d.stages_note)}</p>` },
        { d:'', t:'Electronic sounds', c:'drones, modular synthesis, field recordings', img:'deck-vcv-tree.jpg', html:`<h2>Electronic sounds</h2><div class="txt"><p>Immersive soundscapes with pulsating drones, built with modular synthesis on VCV Rack and field recordings. An hour-long piece that guides you through the phases of the sleep cycle, inspired by the non-linear state of dreams. A conversation between drones and dhrupad vocals, shaped in dialogue with ecology: field recordings of water, fire, air, space and other natural elements.</p></div>` },
        { d:'', t:'Cymatics', c:'sound made visible', img:'deck-cymatics-neon.jpg', html:`<h2>Cymatics</h2><div class="cat" style="margin:-6px 0 12px">sound made visible</div><div class="txt"><p>A bass shaker excites a water surface, generating waveforms that evolve in real time with the music, projected onto the wall. Throughout the set we play the visuals too: the shaker’s frequency, and the colour and strobing of addressable lights above. It all shifts with the sleep cycle, from deep rhythmic pulses to chaotic, dreamlike distortions.</p></div>` },
      ]]] };
  },

  'projects.html'(S){
    const p = S.projects;
    const proj = (img, t, c, txt, link, label, d='') => ({ d, t, c, img, html:`<h2>${fmt(t)}</h2><div class="txt">${P(...txt)}</div><div class="cat">${esc(c)}</div>`, link, label });
    return { title: 'Projects', intro: 'Our own work, and work made with and for others.',
      groups: [
        ['Our projects', [
          proj('bsf-omnivoid-2026.jpg', p.bsf_title, p.bsf_label, [fmt(p.bsf_text)], undefined, undefined, '2026'),
          proj('tsiy-garden-duo.jpg', p.tsiy_title, p.tsiy_label, [fmt(p.tsiy_text_1)], undefined, undefined, '2023'),
          proj('dnd-cymatics-patterns.jpg', p.dnd_title, p.dnd_label, [fmt(p.dnd_text)], undefined, undefined, '2026'),
        ]],
        [cap(p.collab_heading), [
          Object.assign(proj('collab-noctambule-oilhack.jpg', 'Noctambule', 'audiovisual film with Oilhack · 2026', ['A six-minute film by the visual artist Oilhack, made to our music. Every image was made by hand in an aquarium with inks and fluids, and filmed up close. December 2026.'], 'https://www.youtube.com/watch?v=IkL7et_auXM', 'Watch'), { wide:true, yt:['IkL7et_auXM',0,'Noctambule · Oilhack × pause.dxa'] }),
          Object.assign(proj('remix-celestial-awe.jpg', 'Celestial Awe (pause.dxa Remix)', 'remix of Rumpistol’s track · 2026', ['Our remix of Rumpistol’s Celestial Awe, from the Nebula remixes on The Rust Music. Released 9 December 2026.'], 'https://www.youtube.com/watch?v=38myC3A1t78', 'Listen'), { full:true, yt:['38myC3A1t78',0,'Celestial Awe (pause.dxa Remix) · Rumpistol'] }),
          proj('collab-garam-roti.jpg', p.garam_title, p.garam_label, [fmt(p.garam_text)], p.garam_link, 'More'),
          proj('collab-jnana-nada.jpg', p.jnana_title, p.jnana_label, [fmt(p.jnana_text)], p.jnana_link, 'Listen'),
          Object.assign(proj('collab-song-mothers-soul.jpg', p.film_title, p.film_label, [fmt(p.film_text)], p.film_link, 'More'), { full:true }),
        ]],
      ] };
  },

  'cymatics.html'(S){
    const c = S.cymatics;
    const ins = (img, vid, t, x) => ({ d:'', t, c:'', video:'cymatics/'+vid, poster:'cymatics/'+img, wide:true, html:`<h2>${fmt(t)}</h2><div class="txt">${P(fmt(x))}</div>` });
    return { title: 'Cymatics', intro: fmt(c.intro),
      groups: [['', [
        ins('water-ime.jpg','water-ime.mp4',c.water_title,c.water_text),
        ins('chladni-hex.jpg','chladni-hex.mp4',c.chladni_title,c.chladni_text),
        ins('eidophone-demo.jpg','eidophone-demo.mp4',c.eido_title,c.eido_text),
      ]]],
      start: { wide:true, html:`<h2>Cymatics</h2><div class="txt">${P(fmt(c.text))}</div><p class="cat">Choose one on the left to watch it.</p>` } };
  },

  'performances.html'(S, G){
    const years = [...new Set(G.map(g => g.year))];
    const up = G.filter(isUpcoming).reverse();
    return { title: 'Performances', intro: fmt(S.performances.intro),
      pills: `<button class="pill on" data-y="all">All</button>${years.map(y=>`<button class="pill" data-y="${y}">${y}</button>`).join('')}<button class="pill" data-places>Where we have played</button>`,
      groups: [['', G.map((g,i) => Object.assign(gigItem(g, i), { year: g.year }))]],
      start: up.length ? Object.assign(gigItem(up[0], 0), {}) : null,
      places: { wide:true, html:`<h2>Where we have played</h2><div class="grid2"><p class="cat">Places</p><ul class="cols">${S.performances.places.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
        <p class="cat">Venues</p><ul class="cols">${S.performances.venues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>` } };
  },

  'listen.html'(S){
    return { title: 'Listen', intro: 'Sets, pieces and loops.',
      pills: `<a class="pill" href="https://pausedxa.bandcamp.com/">Bandcamp</a><a class="pill" href="https://soundcloud.com/dxa770">SoundCloud</a>`,
      groups: [
        ['Sets', [
          { d:'Jun 2026', t:'dhrupad and drones', c:'Refuge Worldwide · radio', img:'set-refuge-nomads.jpg', wide:true, html:`<h2>dhrupad and drones</h2><div class="txt"><p>An hour on Refuge Worldwide, Berlin, on air 22 June 2026.</p><p class="cat">Photo: Shrey Gupta, Magnetic Nomads</p></div>`, link:'https://refugeworldwide.com/radio/dhrupad-and-drones-pause-dxa-22-jun-2026', label:'Listen on Refuge' },
          { d:'Jul 2026', t:'Future Intel, The Hague', c:'live broadcast · video', img:'set-future-intel-hague.jpg', wide:true, html:`<h2>Future Intel, The Hague</h2><div class="txt"><p>Live broadcast, 16 July 2026.</p></div>`, link:'https://www.youtube.com/watch?v=cVjc865nz4I', label:'Watch on YouTube' },
          { d:'Feb 2026', t:'Live at Omnivoid ed.005', c:'Aura Studios, Chennai · video', img:'set-omnivoid-live.jpg', wide:true, html:`<h2>Live at Omnivoid ed.005</h2><div class="txt"><p>Bedtime Sonic Fables with water cymatics. Aura Studios, Chennai, 7 February 2026.</p></div>`, link:'https://youtu.be/xvVE1rS0Ldc', label:'Watch on YouTube' },
        ]],
        ['Bandcamp', [
          { d:'2023', t:'pause', c:'sound immersion', wide:true,
            html:`<h2>pause</h2><div class="txt"><p>sound immersion · 2023</p></div><iframe title="pause on Bandcamp" style="border:0;width:100%;height:120px;margin-top:10px" src="https://bandcamp.com/EmbeddedPlayer/track=2429449998/size=large/bgcol=f4f3f0/linkcol=1d1e1c/tracklist=false/artwork=small/transparent=true/" seamless></iframe>`,
            link:'https://pausedxa.bandcamp.com/track/pause', label:'Open on Bandcamp' },
        ]],
        ['Sleep audio series', ['forest bathing','spacious silence','terra luna','water drifting'].map(t => ({ d:'2026', t, c:'Nāda for Sleep · Jñāna', img:'collab-jnana-nada.jpg', full:true,
          html:`<h2>${t}</h2><div class="txt"><p>One of four long-form tracks we made for Jñāna’s Nāda for Sleep series, weaving Dhrupad vocals with electronic drones. Released in January 2026.</p></div>`,
          link:S.projects.jnana_link, label:'Listen on Jñāna' }))],
        ['SoundCloud', TRACKS.map(([t,s,id]) => ({ d:(s.match(/\d{4}/)||[''])[0], t, c:s.replace(/ ?· ?\d{4}|\d{4}/,'') || 'track', wide:true,
          html:`<h2>${esc(t)}</h2><div class="txt"><p>${esc(s)}</p></div><iframe title="${esc(t)}" width="100%" height="166" style="border:0;margin-top:10px" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent('https://soundcloud.com/dxa770/'+id)}&color=%231d1e1c&visual=false&show_comments=false"></iframe>`,
          link:'https://soundcloud.com/dxa770/'+id, label:'Open on SoundCloud' }))],
        ['Remixes', [
          { d:'Dec 2026', t:'Celestial Awe (pause.dxa Remix)', c:'Rumpistol · Nebula remixes', img:'remix-celestial-awe.jpg', full:true,
            html:`<h2>Celestial Awe (pause.dxa Remix)</h2><div class="txt"><p>Our remix of Rumpistol’s Celestial Awe, from the Nebula remixes on The Rust Music. Released 9 December 2026.</p></div>`, link:'https://www.youtube.com/watch?v=38myC3A1t78', label:'Listen', yt:['38myC3A1t78',0,'Celestial Awe (pause.dxa Remix) · Rumpistol'] },
        ]],
      ] };
  },

  'features.html'(S){
    const f = S.features;
    return { title: 'Features', intro: 'Films, articles and conversations about our work.',
      groups: [['', [
        { d:'Dec 2026', t:'In conversation with Anandit Sachdev', c:'Serendipity Arts Festival', img:'feature-serendipity-chat.jpg', wide:true, html:`<h2>In conversation with Anandit Sachdev</h2><div class="txt"><p>A conversation with music playback at The Public Ear listening lab, curated by Antariksh Radio. Art Park, Panjim, 18 December 2026.</p></div>`, link:'https://www.youtube.com/watch?v=_rUzKVi2R2g', label:'Watch', yt:['_rUzKVi2R2g',0,'In conversation with Anandit Sachdev · The Public Ear'] },
        { d:'Oct 2026', t:f.arte_title, c:'ARTE · Tracks', img:'arte-tracks-sahitya.jpg', wide:true, html:`<h2>${fmt(f.arte_title)}</h2><div class="txt">${P(fmt(f.arte_text))}</div>`, link:'https://www.youtube.com/watch?v=lc6LdH6_oPU&t=720s', label:'Watch', yt:['lc6LdH6_oPU',720,'ARTE · Tracks'] },
        { d:'Apr 2024', t:f.homegrown_title, c:'Homegrown', img:'deck-hands.jpg', wide:true, html:`<h2>${fmt(f.homegrown_title)}</h2><div class="txt">${P(fmt(f.homegrown_text))}</div>`, link:'https://homegrown.co.in/homegrown-explore/classic-meets-avant-garde-dhrupad-x-abelton-are-coming-together-at-this-mumbai-event', label:'Read on Homegrown' },
      ]]] };
  },

  'contact.html'(S){
    const w = S.work_with_us;
    const mail = { wide:true, html:`<h2>Write to us</h2><p style="margin:18px 0 10px"><a class="email" href="mailto:${EMAIL}">${EMAIL}</a></p><p class="cat">Email only.</p>` };
    return { title: 'Work with us', intro: fmt(S.contact.text),
      pills: `<a class="pill" href="mailto:${EMAIL}">${EMAIL}</a>`,
      start: mail,
      groups: [['', [1,2,3,4].map(i => ({ d:'0'+i, t:w['card_'+i+'_title'], c:'', wide:true, img:['deck-palace.jpg','nomads-immersion-2.jpg','deck-cymatics-blue.jpg','deck-hands.jpg'][i-1],
        html:`<h2>${esc(w['card_'+i+'_title'])}</h2><div class="txt">${P(fmt(w['card_'+i+'_text']))}</div><p style="margin-top:26px"><a class="email" href="mailto:${EMAIL}">${EMAIL}</a></p>` }))]] };
  },
};

/* ---------- small YouTube player, bottom right (Home live set, features) ---------- */
function mini(id, start, cap, toggle){
  let m = document.querySelector('.mini');
  if (m) { const same = m.dataset.id === id; m.remove(); if (same && toggle) return; }
  m = document.createElement('div'); m.className = 'mini'; m.dataset.id = id;
  m.innerHTML = `<div class="bar"><span>${esc(cap)}</span><button aria-label="Close">×</button></div>
    <iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? '&start=' + start : ''}" title="${esc(cap)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  m.querySelector('button').onclick = () => m.remove();
  document.body.appendChild(m);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-yt]'); if (b) mini(b.dataset.yt, +b.dataset.start, b.dataset.cap); });

/* ---------- rendering ---------- */
function detailHTML(it){
  if (!it) return '';
  const media = it.video
    ? `<div class="media"><video src="${A(it.video)}" poster="${A(it.poster)}" muted loop playsinline autoplay></video></div>`
    : it.img ? `<div class="media${it.full?' full':''}${it.logo?' logo':''}"><img src="${A(it.img)}" alt=""></div>` : '';
  const go = it.yt ? `<button class="go" data-yt="${it.yt[0]}" data-start="${it.yt[1]||0}" data-cap="${esc(it.yt[2]||'')}">▶ ${esc(it.label || 'Watch')}</button>`
    : it.link ? `<a class="go" href="${esc(it.link)}">${esc(it.label || 'More')} ↗</a>` : '';
  return `<div class="detail${it.wide || !media ? ' wide' : ''}">${media}<div>${it.html}${go}</div></div>`;
}

function frame(page){
  const rail = document.createElement('div'); rail.className = 'rail';
  rail.innerHTML = `<button aria-label="Open menu"><svg width="26" height="22" viewBox="0 0 26 22" fill="currentColor"><rect y="1" width="26" height="3"/><rect y="9.5" width="26" height="3"/><rect y="18" width="26" height="3"/></svg></button><a class="vert" href="performances.html">Everything</a>`;
  const top = document.createElement('header'); top.className = 'top';
  top.innerHTML = `<nav>${NAV.map(([h,t]) => `<a href="${h}"${h===page?' aria-current="page"':''}>${t}</a>`).join('')}</nav><a class="mark brand" href="index.html">pause.dxa</a>`;
  const menu = document.createElement('div'); menu.className = 'menu';
  menu.innerHTML = `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><circle cx="0" cy="500" r="1000" fill="#1d1e1c"/><g fill="none" stroke="#f4f3f0" stroke-width="1.3"><circle cx="0" cy="500" r="300"/><circle cx="0" cy="500" r="560"/><circle cx="0" cy="500" r="820"/></g></svg>
    <button class="x" aria-label="Close menu"><svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" stroke-width="2.6"><path d="M2 2l18 18M20 2L2 20"/></svg></button>
    <div class="lists">
      <div><div class="h">pages</div>${NAV.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}</div>
      <div><div class="h">listen</div><a href="listen.html">Sets</a><a href="https://pausedxa.bandcamp.com/">Bandcamp</a><a href="https://soundcloud.com/dxa770">SoundCloud</a><a href="https://refugeworldwide.com/radio/dhrupad-and-drones-pause-dxa-22-jun-2026">Refuge Worldwide</a></div>
      <div><div class="h">contact</div><a href="mailto:${EMAIL}">${EMAIL}</a><a href="https://www.instagram.com/pause.dxa/">Instagram</a></div>
    </div><a class="mark brand" href="index.html">pause.dxa</a>`;
  const tick = document.createElement('div'); tick.className = 'ticker';
  document.body.prepend(rail, top, menu); document.body.append(tick);
  rail.querySelector('button').onclick = () => menu.classList.add('open');
  menu.querySelector('.x').onclick = () => menu.classList.remove('open');
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.classList.remove('open'); });
  return tick;
}

function fillTicker(tick, G){
  const up = G.filter(isUpcoming).reverse()[0];
  const bits = [
    up && `<a href="performances.html">Next: ${esc(up.title)}, ${esc(up.place.split('·')[0].trim())}, ${esc(up.date)} ${up.year}</a>`,
    `<a href="listen.html">Listen</a>`, `<a href="https://pausedxa.bandcamp.com/">Bandcamp</a>`, `<a href="https://soundcloud.com/dxa770">SoundCloud</a>`,
    `<a href="https://www.instagram.com/pause.dxa/">Instagram</a>`, `<a class="lc" href="mailto:${EMAIL}">${EMAIL}</a>`,
    `<a href="index.html"><span class="brand">pause.dxa</span> · Dhrupad and electronic soundscapes · Auroville</a>`,
  ].filter(Boolean).join('');
  tick.innerHTML = `<div class="belt">${bits}${bits}</div>`;
}

function render(def){
  const main = document.querySelector('main');
  const flat = []; let html = '';
  def.groups.forEach(([name, items]) => {
    if (!items.length) return;
    if (name) html += `<div class="group">${esc(name)}</div>`;
    html += `<ul class="rows${items.every(it => !it.d) ? ' nod' : ''}">${items.map(it => { flat.push(it); const i = flat.length-1;
      return `<li class="row" data-i="${i}"${it.year?` data-y="${it.year}"`:''} tabindex="0"><span class="d">${esc(it.d)}</span><span class="t">${fmt(it.t)}</span><span class="c">${esc(it.c)}</span></li>`; }).join('')}</ul>`;
  });
  const title = def.brandTitle ? `<span class="brand">${esc(def.title)}</span>` : esc(def.title);
  main.innerHTML = `<section class="panel"><div class="head"><h1>${title}</h1>${def.intro?`<p class="intro">${def.intro}</p>`:''}${def.pills?`<div class="pills">${def.pills}</div>`:''}</div>${html}</section><section class="pane" aria-live="polite"></section>`;

  const pane = main.querySelector('.pane'), rows = [...main.querySelectorAll('.row')];
  const phone = () => matchMedia('(max-width:900px)').matches;
  let chosen = null;
  let shown = null, back = 0;
  const show = it => { shown = it; pane.innerHTML = detailHTML(it); };
  const choose = (row) => {
    rows.forEach(r => r.classList.toggle('on', r === row));
    chosen = row ? flat[+row.dataset.i] : null;
    main.querySelectorAll('.inline').forEach(n => n.remove());
    if (row && phone()) { const box = document.createElement('div'); box.className = 'inline'; box.innerHTML = detailHTML(chosen); row.after(box); }
    else show(chosen || def.start || flat[0]);
  };
  rows.forEach(r => {
    r.onmouseenter = () => { if (phone() || flat[+r.dataset.i].still) return; clearTimeout(back); if (shown !== flat[+r.dataset.i]) show(flat[+r.dataset.i]); };
    r.onclick = () => { if (!phone() && flat[+r.dataset.i].still) return; choose(r.classList.contains('on') && phone() ? null : r); };
    r.onkeydown = e => { if (e.key === 'Enter') r.click(); };
  });
  // the pane keeps the last hovered item when the mouse leaves the list (Harsh, 24 Dec)
  show(def.start || flat[0]);

  // year filter + places on the performances page
  main.querySelectorAll('.pill[data-y]').forEach(b => b.onclick = () => {
    main.querySelectorAll('.pill[data-y],.pill[data-places]').forEach(x => x.classList.toggle('on', x === b));
    rows.forEach(r => r.style.display = (b.dataset.y === 'all' || r.dataset.y === b.dataset.y) ? '' : 'none');
  });
  const pl = main.querySelector('.pill[data-places]');
  if (pl) pl.onclick = () => { main.querySelectorAll('.pill').forEach(x => x.classList.toggle('on', x === pl)); chosen = def.places; rows.forEach(r=>r.classList.remove('on'));
    if (phone()) { main.querySelectorAll('.inline').forEach(n=>n.remove()); const box=document.createElement('div'); box.className='inline'; box.innerHTML=detailHTML(def.places); main.querySelector('.head').after(box); } else show(def.places); };

  // home: press to listen
  const lb = main.querySelector('#listen');
  if (lb) { const au = new Audio(A('audio/velvet-loop.m4a')); au.loop = true;
    lb.onclick = () => { au.paused ? au.play() : au.pause(); lb.lastChild.textContent = au.paused ? 'press to listen' : 'pause'; lb.classList.toggle('on', !au.paused); }; }

  // home: press to watch live set — Omnivoid ed.005 opens in the small player, bottom right
  const wb = main.querySelector('#watch');
  if (wb) wb.onclick = () => { if (lb && lb.classList.contains('on')) lb.click(); mini('xvVE1rS0Ldc', 0, 'Live at Omnivoid ed.005 · Aura Studios, Chennai', true); };
}


/* ---------- opening: the pause.dxa sand plate, then it closes into the dark panel ----------
   Plays when Home is opened from outside the site (or with ?intro). Click, key or scroll skips it. */
function intro(){
  const fromSite = document.referrer && new URL(document.referrer).origin === location.origin;
  if (document.body.dataset.page !== 'index.html' || (fromSite && !/[?&]intro/.test(location.search))) return null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.createElement('div'); el.className = 'opening';
  el.innerHTML = `<canvas></canvas><div class="in-t"><h1>pause<span>.</span>dxa</h1><p>dhrupad <em>and</em> electronic soundscapes</p></div><button class="in-skip">enter</button>`;
  document.body.appendChild(el); document.body.classList.add('opening-on');
  const cv = el.querySelector('canvas'), cx = cv.getContext('2d');
  let W, H, Pt = [], m = 1, n = 2, run = true;
  const modes = [[1,2],[2,3],[3,5]];
  const size = () => { const dpr = Math.min(devicePixelRatio||1, 1.5); W = cv.width = innerWidth*dpr; H = cv.height = innerHeight*dpr;
    Pt = Array.from({length: Math.min(5200, Math.floor(W*H/380))}, () => [Math.random(), Math.random()]); };
  const chl = (x,y) => Math.cos(n*Math.PI*x)*Math.cos(m*Math.PI*y) - Math.cos(m*Math.PI*x)*Math.cos(n*Math.PI*y);
  const t0 = performance.now();
  const draw = t => {
    const k = Math.max(0, Math.min(2, Math.floor((t - t0) / 1900))); const [tm, tn] = modes[k];
    m += (tm-m)*.06; n += (tn-n)*.06;
    cx.fillStyle = 'rgba(29,30,28,.32)'; cx.fillRect(0,0,W,H);
    cx.fillStyle = 'rgba(255,255,255,.85)'; const sz = Math.max(1.4, W/900);
    for (const p of Pt){ const v = Math.abs(chl(p[0],p[1])); p[0] += (Math.random()-.5)*v*.045; p[1] += (Math.random()-.5)*v*.045;
      if (p[0]<0||p[0]>1||p[1]<0||p[1]>1){ p[0]=Math.random(); p[1]=Math.random(); } cx.fillRect(p[0]*W, p[1]*H, sz, sz); }
    if (run && !still) requestAnimationFrame(draw);
  };
  size(); if (still) { n = 5; m = 3; for (let i=0;i<200;i++) draw(t0+4000); } else requestAnimationFrame(draw);
  let done = false;
  const close = () => {
    if (done) return; done = true;
    const panel = document.querySelector('.panel');
    if (panel && !matchMedia('(max-width:900px)').matches) {
      const r = panel.getBoundingClientRect();
      el.style.clipPath = `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`;
    }
    el.classList.add('out');
    setTimeout(() => { run = false; el.remove(); document.body.classList.remove('opening-on'); }, 1700);
  };
  const timer = setTimeout(close, still ? 1800 : 4600);
  const skip = () => { clearTimeout(timer); close(); };
  el.addEventListener('click', skip); addEventListener('keydown', skip, {once:true}); addEventListener('wheel', skip, {once:true, passive:true}); addEventListener('touchmove', skip, {once:true, passive:true});
  return el;
}

(async () => {
  intro();
  const page = document.body.dataset.page;
  const tick = frame(page);
  const [S, gj] = await Promise.all([fetch(ROOT+'content/site.json',{cache:'no-cache'}).then(r=>r.json()), fetch(ROOT+'content/gigs.json',{cache:'no-cache'}).then(r=>r.json())]);
  const G = gj.performances;
  fillTicker(tick, G);
  render(PAGES[page](S, G));
})();
