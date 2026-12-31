// Writes the whole site into dist/: every page in Kurdish, Arabic and English.
//
//   node build.mjs
//
// The slides are in content/slides.json, all other texts in content/site.mjs.

import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ABOUT, CHAPTERS, HEADINGS, LANGS, SITE, UI } from './content/site.mjs'

const root = dirname(fileURLToPath(import.meta.url))
const dist = join(root, 'dist')
const slides = JSON.parse(readFileSync(join(root, 'content/slides.json'), 'utf8'))

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const digits = (n, lang) => (lang === 'en' ? String(n) : String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]))
const say = (text, lang, values = {}) => text[lang].replace(/\{(\w+)\}/g, (_, k) => digits(values[k], lang))
const address = (lang, page) => LANGS[lang].base + page
const file = (chapter) => `${chapter.id}.html`
// Each picture is there three times: large, `-s` for the page and `-t` for lists.
const picture = (chapter, n, size = '') => `/pictures/${chapter.id}/${n}${size}.webp`
const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`
const SYMBOLS = `<svg style="display:none" aria-hidden="true">
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.800v2M12 19.200v2M2.800 12h2M19.200 12h2M5.500 5.500l1.400 1.400M17.100 17.100l1.400 1.400M18.500 5.500l-1.400 1.400M6.900 17.100l-1.400 1.400"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.200A8.200 8.200 0 0 1 9.800 4 8.200 8.200 0 1 0 20 14.200z"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.800" cy="10.800" r="6.300"/><path d="m15.600 15.600 4.600 4.600"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
<symbol id="i-print" viewBox="0 0 24 24"><path d="M7 8.500V3.800h10v4.700M7 17H5.500A1.500 1.500 0 0 1 4 15.500v-5.500a1.500 1.500 0 0 1 1.500-1.500h13A1.500 1.500 0 0 1 20 10v5.500a1.500 1.500 0 0 1-1.500 1.500H17M7 14h10v6.200H7z"/></symbol>
</svg>`

check()

const style = readFileSync(join(root, 'src/style.css'), 'utf8')
const script = readFileSync(join(root, 'src/app.js'), 'utf8')
const worker = readFileSync(join(root, 'src/sw.js'), 'utf8')
const stamp = (text) => createHash('sha256').update(text).digest('hex').slice(0, 10)
// Browsers keep the pictures for the time without a connection. New ones need a new address, or the kept
// ones would be shown for ever.
const PICTURES = stamp(
  CHAPTERS.flatMap((c) => readdirSync(join(root, 'pictures', c.id)).sort().map((f) => stamp(readFileSync(join(root, 'pictures', c.id, f))))).join(''),
).slice(0, 8)
const shown = (...which) => `${picture(...which)}?v=${PICTURES}`
const STYLE = `/style.css?v=${stamp(style)}`
const SCRIPT = `/app.js?v=${stamp(script)}`

rmSync(dist, { recursive: true, force: true })
mkdirSync(dist)
for (const folder of ['pictures', 'images', 'people']) if (existsSync(join(root, folder))) cpSync(join(root, folder), join(dist, folder), { recursive: true })
cpSync(join(root, 'public'), dist, { recursive: true })
write('style.css', style)
write('app.js', script)

const searchList = CHAPTERS.flatMap((c) => slides[c.id].map((s) => [c.id, s.n, s.title, words(s), s.in]))
const search = JSON.stringify(searchList)
write('search.json', search)

const pages = []
for (const lang of Object.keys(LANGS)) {
  add(lang, '', home(lang))
  CHAPTERS.forEach((c, i) => add(lang, file(c), chapterPage(lang, c, i)))
  add(lang, 'content.html', about(lang))
}
write('404.html', missing())
write('sw.js', worker.replace('__VERSION__', stamp(style + script + search + pages.join(''))).replace('__PICTURES__', PICTURES).replace('__SHELL__', JSON.stringify([STYLE, SCRIPT, '/search.json', '/icons/icon.svg'])))
write('manifest.webmanifest', manifest())
write('sitemap.xml', sitemap())
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`${pages.length} pages, ${searchList.length} slides`)

function add(lang, page, html) {
  write(address(lang, page).slice(1) + (page ? '' : 'index.html'), html)
  pages.push(html)
}

function write(path, text) {
  const target = join(dist, path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, text)
}

function words(s) {
  const text = [s.text, ...(s.facts || []).map((f) => f[1]), ...s.parts.flatMap((p) => p[1])].filter(Boolean).join(' ')
  return [...new Set(text.toLowerCase().match(/[a-z0-9-]{3,}/g) || [])].join(' ')
}

/* The frame of every page */

function layout({ lang, page, title, text, image, data, main, view, noindex }) {
  const l = LANGS[lang]
  const canonical = SITE + address(lang, page)
  const others = Object.keys(LANGS)
  const nav = [
    ['chapters', ''],
    ['about', 'content.html'],
  ]
  const links = noindex
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${canonical}">
${others.map((o) => `<link rel="alternate" hreflang="${LANGS[o].search}" href="${SITE}${address(o, page)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${SITE}${address('ku', page)}">
<meta property="og:url" content="${canonical}">`
  return `<!doctype html>
