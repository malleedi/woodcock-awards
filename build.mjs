// Turns content/*.mjs into the pages in site/. Run: node build.mjs
import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import home from './content/home.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));

const years = (await Promise.all(
  readdirSync(root + 'content').filter((f) => /^\d{4}\.mjs$/.test(f))
    .map(async (f) => (await import(`./content/${f}`)).default),
)).sort((a, b) => b.year - a.year);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>');
const paras = (list = []) => list.map((p) => `<p>${inline(p)}</p>`).join('\n');

const checkFile = (path) => {
  if (!existsSync(root + 'site/' + path)) throw new Error(`Missing file: site/${path}`);
  return path;
};

const bird = `<svg class="bird" viewBox="0 0 132 74" aria-hidden="true"><path fill="currentColor" d="M2 47 41 21.500C43 14 50 9.500 57 10.500c7 1 10.500 6 13.500 10.500C76 27 88 26 99 33c9 5.500 17 10 30 12l-9 3.500 5 4.500-14-1.500C103 60 90 64 78 62c-15-2-25-12-27.500-24-1-4.500-3.500-8-8-11Z"/><path d="M75 61l-3 11m0 0-7 1m7-1 5 1M86 61l-1 11m0 0-7 1m7-1 5 1" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><circle class="bird-eye" cx="56" cy="19" r="2.400"/><path class="bird-thread" d="M36 27c-9 10 6 16-4 25s-20 2-27 14" fill="none" stroke-width="1.500" stroke-linecap="round"/></svg>`;

