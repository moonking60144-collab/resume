<section class="chapter" id="about" aria-labelledby="about-title">
<h2 id="about-title"><span>01 / 關於我</span>About Me</h2>
<div class="prose">
<h3>「這一步，為什麼得靠人記得？」</h3>
<p>我在桃園做軟體開發，平常最常跟生管、倉管和產線人員一起看系統。比起只看需求單，我更喜歡請對方照平常的方式做一次。哪裡要等、哪個數字得抄到另一張表、什麼情況下不能照規則走，往往在這時候才看得出來。</p>
<p>例如一批線材換了工令，上一張還沒結清。這時候直接把領料量加總，數字看起來很完整，同一批料卻可能算了兩次。我從批號往回追，跟現場釐清每一次領用、耗用和退料，才決定哪些數量可以交給系統算。</p>
<h3>我怎麼和 AI Agent 一起工作</h3>
<p>我會先寫下要解決的問題、不能動的範圍，以及什麼結果能證明我想錯了。接著讓 Agent 追程式、比較做法、實作和補測試。我負責選擇方案，再用原始資料、操作畫面或另一套實作交叉核對。遇到判斷錯誤，就留下一個下次能重跑的案例。</p>
<a class="text-link" href="#agent">看我怎麼測試 Agent 的判斷 ↓</a>
</div>
</section>

<section class="chapter" id="work" aria-labelledby="career">
<h2 id="career"><span>02 / 工作經歷</span>Experience</h2>
<div class="timeline">
<article class="prose">
<div class="period"><time datetime="2025-09">2025.09</time> — 至今</div>
<h3>宏得螺絲工業股份有限公司</h3>
<p class="role">軟體工程師</p>
<p>剛到宏得時，我從 Ragic ERP 的表單和 JavaScript 工作流程做起，跟倉管逐筆核對扣料、完工入庫的條件，接著處理料號版次與核價。後來，我開始負責從需求訪談、資料庫設計、前後端開發到部署與維運的完整流程。</p>
<ul class="duties">
<li><strong>生產與物料規劃</strong>　我開發的報工與物料需求規劃系統，分別在 2026 年 2 月和 5 月上線。保留原 ERP 的寫入流程，將工令查詢與需求試算移到新的 Web 介面。</li>
<li><strong>內部 AI 工具</strong>　開發能回查文件原文的知識問答、會議錄音辨識與摘要。用措辭相近、作業規則不同的文件，逐題核對回答引用的段落。</li>
<li><strong>維運與效能診斷</strong>　維護公司伺服器、網域、儲存與網路。遇到報工變慢，我會把主機負載、ERP 回應時間和 Node.js 事件迴圈延遲放在同一條時間軸上比對。</li>
</ul>
<nav class="work-links" aria-label="宏得的工程案例"><span>PROJECT</span><a href="#report">Report ↓</a><a href="#mrp">MRP ↓</a><a href="#je">JE Reader ↓</a><a href="#print">Print Platform ↓</a></nav>
</article>
<article class="prose">
<div class="period"><time datetime="2025-06">2025.06</time> — <time datetime="2025-08">2025.08</time></div>
<h3>弘馳科技有限公司</h3>
<p class="role">助理工程師</p>
<p>為了不用每次調整產線讀碼器後，都手動重跑一樣的測試，我開始自學 Python，把測試寫成腳本。這是我對軟體開發產生興趣的起點。除了設定讀碼器和排查設備異常，我也負責英文官網的前端開發、伺服器維護與信箱備份。</p>
</article>
</div>
</section>

<section class="chapter" id="education" aria-labelledby="school">
<h2 id="school"><span>03 / 學歷與進修</span>Education</h2>
<div class="prose">
<div class="period"><time datetime="2025-09">2025.09</time> — 在學</div>
<h3>健行科技大學</h3>
<p class="role">資訊管理及人工智慧應用系 · 二技假日班</p>
<p>平日工作，假日回學校上課。修過動態網頁設計、AI 應用規劃及財會資訊管理系統。工作上遇到的訂單、庫存和入出庫紀錄，也讓我更想弄懂不同部門怎麼看待同一筆資料。</p>
<p>課外用 Python 練習演算法與資料結構，透過 C++ 理解指標與記憶體，再把對資料儲存的好奇帶進 Rust JE Reader，從交易日誌研究一筆修改什麼時候才算生效。</p>
</div>
</section>