<html lang="${l.tag}" dir="${l.dir}" data-pictures="${PICTURES}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
${links}
<meta property="og:type" content="website">
<meta property="og:site_name" content="BioGuide">
<meta property="og:locale" content="${l.share}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:image" content="${SITE}${image || '/share.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="format-detection" content="telephone=no">
<meta name="theme-color" content="#0e080a">
<meta name="apple-mobile-web-app-title" content="BioGuide">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<script>(function(r){var t;try{t=localStorage.getItem('bg_theme')}catch(e){}if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';r.setAttribute('data-theme',t)})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" crossorigin="anonymous" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap">
<link rel="stylesheet" href="${STYLE}">
<script defer src="${SCRIPT}"></script>
${data ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
${SYMBOLS}
<a class="skip" href="#main">${esc(UI.skip[lang])}</a>
<header class="top">
  <div class="bar">
    <a class="brand" href="${l.base}">
      <img src="/icons/icon.svg" alt="" width="38" height="38">
      <span dir="ltr"><b>Bio<i>Guide</i></b></span>
    </a>
    <nav class="views" aria-label="${esc(UI.menu[lang])}">
      ${nav.map(([key, target]) => `<a href="${address(lang, target)}"${view === key ? ' class="on"' : ''}${page === target ? ' aria-current="page"' : ''}>${esc(UI[key][lang])}</a>`).join('\n      ')}
    </nav>
    <div class="tools">
      <button type="button" class="btn line square" id="theme" data-light="${esc(UI.light[lang])}" data-dark="${esc(UI.dark[lang])}">${icon('sun')}${icon('moon')}</button>
      <nav class="langs" aria-label="${esc(UI.language[lang])}">
        ${others.map((o) => `<a href="${address(o, noindex ? '' : page)}" lang="${LANGS[o].tag}" hreflang="${LANGS[o].search}" title="${LANGS[o].name}" aria-label="${LANGS[o].name}"${o === lang ? ' class="on" aria-current="true"' : ''}>${LANGS[o].short}</a>`).join('\n        ')}
      </nav>
    </div>
  </div>
</header>
<main class="page" id="main">
${main}
</main>
<footer class="maker">
  <a href="https://biio.dev" target="_blank" rel="noopener" title="biio.dev">
    <svg viewBox="0 0 64 64" width="24" height="24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="bracket" d="M25 17 12.5 32 25 47M39 17 51.5 32 39 47" stroke-width="5.500"/><path stroke="currentColor" stroke-width="4.600" d="M27.5 21.5C41 29 23 35 36.5 42.5"/><path stroke="currentColor" stroke-width="4.600" opacity=".5" d="M36.5 21.5C23 29 41 35 27.5 42.5"/></svg>
    <b dir="ltr">Bio<span>Dev</span></b>
  </a>
  <a href="https://wa.me/9647704692000" target="_blank" rel="noopener" dir="ltr">0770 469 2000</a>
</footer>
<script data-goatcounter="https://biology.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`
}

/* Pages */

function home(lang) {
  const chapters = CHAPTERS.map((c) => {
    const cover = slides[c.id].find((s) => s.n === c.cover)
    const english = lang === 'en' ? '' : `<span lang="en" dir="ltr">${esc(c.name.en)}</span>`
    return `<li><a href="${address(lang, file(c))}">
  <img src="${shown(c, c.cover, '-t')}" srcset="${shown(c, c.cover, '-t')} 460w, ${shown(c, c.cover, '-s')} 880w" sizes="(min-width: 900px) 235px, 46vw" alt="" width="${cover.picture[2]}" height="${cover.picture[3]}">
  <b>${esc(c.name[lang])}</b>${english}
  <small>${esc(c.text[lang])}</small>
</a></li>`
  }).join('\n')
  return layout({
    lang,
    page: '',
    view: 'chapters',
    title: UI.homeTitle[lang],
    text: UI.homeText[lang],
    data: [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#site`,
        url: `${SITE}/`,
        name: 'BioGuide',
        alternateName: [UI.name.ku, UI.name.ar, 'bioguide.biio.dev'],
        description: UI.homeText[lang],
        inLanguage: Object.values(LANGS).map((l) => l.search),
        publisher: { '@type': 'Organization', name: 'BioNova', logo: `${SITE}/icons/icon-512.png` },
        hasPart: CHAPTERS.map((c) => ({ '@type': 'LearningResource', name: c.name[lang], alternateName: c.name.en, url: SITE + address(lang, file(c)) })),
      },
    ],
    main: `<section class="opening">
  <h1>${esc(UI.headline[lang])}</h1>
  <p>${esc(UI.lead[lang])}</p>
  <form class="search" role="search" id="search" data-base="${LANGS[lang].base}">
    <label for="q">${esc(UI.search[lang])}</label>
    <div class="inp">${icon('search')}<input id="q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(UI.searchHint[lang])}"><button type="button" class="clear" hidden aria-label="${esc(UI.clear[lang])}">${icon('close')}</button></div>
    <p class="note" id="count" role="status" data-found="${esc(UI.found[lang])}" data-none="${esc(UI.notFound[lang])}"></p>
    <ul class="hits" id="hits"></ul>
  </form>
</section>
<ul class="chapters" id="chapters">
${chapters}
</ul>
<p class="note" id="visits" hidden>${esc(UI.visits[lang])}: <b></b></p>
<script type="application/json" id="names">${names(lang)}</script>`,
  })
}

// For the search: the name of a chapter as it is shown, then its names and kinds of slides in every language.
function names(lang) {
  const every = (text) => Object.values(text).join(' ')
  return JSON.stringify(Object.fromEntries(CHAPTERS.map((c) => [c.id, [c.name[lang], every(c.name), Object.fromEntries(Object.entries(c.kinds).map(([k, v]) => [k, every(v)]))]])))
}

function chapterPage(lang, c, i) {
  const list = slides[c.id]
  const name = c.name[lang]
  const english = c.name.en
  const both = lang === 'en' ? english : `${name} (${english})`
  const first = list.slice(0, 3).map((s) => s.title.replace(/ \(.*/, '')).join(', ')
  const text = `${c.text[lang]}${lang === 'ar' || lang === 'ku' ? '. ' : '. '}${say(UI.slides, lang, { n: list.length })}: ${first}.`
  const kinds = Object.entries(c.kinds).map(([key, label]) => [key, label[lang], list.filter((s) => s.in.includes(key)).length])
  const page = file(c)
  const beside = (step, key) => {
    const other = CHAPTERS[i + step]
    return other ? `<a class="${key}" href="${address(lang, file(other))}"><small>${esc(UI[`${key}Chapter`][lang])}</small><b>${esc(other.name[lang])}</b></a>` : ''
  }
  return layout({
    lang,
    page,
    view: 'chapters',
    title: `${both} | BioGuide`,
    text,
    image: picture(c, c.cover),
    data: [
      {
        '@type': 'LearningResource',
        name,
        alternateName: english,
        description: text,
        url: SITE + address(lang, page),
        image: SITE + picture(c, c.cover),
        inLanguage: LANGS[lang].search,
        isAccessibleForFree: true,
        isPartOf: { '@id': `${SITE}/#site` },
        publisher: { '@type': 'Organization', name: 'BioNova' },
        hasPart: list.map((s) => ({ '@type': 'ImageObject', name: s.title, contentUrl: SITE + picture(c, s.n), thumbnailUrl: SITE + picture(c, s.n, '-t'), position: s.n })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'BioGuide', item: SITE + LANGS[lang].base },
          { '@type': 'ListItem', position: 2, name, item: SITE + address(lang, page) },
        ],
      },
    ],
    main: `<header class="intro">
  <div>
    <h1>${esc(name)}${lang === 'en' ? '' : ` <span lang="en" dir="ltr">${esc(english)}</span>`}</h1>
    <p>${esc(c.text[lang])}</p>
  </div>
  <div class="actions">
    <button type="button" class="btn main" id="start-quiz">${esc(UI.quiz[lang])}</button>
    <button type="button" class="btn line" id="print">${icon('print')}${esc(UI.print[lang])}</button>
  </div>
</header>
<div class="kinds" role="group" aria-label="${esc(UI.filter[lang])}">
  <button type="button" class="btn line small on" data-kind="" aria-pressed="true">${esc(UI.all[lang])} <span>${digits(list.length, lang)}</span></button>
  ${kinds.map(([key, label, n]) => `<button type="button" class="btn line small" data-kind="${key}" aria-pressed="false">${esc(label)} <span>${digits(n, lang)}</span></button>`).join('\n  ')}
</div>
<div class="book">
  <nav class="index" aria-label="${esc(UI.list[lang])}">
    <ol lang="en" dir="ltr">
      ${list.map((s) => `<li data-in="${s.in.join(' ')}"><a href="#s${s.n}"><span>${s.n}</span>${esc(s.title)}</a></li>`).join('\n      ')}
    </ol>
  </nav>
  <div class="slides">
${list.map((s) => slide(lang, c, s)).join('\n')}
  </div>
</div>
<nav class="beside">${beside(-1, 'previous')}${beside(1, 'next')}</nav>
${dialogs(lang)}`,
  })
}

function slide(lang, c, s) {
  const [w, h, sw, sh] = s.picture
  const heading = (key) => {
    const other = lang === 'en' ? '' : ` <span lang="${LANGS[lang].tag}" dir="rtl">${esc(HEADINGS[key][lang === 'ku' ? 0 : 1])}</span>`
    return esc(key) + other
  }
  const large = w > sw ? ` srcset="${shown(c, s.n, '-s')} ${sw}w, ${shown(c, s.n)} ${w}w" sizes="(min-width: 1041px) 540px, (min-width: 768px) 48vw, 94vw"` : ''
  return `    <article class="slide" id="s${s.n}" data-in="${s.in.join(' ')}">
      <a class="shot" href="${shown(c, s.n)}" data-n="${s.n}" data-size="${w} ${h}" title="${esc(UI.enlarge[lang])}"><img style="--w:${w}" src="${shown(c, s.n, '-s')}"${large} width="${sw}" height="${sh}" alt="${esc(s.title)}"${s.n > 2 ? ' loading="lazy"' : ''}></a>
      <div class="facts" lang="en" dir="ltr">
        <h2><span>${s.n}</span>${esc(s.title)}</h2>
${s.text ? `        <p>${esc(s.text)}</p>\n` : ''}${s.facts ? `        <dl>${s.facts.map(([k, v]) => `<div><dt>${heading(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>\n` : ''}${s.parts
    .map(([k, lines]) => `        <h3>${heading(k)}</h3>\n        <ul>${lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)
    .join('\n')}
      </div>
    </article>`
}

function dialogs(lang) {
  return `<dialog class="viewer" id="viewer" aria-label="${esc(UI.enlarge[lang])}">
  <div class="head"><p lang="en" dir="ltr"></p><button type="button" class="btn line small zoom" data-zoom="${esc(UI.zoom[lang])}" data-fit="${esc(UI.fit[lang])}"></button><button type="button" class="btn line square close" aria-label="${esc(UI.close[lang])}">${icon('close')}</button></div>
  <div class="stage"><img alt=""></div>
  <div class="foot"><button type="button" class="btn line small" data-step="-1">${esc(UI.previous[lang])}</button><button type="button" class="btn line small" data-step="1">${esc(UI.next[lang])}</button></div>
</dialog>
<dialog class="quiz" id="quiz" aria-label="${esc(UI.quiz[lang])}" data-of="${esc(UI.of[lang])}" data-score="${esc(UI.score[lang])}" data-right="${esc(UI.right[lang])}" data-wrong="${esc(UI.wrong[lang])}" data-late="${esc(UI.timeUp[lang])}">
  <div class="head"><p class="step"></p><p class="score"></p><button type="button" class="btn line square close" aria-label="${esc(UI.close[lang])}">${icon('close')}</button></div>
  <ol class="steps" aria-hidden="true"></ol>
  <div class="ask">
    <div class="sight"><img alt=""><div class="timer" role="timer"><span></span></div></div>
    <h2>${esc(UI.question[lang])}</h2>
    <div class="answers" lang="en" dir="ltr"></div>
    <div class="after"><p class="verdict" role="status"></p><button type="button" class="btn go next" hidden>${esc(UI.next[lang])}</button></div>
  </div>
  <div class="end" hidden>
    <h2><b></b> ${esc(UI.result[lang])}</h2>
    <div class="again"><h3>${esc(UI.review[lang])}</h3><ol class="missed" lang="en" dir="ltr"></ol></div>
    <button type="button" class="btn go repeat">${esc(UI.again[lang])}</button>
  </div>
</dialog>`
}

function about(lang) {
  const p = (text) => `<p>${esc(text[lang])}</p>`
  const { intro, content, objectives, references, pictures, thanks, team } = ABOUT
  const borrowed = CHAPTERS.flatMap((c) =>
    slides[c.id]
      .filter((s) => s.credit)
      .map((s) => `<li><a href="${address(lang, file(c))}#s${s.n}">${esc(s.title)}</a>: <a href="${esc(s.source)}" target="_blank" rel="noopener">${esc(s.credit.by)}</a>, <a href="${esc(s.credit.terms)}" target="_blank" rel="license noopener">${esc(s.credit.licence)}</a></li>`),
  )
  return layout({
    lang,
    page: 'content.html',
    view: 'about',
    title: `${ABOUT.title[lang]}${lang === 'ku' ? ' | BioGuide' : ''}`,
    text: ABOUT.text[lang],
    data: [{ '@type': 'AboutPage', name: ABOUT.title[lang], url: SITE + address(lang, 'content.html'), inLanguage: LANGS[lang].search, isPartOf: { '@id': `${SITE}/#site` } }],
    main: `<article class="about">
<h1>${esc(ABOUT.title[lang])}</h1>
<p class="lead">${esc(ABOUT.lead[lang])}</p>
<section id="introduction">
<h2>${esc(intro.title[lang])}</h2>
${intro.lines.map(p).join('\n')}
</section>
<section id="content">
<h2>${esc(content.title[lang])}</h2>
<ul class="rows">
${CHAPTERS.map((c) => `<li><a href="${address(lang, file(c))}">${esc(c.name[lang])}</a><span>${esc(content.items[c.id][lang])}</span></li>`).join('\n')}
</ul>
</section>
<section id="objectives">
<h2>${esc(objectives.title[lang])}</h2>
<div class="columns">
${objectives.groups.map((g) => `<div><h3>${esc(g.title[lang])}</h3><ul>${g.lines.map((x) => `<li>${esc(x[lang])}</li>`).join('')}</ul></div>`).join('\n')}
</div>
</section>
<section id="references">
<h2>${esc(references.title[lang])}</h2>
${p(references.lead)}
<ol lang="en" dir="ltr">
${references.list.map((x) => `<li>${esc(x)}</li>`).join('\n')}
</ol>
</section>
<section id="thanks">
<h2>${esc(thanks.title[lang])}</h2>
${p(thanks.lead)}
<ul class="people">
${thanks.people.map((x) => `<li><img src="/people/${x.photo}" alt="" width="96" height="96" loading="lazy"><b>${esc(x.name[lang])}</b><span>${esc(x.role[lang])}</span></li>`).join('\n')}
</ul>
<blockquote>${lang === 'en' ? '“' : '«'}${esc(thanks.quote[lang])}${lang === 'en' ? '”' : '»'}</blockquote>
</section>
<section id="team">
<h2>${esc(team.title[lang])}</h2>
${team.lines.map(p).join('\n')}
<ul class="rows">
${team.people.map((x) => `<li><b>${esc(x.name[lang])}</b><span>${esc(x.role[lang])}</span></li>`).join('\n')}
</ul>
<blockquote lang="ar" dir="rtl">﴿${esc(team.verse)}﴾</blockquote>
${p(team.closing)}
</section>
<section id="pictures">
<h2>${esc(pictures.title[lang])}</h2>
${p(pictures.text)}
<ul class="credits" lang="en" dir="ltr">
${borrowed.join('\n')}
</ul>
</section>
<p class="note" id="visits" hidden>${esc(UI.visits[lang])}: <b></b></p>
</article>`,
  })
}

// GitHub Pages has one page for every address that does not exist.
function missing() {
  return layout({
    lang: 'ku',
    page: '404.html',
    noindex: true,
    title: `${UI.notHere.ku} | BioGuide`,
    text: UI.notHere.ku,
    main: `<div class="missing">
${Object.keys(LANGS)
  .map((l) => `<p lang="${LANGS[l].tag}" dir="${LANGS[l].dir}"><b>${esc(UI.notHere[l])}</b> <a href="${LANGS[l].base}">${esc(UI.goHome[l])}</a></p>`)
  .join('\n')}
</div>`,
  })
}

/* Files for programs */

function manifest() {
  return JSON.stringify(
    {
      id: '/',
      name: `BioGuide، ${UI.name.ku}`,
      short_name: 'BioGuide',
      description: UI.homeText.ku,
      lang: 'ckb',
      dir: 'rtl',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#130c0e',
      theme_color: '#0e080a',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    1,
  )
}

function sitemap() {
  const entry = (page, pictures) =>
    Object.keys(LANGS)
      .map(
        (lang) => `<url><loc>${SITE}${address(lang, page)}</loc>
${Object.keys(LANGS)
  .map((o) => `<xhtml:link rel="alternate" hreflang="${LANGS[o].search}" href="${SITE}${address(o, page)}"/>`)
  .join('\n')}
<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${address('ku', page)}"/>
${pictures.map((x) => `<image:image><image:loc>${SITE}${x}</image:loc></image:image>`).join('\n')}</url>`,
      )
      .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entry('', [])}
${CHAPTERS.map((c) => entry(file(c), slides[c.id].map((s) => picture(c, s.n)))).join('\n')}
${entry('content.html', [])}
</urlset>
`
}

/* Stops the build when something is missing. */
function check() {
  const faults = []
  const whole = (value, path) => {
    if (value && typeof value === 'object' && 'ku' in value && 'en' in value) {
      for (const lang of Object.keys(LANGS)) if (!value[lang]) faults.push(`${path}: no text for ${lang}`)
    } else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) whole(v, `${path}.${k}`)
    }
  }
  whole(UI, 'UI')
  whole(CHAPTERS, 'CHAPTERS')
  whole(ABOUT, 'ABOUT')
  for (const c of CHAPTERS) {
    const list = slides[c.id] || []
    if (!list.length) faults.push(`${c.id}: no slides`)
    if (!list.some((s) => s.n === c.cover)) faults.push(`${c.id}: no slide ${c.cover} for the cover`)
    for (const s of list) {
      const at = `${c.id} ${s.n}`
      for (const size of ['', '-s', '-t']) if (!existsSync(join(root, picture(c, s.n, size)))) faults.push(`${at}: no picture ${s.n}${size}.webp`)
      for (const kind of s.in) if (!c.kinds[kind]) faults.push(`${at}: unknown kind ${kind}`)
      for (const [h] of [...s.parts, ...(s.facts || [])]) if (!HEADINGS[h]) faults.push(`${at}: heading without a translation: ${h}`)
      if (s.credit && !(s.credit.by && s.credit.licence && s.credit.terms && s.source)) faults.push(`${at}: the author, licence or page of the picture is missing`)
      if (!s.title || !s.parts.length) faults.push(`${at}: no title or no text`)
    }
  }
  if (faults.length) {
    console.error(faults.join('\n'))
    process.exit(1)
  }
}
