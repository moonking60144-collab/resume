import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { marked } from 'marked';

const markdown = await readFile('resume.md', 'utf8');
const styles = await readFile('style.css', 'utf8');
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
<title>羅智加 Wyden｜軟體工程師</title>
<meta name="description" content="製造業軟體工程師羅智加的履歷與工程案例：物料需求規劃、現場生產報工、Rust JE Reader。">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23134cc0' d='M16 0 30 8v16l-14 8L2 24V8Z'/%3E%3Ccircle fill='white' cx='16' cy='16' r='6'/%3E%3C/svg%3E">
<style>${styles}</style>
</head>
<body>
${marked.parse(markdown)}
<p class="wrap build">最後更新 ${updated}${source}</p>
<dialog aria-label="放大操作畫面">
<form method="dialog"><a href="#" target="_blank" rel="noopener">另開原圖 ↗</a><button type="submit" autofocus>關閉 ×</button></form>
<img alt="">
</dialog>
<script>
const projects = document.getElementById('projects');
function revealProject(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target || !projects.contains(target) || projects.open) return;
  projects.open = true;
  target.scrollIntoView({ block: 'start' });
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  revealProject(link.hash);
});
window.addEventListener('hashchange', () => revealProject(location.hash));
revealProject(location.hash);
const viewer = document.querySelector('dialog');
const preview = viewer.querySelector('img');
for (const link of document.querySelectorAll('a[data-zoom]')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    preview.alt = link.querySelector('img').alt;
    preview.src = link.href;
    viewer.querySelector('a').href = link.href;
    viewer.showModal();
  });
}
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
</script>
</body>
</html>`;

await mkdir('dist/assets', { recursive: true });
for (const name of ['fastener.svg', 'mrp.jpg', 'report.jpg']) {
  await copyFile('assets/' + name, 'dist/assets/' + name);
}
await writeFile('dist/index.html', page);
