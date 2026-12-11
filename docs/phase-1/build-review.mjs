import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { common, scenes, films, pages, notes } from './content.mjs';

const dir = fileURLToPath(new URL('.', import.meta.url));
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const plain = (s) => s.replace(/<\/?em>/g, '');
const media = (s) => `../../public/media/${s}`;
const mark = (n) => `<span class="review-marker" aria-label="Layout annotation ${n}">${n}</span>`;
const btn = (label, href, secondary = false) => `<a class="button ${secondary ? 'button-outline' : 'button-primary'}" href="${href}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
const textLink = (label, href) => `<a class="text-link" href="${href}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
const head = (eyebrow, title, intro = '') => `<header class="draft-section-head"><p class="eyebrow">${esc(eyebrow)}</p><h2>${title}</h2>${intro ? `<p>${esc(intro)}</p>` : ''}</header>`;

function nav(current) {
  const links = [['Clubs', 'clubs.html', 'clubs'], ['College Athletics', 'college.html', 'college'], ['Films', 'https://kproductions.net/films/'], ['Posters', 'home.html#posters'], ['Premieres', 'https://kproductions.net/premieres/mansfield-2026/']];
  const items = links.map(([label, href, key]) => `<a href="${href}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`).join('') + '<a class="nav-cta" href="#project">Start a Project ↗</a>';
  return `<a class="skip-link" href="#main">Skip to content</a><header class="masthead"><div class="shell header-inner"><a class="brand" href="home.html" aria-label="K Productions home"><img src="${media('logo-light.svg')}" alt="" width="49" height="42"><span class="brand-signature">Glories. Stories.<br>In Motion</span></a><nav class="draft-desktop-nav" aria-label="Primary">${items}</nav><details class="draft-mobile-nav"><summary>Menu</summary><nav aria-label="Primary mobile">${items}</nav></details></div></header>`;
}