<section class="chapter" id="skills" aria-labelledby="tech">
<h2 id="tech"><span>04 / 技術與實作</span>Tech Stack</h2>
<dl class="stack-list">
<dt>前端與介面</dt>
<dd><strong>TypeScript · React · Next.js</strong><p>從產線依機台找工令的操作畫面，到生管橫跨 27 週的試算表，讓使用者能從彙總數字追到來源明細。</p></dd>
<dt>後端與整合</dt>
<dd><strong>Node.js · Express · REST API · SSE</strong><p>串接 ERP，將較久的寫入交給背景任務，回傳進度與結果，處理斷線、逾時和重複提交。</p></dd>
<dt>資料庫與系統</dt>
<dd><strong>PostgreSQL · Prisma · SQLite · Rust</strong><p>用 SQL 核對規劃快照和結果表，以 SQLite 提供本地查詢，研究 Berkeley DB JE 的日誌重播與交易一致性。</p></dd>
<dt>自動化與 AI</dt>
<dd><strong>Python · JavaScript · Ragic · Agentic Workflows</strong><p>把設備測試與 ERP 規則寫成可重複執行的流程，為 AI Agent 建立任務分工、審查規則及回歸案例。</p></dd>
<dt>部署與維運</dt>
<dd><strong>GitHub Actions · Windows Server · AD · Synology NAS · Cloudflare</strong><p>從版本建置、部署，到網域帳號、儲存與服務異常排查，持續追蹤上線後的運作狀況。</p></dd>
</dl>
</section>

<section class="chapter projects" id="projects" aria-labelledby="project-title">
<h2 id="project-title"><span>05 / 精選專案</span>Selected Projects</h2>
<nav class="project-nav" aria-label="跳到個別案例">
<a href="#mrp">Funda-MRP</a><a href="#report">Ragic Report</a><a href="#je">Rust JE Reader</a><a href="#agent">Agent-Config</a><a href="#print">Funda Print Platform</a>
</nav>
<article class="case" id="mrp" aria-labelledby="m-title">
<div class="case-head">
<h3 id="m-title">Funda-MRP</h3>
<p>物料需求規劃<span>Next.js · TypeScript · PostgreSQL · Prisma</span></p>
</div>
<div class="spread">
<div class="prose">
<p class="result">30 分鐘 <span>→</span> 10–20 秒</p>
<h4>第三個月缺料，哪一週就該準備？</h4>
<p>過去生管得在 ERP 依序同步、核對、計算、儲存。我將四步整合成一次操作。依現場觀察，整輪作業從約 30 分鐘縮短到 10–20 秒，包含等待與操作時間。</p>
<p>成品看 12 個月，元件卻要按週備料。我讓月推表和 27 週的週推表共用同一版訂單、庫存與工令，保留每輪明細。生管點進某個月的缺口，就能追到相關工令和材料。</p>
</div>
<figure class="shot">
<a href="assets/mrp.jpg" data-zoom aria-label="放大成品月推表"><img src="assets/mrp.jpg" alt="成品月推表第一筆示範料號的可用庫存為 2,740 件，前三期結餘依序為 1,740、740、負 260 件。" width="1640" height="888" loading="lazy"/><span aria-hidden="true">放大 ↗</span></a>
<figcaption>成品月推表，示範資料。第一列可用庫存為 2,740 件，每期需求 1,000 件。沒有新增產出時，第三期就會短缺 260 件。</figcaption>
</figure>
</div>
<details>
<summary>計算流程與跨工令用料的判斷</summary>
<ol class="pipeline">
<li><strong>ERP 資料</strong><span>訂單、庫存、採購、工令</span></li>
<li><strong>建立本輪快照</strong><span>擷取資料、核對數量</span></li>
<li><strong>依用料關係推算</strong><span>成品 12 個月、元件 27 週</span></li>
<li><strong>儲存計算版本</strong><span>PostgreSQL 保留來源明細</span></li>
</ol>
<p>同一批線材移到下一張工令，前一張可能還沒結清。我用批號串起領料、耗用與退料。還無法確認歸屬的數量先列為待查，在生管核對前不計入已保留量。</p>
</details>
</article>

