<a class="skip" href="#main">跳到履歷</a>
<header class="wrap mast" id="top">
<a class="brand" href="#top"><span class="mark" aria-hidden="true"></span>Wyden</a>
<nav aria-label="頁面導覽"><a href="#work">經歷</a><a href="#projects">專案</a><a href="#skills">技術</a><a class="out" href="https://github.com/moonking60144-collab">GitHub <span aria-hidden="true">↗</span></a></nav>
</header>

<main id="main">
<section class="wrap hero" aria-labelledby="who">
<div class="intro">
<p class="kicker">軟體工程師 <span>/</span> Software Engineer</p>
<h1 id="who">羅智加 <i lang="en">Wyden</i></h1>
<p class="lead">我在扣件製造業負責生產報工與物料需求規劃（MRP）兩套系統，從需求分析、系統設計到開發與維運。</p>
<p>這兩套系統的起點，是現場查工令得等好幾張表單載入，生管算一次物料需求要花上半小時。我和使用者一起梳理流程，保留既有 ERP，將常用查詢和需求計算逐步移到新的 Web 系統。</p>
<div class="connect"><a class="button" href="#projects">看三個工程案例 <span aria-hidden="true">↓</span></a><a href="mailto:moonking60144@gmail.com">Email <span aria-hidden="true">↗</span></a><a href="https://leetcode.com/u/lqnIBxO4ep/">LeetCode <span aria-hidden="true">↗</span></a></div>
</div>
<div class="drawing" aria-hidden="true"><img src="assets/fastener.svg" width="540" height="390" alt=""/></div>
</section>

<nav class="wrap measures" aria-label="專案數據與案例連結">
<a href="#mrp"><span>MRP<span class="jump" aria-hidden="true">↘</span></span><strong>30<small> 分鐘</small> <em>→</em> 10–20<small> 秒</small></strong><span>MRP 整輪作業時間，依現場操作估算</span></a>
<a href="#report"><span>Report<span class="jump" aria-hidden="true">↘</span></span><strong>790 <em>/</em> 816<small> 筆</small></strong><span>2026 年 10 月，系統登記了 96.8% 的工令報工</span></a>
<a href="#je"><span>JE Reader<span class="jump" aria-hidden="true">↘</span></span><strong>11<small> 個資料來源</small></strong><span>同一輪規劃，共用一個讀取截止點</span></a>
</nav>

<section class="wrap grid-section" id="work" aria-labelledby="career">
<h2 id="career">工作經歷<span lang="en">Experience</span></h2>
<article class="employer">
<div class="job">
<header><h3>軟體工程師</h3><span class="date"><time datetime="2025-09">2025.09</time> 至今</span></header>
<p class="org">宏得螺絲工業股份有限公司</p>
<p>負責公司內部系統與資訊環境。和生產、倉儲及生管人員確認需求，將工令、報工、庫存和採購資料串接起來，持續處理上線後的流程調整與效能問題。</p>
</div>
<details class="project-fold" id="projects">
<summary>
<span class="project-word" lang="en">PROJECT</span>
<span class="project-names" lang="en">MRP · Report · JE Reader</span>
<span class="project-action"><span class="when-closed">展開</span><span class="when-open">收合</span><span class="chevron" aria-hidden="true"></span></span>
</summary>
<div class="project-body">
<article class="case" id="mrp" aria-labelledby="m-title">
<header class="case-head"><span class="index">01</span><div><h3 id="m-title">物料需求規劃 <i>MRP</i></h3><p class="stack">Next.js · TypeScript · PostgreSQL · Prisma</p></div><time class="date" datetime="2026-05">2026.05</time></header>
<div class="spread">
<figure class="shot">
<a href="assets/mrp.jpg" data-zoom aria-label="放大成品月推表"><img src="assets/mrp.jpg" alt="成品月推表第一筆示範料號的可用庫存為 2,740 件，前三期結餘依序為 1,740、740、負 260 件。" width="1640" height="888" loading="lazy"/><span aria-hidden="true">放大 ↗</span></a>
<figcaption><b>01 / A</b> 成品月推表，示範資料。第一列可用庫存為 2,740 件，每期需求 1,000 件。沒有新增產出時，第三期就會短缺 260 件。</figcaption>
</figure>
<div class="copy"><h4>從缺多少，追到哪一週要備料</h4>
<p>過去生管得在 ERP 依序執行多個步驟，一輪約 30 分鐘。我把資料同步、數量核對、需求計算和結果儲存整合成一次操作，現場觀察約 10 至 20 秒就能看到結果。</p>
<p>成品按月排生產，元件按週看缺口。兩張表共用同一版訂單、庫存與工令，生管可以從成品缺口往下查，找到影響交期的那張工令和材料。</p>
</div>
</div>
<figure class="flow" aria-labelledby="m-path">
<figcaption id="m-path"><b>01 / B</b> 一輪計算的資料流</figcaption>
<ol class="pipeline">
<li><strong>ERP 資料</strong><span>訂單、庫存、採購、工令</span></li>
<li><strong>建立本輪快照</strong><span>擷取資料、核對數量</span></li>
<li><strong>依用料關係推算</strong><span>成品 12 個月、元件 27 週</span></li>
<li><strong>儲存計算版本</strong><span>PostgreSQL 保留來源明細</span></li>
</ol>
</figure>
<div class="aside-note"><h5>一批料跨工令時，怎麼算？</h5><p>同一批線材轉給下一張工令時，前一張可能還沒結清。我用批號串起領料、耗用與退料紀錄；歸屬仍有疑義的那批先列為待查，生管核對前，該批數量不計入已保留量。</p></div>
</article>