const page = ({ up, title, description, body, cls, path, image }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">${home.siteUrl ? `
<meta property="og:url" content="${home.siteUrl}/${path}">
<meta property="og:image" content="${home.siteUrl}/${image}">
<meta name="twitter:card" content="summary_large_image">` : ''}
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}fonts/caslon-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
</head>
<body class="${cls}">
${body}
<footer class="hem">
  <div class="hem-cloth">
    ${bird}
    <p>${esc(home.title)}</p>
  </div>
  <button class="hem-thread" type="button" aria-expanded="false" aria-controls="lining">
    <span class="visually-hidden">Turn up the hem</span>
  </button>
  <div class="lining" id="lining"><p>never cursed</p></div>
</footer>
<script src="${up}script.js" defer></script>
</body>
</html>
`;

const clip = (m, dir) => {
  const src = checkFile(`media/${dir}/${m.clip}.mp4`);
  const poster = checkFile(`media/${dir}/${m.clip}-poster.jpg`);
  return (up) => `<figure class="clip">
  <div class="screen">
    <video controls playsinline preload="none" poster="${up}${poster}" src="${up}${src}" aria-label="${esc(m.title)}"></video>
  </div>
  ${m.caption ? `<figcaption>${inline(m.caption)}</figcaption>` : ''}
</figure>`;
};
const media = (list = [], dir, up) => list.length ? `<div class="media media-${list.length}">
${list.map((m) => m.clip ? clip(m, dir)(up)
    : `<figure class="clip"><img src="${up}${checkFile(`media/${dir}/${m.image}`)}" alt="${esc(m.alt)}" loading="lazy"></figure>`).join('\n')}
</div>` : '';

const award = (a, y, up) => {
  if (a.interlude) return `<p class="interlude">${inline(a.interlude)}</p>`;
  const heading = `<h2>${esc(a.title)}</h2>${a.aside ? `\n<p class="aside">${inline(a.aside)}</p>` : ''}`;

  if (!a.winners) return `<section class="moment" id="${a.id}">
<div class="prose">
${heading}
${paras(a.intro)}
</div>
${a.redacted ? `<p class="redacted">${esc(a.redacted)}</p>` : ''}
${media(a.media, y.year, up)}
${a.notes ? `<div class="prose">${paras(a.notes)}</div>` : ''}
</section>`;

  return `<section class="award" id="${a.id}">
<div class="call">
  ${heading}
  <div class="prose">${paras(a.intro)}</div>
</div>
<ul class="nominees">
${a.nominees.map((n) => `<li><img src="${up}${checkFile(`media/${y.year}/${n.image}`)}" alt="" loading="lazy" width="400" height="400">
  <p><em>${esc(n.film)}</em> ${esc(n.note)}</p></li>`).join('\n')}
</ul>
<div class="winner">
  <div class="labels">
${a.winners.map((w) => `    <div class="label"><p class="label-house">Woodcock</p><p class="label-name">${esc(w)}</p><p class="label-award">${esc(a.title)}, ${y.year}</p></div>`).join('\n')}
  </div>
  <div class="prose announce">${paras(a.announcement)}</div>
  ${media(a.media, y.year, up)}
  <div class="prose">${paras(a.notes)}
  ${a.quote ? `<blockquote><p>${esc(a.quote.text)}</p><footer><a href="${a.quote.url}">${esc(a.quote.by)}</a></footer></blockquote>` : ''}</div>
</div>
</section>`;
};

const yearPage = (y, i) => {
  const up = '../';
  const newer = years[i - 1], older = years[i + 1];
  return page({
    up, cls: 'ceremony', path: `${y.year}/`, image: `media/${y.year}/${y.cover}`,
    title: `${home.title} ${y.year}`, description: `${y.films}. ${y.summary}`,
    body: `<div class="thread" aria-hidden="true"><i></i></div>
<header class="masthead"><a href="../index.html">${bird}<span>${esc(home.title)}</span></a></header>
<main>
<div class="opening">
  <div>
    <h1><span class="visually-hidden">${esc(home.title)} </span>${y.year}</h1>
    <p class="films">${esc(y.films)}</p>
  </div>
  <nav aria-label="Order of ceremony">
    <h2>Order of ceremony</h2>
    <ol>
${y.program.filter((a) => a.id).map((a) => `      <li><a href="#${a.id}">${esc(a.title)}</a></li>`).join('\n')}
    </ol>
  </nav>
</div>
${y.program.map((a) => award(a, y, up)).join('\n\n')}
</main>
<nav class="onward" aria-label="Other ceremonies">
  ${older ? `<a href="../${older.year}/index.html">${older.year} ceremony</a>` : ''}
  <a href="../index.html#ceremonies">All ceremonies</a>
  ${newer ? `<a href="../${newer.year}/index.html">${newer.year} ceremony</a>` : ''}
</nav>`,
  });
};

const homePage = () => page({
  up: '', cls: 'home', path: '', image: 'media/share.jpg', title: home.title, description: home.description,
  body: `<main>
<header class="hero">
  <img src="media/couturier.webp" alt="Loose ink-wash sketch of a couturier in profile, with thick-framed glasses and a tape measure round his neck" width="1130" height="1500">
  <div class="hero-title">
    <h1><span>The</span> Woodcock <br>Awards</h1>
    ${years[0] ? `<a href="${years[0].year}/index.html">See the ${years[0].year} ceremony</a>` : ''}
  </div>
</header>
<section class="about">
  <h2>${esc(home.heading)}</h2>
  <div class="prose">${paras(home.before)}</div>
  ${clip(home.clip, '2023')('')}
  <div class="prose">${paras(home.after)}</div>
</section>
<section class="ceremonies" id="ceremonies">
  <h2>${esc(home.indexHeading)}</h2>
  <ol>
${home.upcoming ? `    <li class="upcoming"><div class="entry"><span class="entry-year">${home.upcoming.year}</span><span class="entry-text">${esc(home.upcoming.status)}</span></div></li>` : ''}
${years.map((y) => `    <li><a class="entry" href="${y.year}/index.html"><span class="entry-year">${y.year}</span><span class="entry-text">${esc(y.films)}<small>${esc(y.summary)}</small></span><img src="${checkFile(`media/${y.year}/${y.cover}`)}" alt="" loading="lazy"></a></li>`).join('\n')}
  </ol>
</section>
</main>`,
});

writeFileSync(root + 'site/index.html', homePage());
years.forEach((y, i) => {
  mkdirSync(`${root}site/${y.year}`, { recursive: true });
  writeFileSync(`${root}site/${y.year}/index.html`, yearPage(y, i));
});
writeFileSync(root + 'site/icon.svg', bird
  .replace('<svg class="bird" viewBox="0 0 132 74" aria-hidden="true">', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -35 144 144"><rect x="-6" y="-35" width="144" height="144" fill="#1b2031"/>')
  .replaceAll('currentColor', '#e9e7ec').replace('class="bird-eye"', 'fill="#1b2031"').replace('class="bird-thread"', 'stroke="#d6357f"').replace('stroke-width="1.500"', 'stroke-width="3"'));
console.log(`Built the homepage and ${years.length} ceremony page(s): ${years.map((y) => y.year).join(', ')}`);