function document(key, body) {
  const p = pages[key];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="${esc(p.description)}"><title>Phase 1 draft — ${esc(p.title)}</title><link rel="icon" href="${media('favicon.svg')}"><link rel="stylesheet" href="../../src/styles/site.css"><link rel="stylesheet" href="review-page.css"></head><body data-review-page="${key}">${nav(key)}<main id="main">${body}</main><footer class="footer"><div class="shell footer-inner"><a class="brand" href="home.html"><img src="${media('logo-light.svg')}" width="49" height="42" alt="K Productions"><span class="brand-signature">Glories. Stories.<br>In Motion</span></a><p>© 2026 K Productions</p></div></footer><script src="review-behavior.js"></script></body></html>`;
}

function card(key, description = true) {
  const f = films[key];
  return `<article class="film draft-proof"><a class="film-image${f.portrait ? ' draft-portrait-preview' : ''}" href="${f.video}" target="_blank" rel="noopener noreferrer"><img src="${media(f.image)}" alt="${esc(f.title)} — ${esc(f.product)} portfolio artwork" loading="lazy"><span class="image-button">▶ Watch ${esc(f.title)}</span></a><p class="eyebrow">${esc(f.product)}</p><h3>${esc(f.title)}</h3><p class="sample-label">${esc(f.detail)}</p>${description ? `<p>${esc(f.copy)}</p>` : ''}${textLink(`Explore ${f.product}`, `https://kproductions.net/films/#${f.catalog}`)}</article>`;
}

function quote() {
  return `<section class="testimonial-strip"><div class="shell draft-quote"><p class="eyebrow">From the room</p><figure><blockquote><p>“${esc(common.quote[0])}”</p></blockquote><figcaption>${esc(common.quote[1])} <span>· ${esc(common.quote[2])}</span></figcaption></figure></div></section>`;
}

function scene(i) {
  const s = scenes[i];
  return `<div class="scene-layout" data-scene-panel="${i}"><figure><div class="scene-placeholder ${i === 1 ? 'facility' : 'banquet'}"><div class="scene-screen"><img src="${media('tonight-we-fight.webp')}" alt="Tonight We Fight — actual Mansfield portfolio still"></div><img class="scene-poster" src="${media('mansfield-poster-small.webp')}" alt="Actual Mansfield season poster shown in the proposed scene"><span class="scene-room-label">${i === 0 ? 'BANQUET / AWARDS ROOM' : 'COLLEGE FACILITY / TOUR ROUTE'}</span></div><figcaption class="review-asset-label">${esc(s.plan)}</figcaption></figure><div class="scene-copy"><p class="eyebrow">${esc(s.label)}</p><h3>${esc(s.title)}</h3><p>${esc(s.copy)}</p><p class="review-asset-label">${esc(s.caption)}</p></div></div>`;
}

function widget() {
  return `<section class="draft-college-feature" id="college"><div class="shell section">${mark(3)}${head('College Athletics', pages.home.collegeTitle, pages.home.collegeIntro)}<div class="scene-controls" aria-label="Scene preview"><button type="button" data-scene="0" aria-pressed="true">For your athletes</button><button type="button" data-scene="1" aria-pressed="false">For future athletes</button><button type="button" disabled title="Automatic rotation and pause/play behavior are specified for Phase 4">Ⅱ Pause</button></div><p class="review-asset-label">Layout review: choose either scene. Automatic rotation and pause/play are specified for Phase 4.</p>${scene(0)}${scene(1)}${textLink('Explore college productions', 'college.html')}</div></section>`;
}

function production() {
  return `<div class="draft-production"><h3>${esc(common.productionTitle)}</h3><p>${esc(common.production)}</p></div>`;
}

function processBlock() {
  return `<ol class="draft-process">${common.process.map(([title, copy], i) => `<li><span class="step-no">0${i + 1}</span><h3>${esc(title)}</h3><p>${esc(copy)}</p></li>`).join('')}</ol>`;
}

function inquiry(key, annotation) {
  return `<section class="project-section" id="project"><div class="shell section draft-inquiry">${mark(annotation)}<div>${head('Start a project', common.inquiryTitle)}<p>${esc(pages[key].projectIntro || common.inquiry)}</p><div class="actions">${btn(common.inquiryButton, '#inquiry-preview')}</div><p class="small-muted">${esc(common.inquiryHelp)}</p></div><details id="inquiry-preview" class="review-inquiry"><summary>Review-only inquiry preview</summary><p class="review-asset-label">Field draft for Phase 5. No live form connection or submission.</p><dl>${common.fields.map(([label, required]) => `<div><dt>${esc(label)}</dt><dd>${esc(required)}</dd></div>`).join('')}</dl></details></div></section>`;
}

function studio(annotation, showProduction = true) {
  return `<section class="shell section">${mark(annotation)}${head('K Productions · Mansfield, Massachusetts', common.studioTitle)}<div class="${showProduction ? "draft-two-col" : "draft-studio-copy"}"><div><p>${esc(common.studio)}</p><p>${esc(common.travel)}</p><p>${esc(common.music)}</p></div>${showProduction ? production() : ""}</div></section>`;
}

function clubFeature() {
  const p = pages.home;
  return `<section class="shell section draft-club-feature" id="clubs">${mark(2)}${head('Club sports', p.clubTitle)}<div class="draft-club-invitation"><p>${esc(p.clubIntro)}</p>${textLink(p.clubCta, 'clubs.html')}</div></section>`;
}

function home() {
  const p = pages.home;
  return document('home', `<section class="hero">${mark(1)}<div class="hero-media"><picture><source media="(max-width:680px)" srcset="${media('mansfield-team-small.webp')}"><img src="${media('mansfield-team.webp')}" width="1440" height="810" alt="Mansfield Girls Soccer production still"></picture></div><div class="shell hero-inner"><div class="hero-copy"><p class="eyebrow">${esc(p.eyebrow)}</p><h1>${p.headline}</h1><p class="hero-deck">${esc(p.deck)}</p><div class="actions">${btn(p.primary, 'https://www.youtube.com/playlist?list=PLZdt0flYipDw')}${btn(p.secondary, '#project', true)}</div></div></div><div class="hero-credit"><span>2026 PRODUCTION STILL</span><span>Mansfield Girls Soccer</span></div></section>${quote()}${clubFeature()}${widget()}<section class="shell section" id="films">${mark(4)}${head('Team films · Mansfield portfolio', p.filmTitle, p.filmIntro)}<div class="home-film-grid">${['season', 'senior', 'ending'].map(k => card(k)).join('')}</div></section><section class="spotlight-section" id="spotlights"><div class="shell">${head('Spotlights', p.spotlightTitle, p.spotlightIntro)}<div class="draft-two-col">${card('athlete')}${card('story')}</div><p class="draft-follow-link">${textLink('See all athlete and coach stories', 'https://kproductions.net/films/#spotlights')}</p></div></section><section class="poster-section" id="posters"><div class="shell poster-layout">${mark(5)}<figure class="poster-art"><a href="${media('mansfield-poster-detail.webp')}" target="_blank"><img src="${media('mansfield-poster.webp')}" width="900" height="1350" loading="lazy" alt="2026 Mansfield Girls Soccer season poster"></a><figcaption>${esc(common.posterCredit)}</figcaption></figure><div class="poster-copy"><p class="eyebrow">Custom season posters</p><h2>${p.posterTitle}</h2><p>${esc(p.posterCopy)}</p><p>${esc(p.posterScope)}</p>${textLink('Talk to us about a poster', '#project')}</div></div></section><section class="shell section draft-two-col" id="premieres"><div>${head('Mansfield premiere · November 17, 2026', p.premiereTitle, p.premiereCopy)}${textLink('See the Mansfield premiere', 'https://kproductions.net/premieres/mansfield-2026/')}</div><figure><a href="https://kproductions.net/premieres/mansfield-2026/"><img src="${media('senior-tribute-reactions.webp')}" width="1280" height="720" alt="Mansfield banquet audience reactions" loading="lazy"></a><figcaption>Authentic Mansfield banquet evidence · 2026</figcaption></figure></section>${studio(6)}${inquiry('home', 6)}`);
}

function intro(key) {
  const p = pages[key];
  return `<section class="draft-page-hero"><div class="shell section">${mark(1)}<div class="draft-hero-grid"><div><p class="eyebrow">${esc(p.eyebrow)}</p><h1>${p.headline}</h1><p class="draft-deck">${esc(p.deck)}</p><div class="actions">${btn(p.primary, '#project')}${btn(p.secondary, key === 'clubs' ? '#proof' : '#applications', true)}</div></div><figure><img src="${media('tonight-we-fight.webp')}" width="1200" height="675" alt="Mansfield teammates celebrate in the Tonight We Fight portfolio example"><figcaption>Mansfield Girls Soccer · Tonight We Fight (2025)<br>Current portfolio evidence; ${key === 'college' ? 'college application imagery is illustrative.' : 'shown as a transferable storytelling example.'}</figcaption></figure></div></div></section>`;
}

function purposes(key) {
  const p = pages[key];
  return `<section class="shell section" id="applications">${mark(2)}${head(key === 'clubs' ? 'Connection and discovery' : 'Two purposes', p.purposeTitle)}<div class="draft-purpose-grid">${p.purposes.map(([label, title, copy]) => `<article><p class="eyebrow">${esc(label)}</p><h3>${esc(title)}</h3><p>${esc(copy)}</p></article>`).join('')}</div></section>`;
}

function offers(key) {
  const p = pages[key];
  return `<section class="draft-band"><div class="shell section">${mark(3)}${head('The productions', p.offerTitle, p.offerIntro)}<div class="draft-offer-grid ${key === 'college' ? 'four' : ''}">${p.offers.map(([title, copy]) => `<article><h3>${esc(title)}</h3>${key === 'college' && title === 'Poster artwork' ? `<div class="draft-offer-poster"><figure><img src="${media('mansfield-poster-small.webp')}" width="500" height="750" loading="lazy" alt="Actual Mansfield season poster, shown whole"><figcaption>${esc(common.posterCredit)}</figcaption></figure><p>${esc(copy)}</p></div>` : `<p>${esc(copy)}</p>`}</article>`).join('')}</div></div></section>`;
}

function proof(key, annotation) {
  const p = pages[key];
  return `<section class="shell section" id="proof">${mark(annotation)}${head('Mansfield portfolio', p.proofTitle, common.proofIntro)}<div class="draft-proof-grid">${p.proofKeys.map(k => card(k)).join('')}</div><p class="draft-follow-link">${textLink('Explore the full film catalog', 'https://kproductions.net/films/')} ${textLink('See the Mansfield premiere', 'https://kproductions.net/premieres/mansfield-2026/')}</p></section>`;
}

function club() {
  const p = pages.clubs;
  return document('clubs', `${intro('clubs')}${purposes('clubs')}<section class="shell section draft-short-section">${head('The storytelling', p.storyTitle)}<div class="draft-pillar-grid">${p.pillars.map(([title, copy]) => `<article><h3>${title}</h3><p>${esc(copy)}</p></article>`).join('')}</div></section>${offers('clubs')}<section class="shell section"><div class="draft-two-col"><div>${head('A focused first project', p.pilotTitle, p.pilot)}</div><aside class="draft-callout"><h3>Club projects. Individual stories.</h3><p>${esc(p.commissions)}</p></aside></div></section>${proof('clubs', 4)}<section class="draft-band"><div class="shell section">${mark(5)}${head('Working together', common.productionTitle, common.production)}${processBlock()}</div></section>${studio(5, false)}${inquiry('clubs', 5)}`);
}

function college() {
  const p = pages.college;
  return document('college', `${intro('college')}${purposes('college')}${offers('college')}<section class="shell section">${mark(4)}<div class="draft-two-col"><div>${head('Coaches · Communications · Athletics leadership', p.staffTitle, p.staff)}</div><aside class="draft-callout"><h3>One useful starting point.</h3><p>${esc(p.start)}</p></aside></div></section>${proof('college', 4)}<section class="draft-band"><div class="shell section">${mark(5)}${head('Working together', common.productionTitle, common.production)}${processBlock()}<div class="draft-compliance"><h3>General program marketing</h3><p>${esc(common.compliance)}</p></div></div></section>${studio(5, false)}${inquiry('college', 6)}`);
}

const review = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Phase 1 — K Productions messaging and layouts</title><link rel="stylesheet" href="review-shell.css"></head><body><header class="review-toolbar"><div><strong>K Productions · Phase 1</strong><p>Draft copy and layout review · December 11, 2026 · Not a release build</p></div><div class="review-controls"><label>Page <select id="page"><option value="home">Homepage</option><option value="clubs">Clubs</option><option value="college">College Athletics</option></select></label><label>Viewport <select id="width"><option value="fit">Fit available space</option><option value="390">Phone · 390px</option><option value="820">Tablet · 820px</option></select></label><a id="standalone" href="home.html" target="_blank">Open layout separately ↗</a></div></header><main class="review-workspace"><aside class="review-notes"><h1>Review the hierarchy.</h1><p>The draft reuses the existing colors, type, logo, and portfolio imagery. New scene images belong to Phase 2.</p><p id="actual-width"></p><ol id="notes"></ol><h2>Review files</h2><a href="copy.md">Complete draft copy</a><a href="layout-notes.md">Layouts, buyer paths, and checks</a><a href="README.md">Phase 1 handoff</a><p class="review-boundary">Product buttons lead to samples or the local inquiry preview. Nothing submits or changes the live site.</p></aside><section class="review-stage" aria-label="Responsive layout preview"><iframe id="preview" src="home.html" title="Homepage draft layout"></iframe></section></main><script>const notes=${JSON.stringify(notes).replaceAll('<', '\\u003c')};const frame=document.getElementById('preview'),page=document.getElementById('page'),width=document.getElementById('width');function renderNotes(){document.getElementById('notes').replaceChildren(...notes[page.value].map(([title,text])=>{const li=document.createElement('li'),strong=document.createElement('strong'),p=document.createElement('p');strong.textContent=title;p.textContent=text;li.append(strong,p);return li}));document.getElementById('standalone').href=page.value+'.html';frame.title=page.options[page.selectedIndex].text+' draft layout'}page.addEventListener('change',()=>{frame.src=page.value+'.html';renderNotes()});width.addEventListener('change',()=>{frame.style.width=width.value==='fit'?'100%':width.value+'px'});new ResizeObserver(()=>document.getElementById('actual-width').textContent='Current preview width: '+Math.round(frame.getBoundingClientRect().width)+'px').observe(frame);frame.addEventListener('load',()=>{const key=frame.contentDocument?.body.dataset.reviewPage;if(notes[key]&&page.value!==key){page.value=key;renderNotes()}});renderNotes();</script></body></html>`;

function copySnapshot() {
  const lines = ['# Phase 1 draft website copy', '', 'Draft for Keith’s review. Generated from content.mjs. This file and the HTML layouts share the same copy source. Public website files are not changed.', ''];
  const add = (heading, copy) => lines.push(`## ${heading}`, '', plain(copy), '');
  for (const [key, p] of Object.entries(pages)) {
    lines.push(`# ${p.name}`, '', `Proposed route: ${p.route}`, '', `**Page title:** ${p.title}`, '', `**Description:** ${p.description}`, '');
    add('Opening', `${p.eyebrow}\n\n${p.headline}\n\n${p.deck}\n\nPrimary: ${p.primary}. Secondary: ${p.secondary}.`);
    if (key === 'home') {
      add('Club sports', `${p.clubTitle}\n\n${p.clubIntro}\n\n${p.clubCta}`);
      add('College feature', `${p.collegeTitle}\n\n${p.collegeIntro}`);
      for (const s of scenes) add(s.label, `${s.title}\n\n${s.copy}`);
      add('Team films', `${p.filmTitle}\n\n${p.filmIntro}`);
      for (const k of ['season', 'senior', 'ending']) add(films[k].product, `${films[k].title} — ${films[k].detail}\n\n${films[k].copy}\n\n${films[k].video}`);
      add('Spotlights', `${p.spotlightTitle}\n\n${p.spotlightIntro}\n\nOne lead each: Sarah Jones (Spotlight), Kalissa (Spotlight Story). Link to all athlete and coach stories.`);
      add('Poster', `${p.posterTitle}\n\n${p.posterCopy}\n\n${p.posterScope}`);
      add('Mansfield premiere', `${p.premiereTitle}\n\n${p.premiereCopy}`);
    } else {
      add('Two purposes', p.purposeTitle);
      for (const [label, title, copy] of p.purposes) add(label, `${title}\n\n${copy}`);
      if (p.pillars) { add('Storytelling pillars', p.storyTitle); for (const [title, copy] of p.pillars) add(title, copy); }
      add('Offer introduction', `${p.offerTitle}\n\n${p.offerIntro}`);
      for (const [title, copy] of p.offers) add(title, copy);
      if (p.pilot) add('Starting project and commissioning', `${p.pilotTitle}\n\n${p.pilot}\n\n${p.commissions}`);
      if (p.staff) add('Working with your staff', `${p.staffTitle}\n\n${p.staff}\n\n${p.start}`);
      add('Proof introduction', `${p.proofTitle}\n\n${common.proofIntro}`);
      for (const k of p.proofKeys) add(films[k].product, `${films[k].title} — ${films[k].detail}\n\n${films[k].copy}\n\n${films[k].video}`);
      add('Project invitation', p.projectIntro);
    }
  }
  lines.push('# Shared studio, process, and inquiry copy', '');
  add(common.studioTitle, `${common.studio}\n\n${common.travel}\n\n${common.music}`);
  add(common.productionTitle, common.production);
  for (const [title, copy] of common.process) add(title, copy);
  add('College compliance copy — exact approved wording', common.compliance);
  add(common.inquiryTitle, `${common.inquiry}\n\n${common.inquiryHelp}\n\nButton: ${common.inquiryButton}`);
  add('Draft form prompts for Phase 5', common.fields.map(([label, state]) => `- ${label}: ${state}`).join('\n'));
  return lines.join('\n');
}

for (const [file, body] of [['home.html', home()], ['clubs.html', club()], ['college.html', college()], ['review.html', review], ['copy.md', copySnapshot()]]) writeFileSync(dir + file, body + '\n');
console.log('Generated Phase 1 copy and four review HTML files in docs/phase-1. No public routes changed.');