<article class="case" id="report" aria-labelledby="r-title">
<header class="case-head"><span class="index">02</span><div><h3 id="r-title">現場生產報工 <i>Report</i></h3><p class="stack">React · TypeScript · Node.js · Express · SQLite · SSE</p></div><time class="date" datetime="2026-02">2026.02</time></header>
<div class="spread">
<figure class="shot">
<a href="assets/report.jpg" data-zoom aria-label="放大現場工令報工畫面"><img src="assets/report.jpg" alt="報工系統示範介面，左側篩選工令，右側依機台排列工單，並可切換製程、停機紀錄與效率統計。" width="1480" height="860" loading="lazy"/><span aria-hidden="true">放大 ↗</span></a>
<figcaption><b>02 / A</b> 報工系統示範畫面。現場人員依機台找到未結案工令，可在同一個介面登記產量和停機原因。</figcaption>
</figure>
<div class="copy"><h4>背景更新時，產線照常查工令</h4>
<p>現場人員原本要在 Ragic 跨表查詢，換頁時常要等資料載入。我將工令列表移到 SQLite，報工異動仍經 Node.js 寫回 Ragic。後端用 SSE 通知前端查回任務結果，斷線時改用輪詢。</p>
<p>2026 年 10 月，33 個機台代號共留下 816 筆工令報工，其中 790 筆由報工系統服務帳戶登記。統計依生產日期篩選有工令單號的紀錄。</p>
</div>
</div>
<figure class="flow report-flow" aria-labelledby="r-path">
<figcaption id="r-path"><b>02 / B</b> 讀寫分流與同步</figcaption>
<div class="lanes">
<div class="endpoint">現場操作<span>React</span></div>
<div class="paths"><div><span>查詢工令</span><span aria-hidden="true">→</span><strong>SQLite</strong></div><div><span>提交異動</span><span aria-hidden="true">→</span><strong>Ragic API</strong></div></div>
<div class="endpoint end">Node.js 背景同步<span>從 Ragic 讀回異動，更新 SQLite</span></div>
</div>
</figure>
<div class="columns">
<div><h5>同步讀到 100 件，現場改成 120 件</h5><p>我讓現場先讀原列表，背景另外建立新版。切換前，後端依異動工令 ID 讀回最新的 120 件，補進新版，再切換列表。回歸測試重現這個順序，核對切換後仍是 120 件。</p></div>
<div><h5>報工已經寫入，回應卻逾時</h5><p>同一工令的異動依序執行。送出後若沒收到回應，原任務先標為待確認，再核對 Ragic 的紀錄。測試模擬回應遺失、接著有人改量，核對首次明細只寫一次，後續修改也能保留。</p></div>
</div>
</article>

<article class="case" id="je" aria-labelledby="j-title">
<header class="case-head"><span class="index">03</span><div><h3 id="j-title">資料庫唯讀工具 <i>JE Reader</i></h3><p class="stack">Rust · Berkeley DB Java Edition · Transaction log replay</p></div><time class="date" datetime="2026-12">2026.12</time></header>
<div class="columns je-copy">
<div><h4>讓 11 個資料來源讀到同一刻</h4><p>如果先取工令、過幾秒再取領料，期間剛好發生一筆交易，兩張表就可能反映不同時點。為了讓 MRP 用一致的資料計算，我研究 Berkeley DB Java Edition 的 <code>.jdb</code> 格式，用 Rust 寫了唯讀工具。</p></div>
<div><h5>哪些異動該放進快照？</h5><p>Reader 從檢查點還原資料樹，依序重播後續紀錄。尚未提交的異動依交易 ID 暫存，收到提交紀錄才套用，中止就捨棄。所有來源讀到同一個日誌位置，才交給 MRP。回寫 ERP 仍走原來的 API。</p></div>
</div>
<figure class="je-diagram" aria-labelledby="je-flow">
<figcaption id="je-flow"><b>03 / A</b> 從交易日誌到規劃快照</figcaption>
<ol class="pipeline">
<li><strong>.jdb 檔案</strong><span>讀取檢查點與索引</span></li>
<li><strong>重播交易日誌</strong><span>追蹤提交、中止與待定異動</span></li>
<li><strong>固定讀取截止點</strong><span>擷取 11 個來源的已提交資料</span></li>
<li><strong>MRP 需求計算</strong><span>核對後儲存本輪版本</span></li>
</ol>
<fieldset class="trace">
<legend>把讀取截止點移到不同位置，看看這筆數量會讀到多少。<small>交易示意</small></legend>
<input type="radio" id="p1" name="position"/><input type="radio" id="p2" name="position" checked/><input type="radio" id="p3" name="position"/>
<div class="positions"><label for="p1"><small>01</small>原始 100 件</label><label for="p2"><small>02</small>寫入 120 件</label><label for="p3"><small>03</small>交易提交</label></div>
<div class="reading" aria-live="polite"><div class="at1"><strong>100 件</strong>讀取截止點還在這筆修改之前。</div><div class="at2"><strong>100 件</strong>日誌已有 120 件的修改，交易尚未提交。快照保留原值。</div><div class="at3"><strong>120 件</strong>已讀到提交紀錄，快照採用這筆修改。</div></div>
</fieldset>
</figure>
<div class="aside-note"><h5>怎麼核對讀取結果？</h5><p>我設計了一組 Windows 隔離實驗，使用同一份資料副本，逐項比對 10 張暫存表和 7 張運算結果表，再從瀏覽器核對畫面顯示的版本與資料庫記錄。另設工令結案、用料變更及刪除案例，對照增量讀取和全量結果。</p></div>
</article>