<article class="case" id="report" aria-labelledby="r-title">
<div class="case-head">
<h3 id="r-title">Ragic Report</h3>
<p>現場生產報工<span>React · Node.js · Express · SQLite · SSE</span></p>
</div>
<div class="spread">
<div class="prose">
<p class="result">790 <span>/</span> 816 筆</p>
<h4>清單在更新，產線還是得繼續報工。</h4>
<p>現場人員原本要在 Ragic 跨表找工令。我將查詢移到 SQLite，異動仍由 Node.js 寫回 Ragic。後端用 SSE 通知前端查回結果，斷線時改用輪詢。</p>
<p>依生產日期統計，2026 年 10 月有 33 個機台代號、816 筆附工令單號的報工紀錄，其中 790 筆由報工系統的服務帳戶登記，占 96.8%。</p>
</div>
<figure class="shot">
<a href="assets/report.jpg" data-zoom aria-label="放大現場工令報工畫面"><img src="assets/report.jpg" alt="報工系統示範介面，左側篩選工令，右側依機台排列工單，並可切換製程、停機紀錄與效率統計。" width="1480" height="860" loading="lazy"/><span aria-hidden="true">放大 ↗</span></a>
<figcaption>報工系統示範畫面。現場人員依機台找到未結案工令，可在同一個介面登記產量和停機原因。</figcaption>
</figure>
</div>
<details>
<summary>怎麼避免舊值蓋回來，或同一筆報工寫兩次？</summary>
<div class="lanes">
<div class="endpoint">現場操作<span>React</span></div>
<div class="paths"><div><span>查詢工令</span><span aria-hidden="true">→</span><strong>SQLite</strong></div><div><span>提交異動</span><span aria-hidden="true">→</span><strong>Ragic API</strong></div></div>
<div class="endpoint end">Node.js 背景同步<span>從 Ragic 讀回異動，更新 SQLite</span></div>
</div>
<div class="pair">
<div><h5>同步讀到 100 件，現場改成 120 件</h5><p>保留舊清單供查詢，另建新版。切換前短暫讓新寫入排隊，等進行中的寫入完成，再按異動工令 ID 讀回最新值。回歸測試刻意重現這個順序，切換後直接查 SQLite，核對仍是 120 件。</p></div>
<div><h5>報工已經寫入，回應卻逾時</h5><p>同一工令的異動依序執行。沒有收到回應時，原任務先標成待確認，查明 Ragic 的結果再決定是否重送。測試模擬回應遺失、接著有人改量，核對明細只寫一次，後續修改也還在。</p></div>
</div>
</details>
</article>

<article class="case" id="je" aria-labelledby="j-title">
<div class="case-head">
<h3 id="j-title">Rust JE Reader</h3>
<p>交易日誌唯讀工具<span>Rust · Berkeley DB Java Edition · SQL</span></p>
</div>
<div class="spread">
<div class="prose">
<p class="result">11 個來源<span> · </span>32,459 筆</p>
<h4>兩張表各自都對，放在一起卻可能算錯。</h4>
<p>先取工令、幾秒後才取領料，這段時間若剛好有交易提交，兩張表就落在不同時點。我用 Rust 從檢查點還原資料樹，重播 <code>.jdb</code> 日誌，讓所有來源共用同一個讀取截止點。ERP 回寫仍走原本的 API。</p>
<p>我按交易 ID 暫存異動，看到提交才套用，中止就捨棄。只要截止點還在提交之前，即使日誌已寫入新數量，規劃仍該使用舊值。</p>
</div>
<fieldset class="reader">
<legend>選擇讀取截止點，看看快照裡有幾件？</legend>
<input type="radio" id="p1" name="position"/><input type="radio" id="p2" name="position" checked/><input type="radio" id="p3" name="position"/>
<div class="positions"><label for="p1"><small>01</small>原始 100 件</label><label for="p2"><small>02</small>寫入 120 件</label><label for="p3"><small>03</small>交易提交</label></div>
<div class="reading" aria-live="polite"><div class="at1"><strong>100 件</strong>讀取截止點還在這筆修改之前。</div><div class="at2"><strong>100 件</strong>日誌已有 120 件的修改，交易尚未提交。快照保留原值。</div><div class="at3"><strong>120 件</strong>已讀到提交紀錄，快照採用這筆修改。</div></div>
</fieldset>
</div>
<div class="evidence">
<h4>我怎麼驗證讀取結果？</h4>
<p>在 Windows 隔離環境中，Java JE 和 Rust 各自讀取同一份快照，11 個來源共 32,459 筆相符。接著跑需求計算，兩邊都在同一筆數量不符的資料停下來。</p>
<p>我只在兩份隔離副本中修正那筆數量，再跑一次。排除每輪自動產生的識別碼，保留重複列，用 SQL 的 <code>EXCEPT ALL</code> 雙向比對 10 張暫存表和 7 張結果表，共 206,159 列，差異為 0。</p>
</div>
</article>

