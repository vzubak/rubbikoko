#!/usr/bin/env node
/**
 * Scrape posts (text, date, link, images) from Facebook pages you can see while logged in.
 *
 * Facebook hides pages from anonymous visitors, so this drives your installed Google Chrome
 * with a dedicated profile (.fb-profile/) that stays signed in between runs.
 *
 *   1) Sign in once (opens a Chrome window):
 *        node scripts/fb-scrape.mjs --login
 *   2) Scrape one or more pages:
 *        node scripts/fb-scrape.mjs <page-url> [<page-url> ...] [options]
 *
 * Options:
 *   --out <dir>     output folder                         (default: content/facebook)
 *   --max <n>       stop after n posts per page            (default: 300)
 *   --idle <n>      stop after n scrolls with no new posts (default: 6)
 *   --headless      run without a visible window (after --login works)
 *   --no-images     don't download images
 *
 * Output per page: <out>/<slug>/posts.md + posts.json (all posts, each with its images),
 *   and posts/001/, posts/002/ … (post.md, post.json and image-N.jpg of that post) — saved continuously while scrolling.
 * Press Ctrl+C once to stop early and keep everything collected so far.
 */
import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import path from 'node:path';

const PROFILE_DIR = path.resolve('.fb-profile');

// ---------- args ----------
const argv = process.argv.slice(2);
const opt = { out: 'content/facebook', max: 300, idle: 6, headless: false, images: true, login: false };
const urls = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--out') opt.out = argv[++i];
  else if (a === '--max') opt.max = Number(argv[++i]);
  else if (a === '--idle') opt.idle = Number(argv[++i]);
  else if (a === '--headless') opt.headless = true;
  else if (a === '--no-images') opt.images = false;
  else if (a === '--login') opt.login = true;
  else if (a === '-h' || a === '--help') { usage(); process.exit(0); }
  else if (/^https?:\/\//.test(a)) urls.push(a);
  else { console.error(`Unknown argument: ${a}`); usage(); process.exit(1); }
}
function usage() {
  console.log('Usage:\n  node scripts/fb-scrape.mjs --login\n  node scripts/fb-scrape.mjs <page-url>... [--out dir] [--max n] [--idle n] [--headless] [--no-images]');
}
if (!opt.login && urls.length === 0) { usage(); process.exit(1); }

// Ctrl+C once = stop scrolling and save what we have. Ctrl+C twice = quit immediately.
let stopRequested = false;
process.on('SIGINT', () => {
  if (stopRequested) process.exit(130);
  stopRequested = true;
  console.log('\n  ⏹ Stopping — saving what was collected (Ctrl+C again to force quit)…');
});

// ---------- browser ----------
const context = await chromium.launchPersistentContext(PROFILE_DIR, {
  channel: 'chrome',
  handleSIGINT: false, // we handle Ctrl+C ourselves (save, then close)
  headless: opt.login ? false : opt.headless,
  viewport: { width: 1280, height: 900 },
  locale: 'hr-HR',
});
const page = context.pages()[0] ?? (await context.newPage());

try {
  if (opt.login) {
    await page.goto('https://www.facebook.com/login');
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    await rl.question('Log in to Facebook in the Chrome window, then press Enter here… ');
    rl.close();
    console.log((await isLoggedIn()) ? '✓ Logged in — session saved in .fb-profile/' : '✗ Still not logged in. Try again.');
  }
  for (const url of urls) { if (stopRequested) break; await scrapePage(url); }
} finally {
  await context.close();
}

// ---------- helpers ----------
async function isLoggedIn() {
  const cookies = await context.cookies('https://www.facebook.com');
  return cookies.some((c) => c.name === 'c_user');
}

function slugFor(url) {
  const u = new URL(url);
  const id = u.searchParams.get('id');
  const parts = u.pathname.split('/').filter(Boolean).filter((p) => p !== 'people' && p !== 'pages');
  return (id ?? parts.join('-')).replace(/[^a-z0-9-]+/gi, '-').toLowerCase().slice(0, 80) || 'page';
}

async function dismissPopups() {
  // cookie banner / "not now" dialogs in hr / en / de
  const labels = [
    /Dopusti sve kolačiće|Allow all cookies|Alle Cookies erlauben/i,
    /Odbij neobavezne kolačiće|Decline optional cookies|Optionale Cookies ablehnen/i,
    /^(Ne sada|Not now|Jetzt nicht)$/i,
  ];
  for (const re of labels) {
    const btn = page.getByRole('button', { name: re }).first();
    if (await btn.isVisible().catch(() => false)) await btn.click().catch(() => {});
  }
  // a modal close button
  const close = page.locator('[role="dialog"] [aria-label="Zatvori"], [role="dialog"] [aria-label="Close"], [role="dialog"] [aria-label="Schließen"]').first();
  if (await close.isVisible().catch(() => false)) await close.click().catch(() => {});
}

