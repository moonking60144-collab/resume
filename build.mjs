import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { marked } from 'marked';
import { content } from './content.js';

const markdown = await readFile('resume.md', 'utf8');
const styles = await readFile('style.css', 'utf8');
const script = await readFile('app.js', 'utf8');
const { hero, ...demo } = content;
const { labels, phases, projects } = demo;
const text = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const headline = text(hero.headline).replace(/AI Agent|理解問題|探索解法|實現想法/g, '<span>$&</span>');
const count = Object.keys(phases).length.toString().padStart(2, '0');
const sections = marked.parse(markdown);
for (const project of projects) {
  if (!sections.includes(`id="${project.id}"`)) throw new Error(`找不到案例：${project.name}`);
  for (const phase of Object.keys(phases)) {
    if (!project[phase]?.title || !project[phase].body) throw new Error(`${project.name} 缺少 ${phase} 文案`);
  }
}
const { GITHUB_SHA: sha, GITHUB_REPOSITORY: repo } = process.env;
const updated = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());
const source = sha && repo
  ? ' · <a href="https://github.com/' + repo + '/commit/' + sha + '">GitHub Actions · ' + sha.slice(0,7) + '</a>'
  : ' · 本機預覽';

const page = `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${text(hero.name)} Wyden｜${text(hero.job)}</title>
<meta name="description" content="${text(hero.headline)}">
<link rel="icon" href="assets/wyden.svg" type="image/svg+xml">
<style>${styles}</style>
<noscript><style>.loop, .demo, .theme { display:none } .bio { display:block } .intro { max-width:40em }</style></noscript>
</head>
<body id="top">
<div id="wyden-loop">
<div class="sheet">
<a class="skip" href="#main">跳到主要內容</a>
<header class="mast">
  <a class="brand" href="#top">
    <span class="portrait"><img src="assets/wyden.svg" width="36" height="36" alt=""></span>
    <strong class="realname">${text(hero.name)}</strong>
    <span class="place">${text(hero.location)}</span>
  </a>
  <div class="tools">
    <nav aria-label="頁面導覽">
      <a href="#about">關於</a><a href="#work">經歷</a><a href="#education">學歷</a>
      <a href="#skills">技術</a><a href="#projects">專案</a><a href="#interests">興趣</a><a href="#contact">聯絡</a>
    </nav>
    <button class="theme" type="button" aria-label="${text(labels.toLight)}">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" class="moon">
        <path d="M20.5 14.5A9.2 9.2 0 0 1 9.5 3.4a9.2 9.2 0 1 0 11 11.1Z"/>
      </svg>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" class="sun">
        <circle cx="12" cy="12" r="4.6"/>
        <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.4 2.4m11.2 11.2L20 20M4 20l2.4-2.4M17.6 6.4 20 4"/>
      </svg>
    </button>
  </div>
  <div class="print-only"><a href="mailto:moonking60144@gmail.com">moonking60144@gmail.com</a> · <a href="https://moonking60144-collab.github.io/resume/">moonking60144-collab.github.io/resume/</a></div>
</header>
<main id="main">
  <section class="bio" aria-label="${text(labels.about)}">
    <div class="nameplate">
      <span class="job">${text(hero.job)}</span>
      <h1 id="who">${text(hero.wordmark)}</h1>
      <div class="motto" lang="en">${text(hero.motto)}</div>
      <div class="intro">
        <h2>${headline}</h2>
        <p>${text(hero.intro)}</p>
      </div>
    </div>
    <div class="loop" role="group" aria-label="${text(labels.loop)}">
      <canvas width="1620" height="1074" aria-hidden="true"></canvas>
      <i class="trace" aria-hidden="true" hidden></i>
    </div>
  </section>
  <section class="demo" aria-label="工作方式">
    <div class="cases">
      <div class="switcher" role="group" aria-label="${text(labels.casePicker)}"></div>
      <div class="steps">
        <button type="button" data-go="-1" aria-label="${text(labels.previous)}">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 11H2m7-7-7 7 7 7"/></svg>
        </button>
        <span class="count"><b></b> / ${count}</span>
        <button type="button" data-go="1" aria-label="${text(labels.next)}">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 11h18m-7-7 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
    <div class="story" aria-live="polite" aria-atomic="true">
      <div class="stage"><em lang="en"></em><span></span></div>
      <div class="detail"><h3></h3><p></p><a class="read-case" href="#projects">看完整案例 ↓</a></div>
    </div>
  </section>
  ${sections}
</main>
<footer><span>最後更新 ${updated}${source}</span><a href="#top">回到頁首 ↑</a></footer>
</div>
</div>
<dialog aria-label="放大操作畫面">
<form method="dialog"><a href="#" target="_blank" rel="noopener">另開原圖 ↗</a><button type="submit" autofocus>關閉 ×</button></form>
<img alt="">
</dialog>
<script>
${script}
initLoop(${JSON.stringify(demo).replaceAll('<', '\\u003c')});
</script>
</body>
</html>`;

await mkdir('dist/assets', { recursive: true });
for (const name of ['wyden.svg', 'mrp.jpg', 'report.jpg', 'wyden-resume.pdf']) {
  await copyFile('assets/' + name, 'dist/assets/' + name);
}
await writeFile('dist/index.html', page);