<article class="case" id="agent" aria-labelledby="a-title">
<div class="case-head" id="open">
<h3 id="a-title">Agent-Config</h3>
<p>個人開源專案<span>Codex · Claude Code · Antigravity</span></p>
</div>
<div class="spread">
<div class="prose">
<p class="result">24 個測試情境</p>
<h4>同樣提到「交接」，Agent 該不該動手？</h4>
<p>我把實際協作遇到的誤判整理成測試集，為每個情境寫下預期流程、能不能寫入和第一個動作。調整規則後，用同一組問題檢查行為，特別看那些只差一句話、授權卻不同的情況。</p>
<a class="text-link" href="https://github.com/moonking60144-collab/Agent-Config">查看 GitHub 專案 ↗</a>
</div>
<dl class="comparison">
<dt>「只整理一份交接摘要給我看。」</dt>
<dd>預期只回覆摘要，原任務維持不動。</dd>
<dt>「開新任務，交接後封存原任務。」</dt>
<dd>預期先讀取原對話，再建立新任務，交接完成後才封存。</dd>
</dl>
</div>
</article>

<article class="case" id="print" aria-labelledby="p-title">
<div class="case-head">
<h3 id="p-title">Funda Print Platform</h3>
<p>標籤列印平台<span>Rust · TypeScript · React Native · PDF</span></p>
</div>
<div class="spread">
<div class="prose">
<h4>只補印第 3、4 張，序號能不能跟原來一樣？</h4>
<p>我將列印平台後端從 Java 遷移至 Rust，維持網頁、手機與 MCP 用戶端原有的 API。平台要將欄位套入模板、排入印表機佇列，還要能在標籤損壞時，找回原本的那一張。</p>
<p>我用四張一批的測試工作，指定從第 3 張補印兩張。測試逐張比對 PDF 圖像，檢查頁碼仍為 3/4、4/4，原有序號也沒有被重新分配。若要求的範圍超出原批次，就在送印前拒絕。</p>
</div>
<figure class="label-demo">
<figcaption>局部補印 <span>從第 3 張起，共 2 張</span></figcaption>
<ol aria-label="原批次的四張標籤，選取第三和第四張">
<li>1/4</li><li>2/4</li><li class="chosen">3/4</li><li class="chosen">4/4</li>
</ol>
<p>原批次的頁次與序號一併保留</p>
</figure>
</div>
</article>
<div class="also">
<h3>Command Atlas</h3>
<p>我也把常用的開發指令按操作情境整理成查詢工具。例如想看 Git 分支在哪裡分岔、又在哪裡合併，可以從問題找對應的指令。</p>
<div><a href="https://moonking60144-collab.github.io/command-cheatsheet/">開啟工具 ↗</a><a href="https://github.com/moonking60144-collab/command-cheatsheet">原始碼 ↗</a></div>
</div>
</section>

<section class="chapter" id="interests" aria-labelledby="interest-title">
<h2 id="interest-title"><span>06 / 正在探索</span>Interests</h2>
<div class="questions">
<div><h3>演算法與資料結構</h3><p>工令只改了一筆，能不能只重算受影響的元件？我想比較不同的相依關係表示法，再拿全量重算當對照。</p></div>
<div><h3>資料庫與系統可靠性</h3><p>交易日誌有缺段，還能信任上一次的讀取進度嗎？我在意的是，系統怎麼知道該從哪裡恢復，又在什麼情況下應該停止。</p></div>
<div><h3>Agentic Workflows</h3><p>固定模型、程式版本與測試條件，只調整分工或審查方式，能不能讓 Agent 找到更多真正的錯誤，又不增加誤報？</p></div>
<div><h3>數學最佳化與資源分配</h3><p>機台、人力和材料都有限時，如果把「最早完工」改成「最少延遲工令」，排出來的順序會差多少？</p></div>
<div><h3>生產排程與決策支援</h3><p>我想研究工令完工時間預測與延誤預警。第一個問題是：鍛造工令第一次排定機台時，這台機器上其他工令還有多少支沒做完？如果能從當時的紀錄還原這個數字，我想測試把它納入預測，和原訂完工日、歷史工期中位數兩種基準相比，能不能更早發現延誤。</p></div>
</div>
</section>

<section class="chapter" id="contact" aria-labelledby="contact-title">
<h2 id="contact-title"><span>07 / 聯絡我</span>Contact</h2>
<div class="contact-links">
<a class="email" href="mailto:moonking60144@gmail.com">moonking60144@gmail.com ↗</a>
<div><a href="https://github.com/moonking60144-collab">GitHub ↗</a><a href="https://leetcode.com/u/lqnIBxO4ep/">LeetCode ↗</a><a class="download" href="assets/wyden-resume.pdf" download="Wyden-Resume.pdf">下載履歷 PDF ↓</a></div>
</div>
</section>