async function expandSeeMore() {
  // Expand truncated post text ("See more") — only inside post bodies, never comments.
  await page.evaluate(() => {
    const re = /^(Prikaži više|Vidi više|See more|Mehr ansehen|Mehr anzeigen)$/i;
    for (const el of document.querySelectorAll('div[role="button"], span[role="button"]')) {
      if (re.test(el.textContent?.trim() ?? '') && !el.closest('[role="article"] [role="article"]')) el.click();
    }
  });
}

/** Runs in the browser: returns the posts currently in the DOM. */
function extractPosts() {
  const units = [...document.querySelectorAll('div[aria-posinset], div[role="article"]')]
    .filter((el) => !el.parentElement?.closest('div[aria-posinset], div[role="article"]')); // top-level only (skip comments)

  const LINK_RE = /\/(posts|permalink|photos|videos|reel)\/|story_fbid=|fbid=|\/photo\/?\?/;
  return units.map((el) => {
    // text: FB marks the post body with data-ad(-comet)-preview="message"
    const msgEls = el.querySelectorAll('[data-ad-preview="message"], [data-ad-comet-preview="message"]');
    let text = [...msgEls].map((m) => m.innerText.trim()).filter(Boolean).join('\n\n');
    if (!text) {
      // fallback: longest dir=auto block that isn't inside a comment
      const blocks = [...el.querySelectorAll('div[dir="auto"]')]
        .filter((d) => !d.closest('[role="article"] [role="article"]'))
        .map((d) => d.innerText.trim());
      text = blocks.sort((a, b) => b.length - a.length)[0] ?? '';
    }

    const links = [...el.querySelectorAll('a[href]')]
      .map((a) => ({ href: a.href, label: a.getAttribute('aria-label') || a.innerText.trim() }))
      .filter((l) => LINK_RE.test(l.href));
    const permalinkObj = links.find((l) => /\/(posts|permalink)\/|story_fbid=/.test(l.href)) ?? links[0];
    const permalink = permalinkObj?.href.split('?__cft__')[0].split('&__cft__')[0] ?? null;

    // date: the timestamp link usually has short text like "3 d", "12. ožujka", "March 12"
    const dateLink = links.find((l) => l.label && l.label.length < 40 && !/\/photos?\//.test(l.href));
    const dateText = dateLink?.label ?? null;
    const abbr = el.querySelector('abbr[data-utime]');
    const timestamp = abbr ? new Date(Number(abbr.getAttribute('data-utime')) * 1000).toISOString() : null;

    const images = [...el.querySelectorAll('img')]
      .filter((img) => /scontent|fbcdn/.test(img.src) && !img.closest('[role="article"] [role="article"]'))
      .filter((img) => (img.naturalWidth || img.width) >= 200) // skip avatars, emojis
      .map((img) => ({ src: img.src, alt: img.alt || '' }));

    const hasVideo = !!el.querySelector('video');
    return { text, permalink, dateText, timestamp, images, hasVideo };
  }).filter((p) => p.text || p.images.length);
}

function postFolder(i) { return `posts/${String(i + 1).padStart(3, '0')}`; }

function keyOf(p) {
  return p.permalink ?? `${p.text.slice(0, 120)}|${p.images[0]?.src.split('?')[0] ?? ''}`;
}


async function scrapePage(url) {
  const slug = slugFor(url);
  const dir = path.join(opt.out, slug);
  await mkdir(path.join(dir, 'posts'), { recursive: true });
  console.log(`\n→ ${url}\n  output: ${dir}`);

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(3000);
  await dismissPopups();

  if (!(await isLoggedIn())) {
    console.warn('  ⚠ Not logged in — Facebook may show only the newest posts. Run with --login first.');
  }

  const pageInfo = await page.evaluate(() => ({
    title: document.title,
    name: document.title.replace(/^\(\d+\)\s*/, '').replace(/\s*\| Facebook$/, '').trim() || null,
    // only look inside the page's main column — never chat/Messenger popups
    intro: [...(document.querySelector('[role="main"]') ?? document).querySelectorAll('div[dir="auto"], span[dir="auto"]')]
      .filter((e) => !e.closest('[role="dialog"], [aria-label*="Chat" i], [aria-label*="Messenger" i], [role="complementary"]'))
      .map((e) => e.innerText.trim())
      .find((t) => t.length > 40 && t.length < 600) ?? null,
  }));

  /** key -> post; Map keeps insertion order, so post numbers stay stable */
  const posts = new Map();
  let imagesSaved = 0;

  // Download any images of this post not fetched yet (FB image URLs expire, so do it right away).
  async function downloadImages(p, index) {
    if (!opt.images) return;
    p.localImages ??= [];
    p.downloaded ??= new Set();
    for (const img of p.images) {
      const base = img.src.split('?')[0];
      if (p.downloaded.has(base)) continue;
      p.downloaded.add(base);
      try {
        const res = await context.request.get(img.src);
        if (!res.ok()) continue;
        const ext = (res.headers()['content-type'] ?? '').includes('png') ? 'png' : 'jpg';
        const folder = postFolder(index);
        await mkdir(path.join(dir, folder), { recursive: true });
        const file = `${folder}/image-${p.localImages.length + 1}.${ext}`;
        await writeFile(path.join(dir, file), await res.body());
        p.localImages.push({ file, alt: img.alt });
        imagesSaved++;
      } catch (e) {
        console.warn(`\n  ! image failed: ${e.message}`);
      }
    }
  }

  /** One markdown block for a post. `rel` turns a page-relative image path into one relative to where the .md lives. */
  function postMarkdown(p, i, rel) {
    const imgs = p.localImages ?? [];
    return [
      `## Post ${String(i + 1).padStart(3, '0')}${p.dateText ? ` — ${p.dateText}` : ''}`,
      '',
      `- Folder: \`${postFolder(i)}/\``,
      p.permalink ? `- Link: <${p.permalink}>` : '',
      `- Images: ${imgs.length}${p.hasVideo ? ' (+ video, not downloaded)' : ''}`,
      '',
      '### Text',
      '',
      p.text || '_(no text)_',
      '',
      `### Images of post ${String(i + 1).padStart(3, '0')}`,
      '',
      ...(imgs.length
        ? imgs.map((im, j) => `${j + 1}. \`${im.file}\`${im.alt ? ` — FB alt: "${im.alt}"` : ''}\n\n   ![Post ${i + 1}, image ${j + 1}](${rel(im.file)})`)
        : ['_(no images)_']),
      '',
      '---',
      '',
    ].filter((l) => l !== null).join('\n');
  }

  async function save() {
    const list = [...posts.values()].map(({ downloaded, ...p }, i) => ({
      number: i + 1,
      folder: postFolder(i),
      ...p,
      localImages: p.localImages ?? [],
    }));
    const result = { source: url, scrapedAt: new Date().toISOString(), page: pageInfo, count: list.length, posts: list };
    await writeFile(path.join(dir, 'posts.json'), JSON.stringify(result, null, 2));

    // per-post folder: post.md + post.json next to that post's images
    for (const [i, p] of list.entries()) {
      const folder = path.join(dir, p.folder);
      await mkdir(folder, { recursive: true });
      const local = (f) => path.basename(f);
      await writeFile(path.join(folder, 'post.json'), JSON.stringify({ ...p, localImages: p.localImages.map((im) => ({ ...im, file: local(im.file) })) }, null, 2));
      await writeFile(path.join(folder, 'post.md'), `# ${pageInfo.name ?? pageInfo.title}\n\n` + postMarkdown(p, i, local));
    }

    const md = [
      `# ${pageInfo.name ?? pageInfo.title}`,
      '',
      `Source: ${url}  `,
      `Scraped: ${result.scrapedAt}  `,
      `Posts: ${list.length}`,
      pageInfo.intro ? `\n> ${pageInfo.intro.replace(/\n/g, '\n> ')}` : '',
      '',
      '---',
      '',
      ...list.map((p, i) => postMarkdown(p, i, (f) => f)),
    ].join('\n');
    await writeFile(path.join(dir, 'posts.md'), md);
  }

  let idle = 0;
  while (!stopRequested && posts.size < opt.max && idle < opt.idle) {
    await expandSeeMore();
    await page.waitForTimeout(600);
    const before = posts.size;
    const changed = [];
    for (const p of await page.evaluate(extractPosts)) {
      const k = keyOf(p);
      const prev = posts.get(k);
      if (!prev) {
        if (posts.size >= opt.max) break;
        posts.set(k, p);
        changed.push(p);
      } else if (p.text.length > prev.text.length || p.images.length > prev.images.length) {
        // keep the richest version (text may be expanded / more images loaded on a later pass)
        if (p.text.length > prev.text.length) prev.text = p.text;
        if (p.images.length > prev.images.length) prev.images = p.images;
        prev.dateText ??= p.dateText;
        changed.push(prev);
      }
    }
    const keys = [...posts.values()];
    for (const p of changed) await downloadImages(p, keys.indexOf(p));
    if (changed.length) await save();

    idle = posts.size === before ? idle + 1 : 0;
    process.stdout.write(`\r  posts: ${posts.size}   images: ${imagesSaved}   `);
    if (stopRequested) break;
    await page.mouse.wheel(0, 2500);
    await page.waitForTimeout(1500 + Math.random() * 1000);
    await dismissPopups();
  }

  await save();
  console.log(`\n  ✓ ${posts.size} posts, ${imagesSaved} images → ${dir}/ (posts.md, posts.json, posts/NNN/)`);
}
