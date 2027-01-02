# [Wyden｜Software Engineer](https://moonking60144-collab.github.io/resume/)

- `content.js`：首頁的 `hero.headline`、`hero.intro`，以及 ∞ 六個階段的案例文案。
- `resume.md`：從 About Me 到 Contact 的七個區塊。保留 `#mrp`、`#report`、`#je`，讓 GitHub Profile 的專案連結可直接定位。
- `style.css`：桌機、手機、深淺色與 A4 列印版。互動行為在 `app.js`。

首次使用執行 `npm ci`。修改後執行 `npm run build`，直接開啟 `dist/index.html` 預覽。

下載連結使用靜態檔 `assets/wyden-resume.pdf`。更新文案後，可從預覽頁列印為 A4 PDF（關閉瀏覽器頁首與頁尾），核對分頁並替換該檔，再執行一次建置。