<dl class="project-more">
<dt>ERP 流程自動化</dt>
<dd>與現場及倉儲人員核對領料、耗用和入庫流程，以 JavaScript 開發 Ragic 工作流程，將手動扣料與完工入庫自動化，另建置料號版次管理和核價流程。</dd>
<dt>企業 AI 應用</dt>
<dd>開發可回查原文的內部知識問答，以及會議錄音、語音辨識與摘要功能，讓同事按議題查找討論內容並核對逐字稿。</dd>
<dt>基礎設施與維運</dt>
<dd>維護 Windows Server、AD 網域、Synology NAS 與公司網路。系統發生延遲時，比對主機負載、ERP 回應時間和後端事件迴圈延遲，找出等待發生在哪一段。</dd>
</dl>
<a class="projects-top" href="#projects">回到 PROJECT ↑</a>
</div>
</details>
</article>
<article class="job">
<header><h3>助理工程師</h3><span class="date"><time datetime="2025-06">2025.06</time> 至 <time datetime="2025-08">2025.08</time></span></header>
<p class="org">弘馳科技有限公司</p>
<p>設定產線讀碼器並排查設備異常，以 Python 將讀碼測試寫成可重複執行的腳本。另負責英文官網的前端開發、伺服器維護及信箱備份。</p>
</article>
</section>

<section class="wrap grid-section" id="skills" aria-labelledby="tech">
<h2 id="tech">延伸實作<span lang="en">Tools &amp; skills</span></h2>
<div class="more">
<div><h3>企業知識檢索與語音應用</h3><p>結合關鍵字與向量檢索，用措辭接近、作業規則不同的文件逐題核對引用原文。會議錄音依語音停頓分段辨識，若切點仍有人說話，就在逐字稿標記位置，方便回聽並核對摘要。</p></div>
<div><h3>ERP 開發與效能診斷</h3><p>從 Ragic 的 <code>.nui</code> 欄位定義找出不同表單中的同一個欄位，改寫公式時只換座標，保留引號內的文字。另整合主機資源、API 回應時間和 Node.js 事件迴圈延遲，協助定位等待發生在哪裡。</p></div>
<dl class="skills">
<dt>開發</dt><dd>TypeScript、JavaScript、Python、SQL、Rust</dd>
<dt>前後端</dt><dd>React、Next.js、Node.js、Express、REST API、SSE</dd>
<dt>資料處理</dt><dd>PostgreSQL、SQLite、Prisma、Berkeley DB JE</dd>
<dt>部署與維運</dt><dd>GitHub Actions、Windows Server、Active Directory、Synology NAS、Cloudflare</dd>
</dl>
</div>
</section>

<section class="wrap grid-section" aria-labelledby="open">
<h2 id="open">公開作品<span lang="en">Open source</span></h2>
<div class="more">
<div><h3><a href="https://github.com/moonking60144-collab/Agent-Config">Agent-Config ↗</a></h3><p>管理 Codex、Claude Code 與 Antigravity 的開發流程和驗證規則。把實際開發中出現的誤判整理成測試案例，對照不同規則下的程式碼審查結果。</p></div>
<div><h3><a href="https://moonking60144-collab.github.io/command-cheatsheet/">Command Atlas ↗</a></h3><p>以操作情境整理開發指令，例如如何查看 Git 分支的分岔與合併紀錄。<a href="https://github.com/moonking60144-collab/command-cheatsheet">查看原始碼 ↗</a></p></div>
</div>
</section>

<section class="wrap grid-section" aria-labelledby="education">
<h2 id="education">學歷<span lang="en">Education</span></h2>
<div class="school"><h3>健行科技大學</h3><p>資訊管理及人工智慧應用系</p></div>
</section>
</main>

<footer class="wrap foot"><div><a href="mailto:moonking60144@gmail.com">moonking60144@gmail.com ↗</a><span>桃園，台灣</span></div><a href="#top">回到頁首 ↑</a></footer>
