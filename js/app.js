/* ============================================
   ニュースBot（デモ版）
   ※掲載しているニュースはすべて架空のサンプルデータです。
   ============================================ */

// ---------- 架空のサンプルニュースデータ ----------
const NEWS_DATA = [
  {
    id: 1,
    category: "IT",
    title: "新しい業務効率化ツール「ワークフローX」が公開",
    date: "2026-07-04 08:00",
    body: "業務効率化を支援する新しいクラウドツール「ワークフローX」が本日公開された。\n書類作成・承認・共有までの流れを一つの画面で完結できる点が特徴で、中小企業でも導入しやすい料金体系となっている。\n開発チームは「日々の定型業務にかかる時間を半分にすることを目指した」とコメントしている。",
    summary: "業務効率化クラウドツール「ワークフローX」が公開。書類作成から承認・共有までを一画面で完結でき、中小企業向けの手頃な料金体系が特徴。",
    points: [
      "書類作成・承認・共有を一つの画面で完結",
      "中小企業でも導入しやすい料金体系",
      "定型業務の時間を半減させることが目標"
    ],
    delivered: true,
    channel: "LINE",
    aiTime: 1.2
  },
  {
    id: 2,
    category: "IT",
    title: "AIを活用した顧客対応システムの提供開始",
    date: "2026-07-04 08:00",
    body: "AIが問い合わせ内容を自動で判別し、最適な回答を提示する顧客対応システムの提供が開始された。\nよくある質問への一次対応をAIが担うことで、担当者はより複雑な相談に集中できるようになる。\n夜間や休日の問い合わせにも自動で対応できるため、顧客満足度の向上が期待される。",
    summary: "AIが問い合わせを自動判別して回答する顧客対応システムが提供開始。一次対応をAIが担い、夜間・休日対応も可能になることで顧客満足度向上が期待される。",
    points: [
      "AIが問い合わせ内容を自動判別し回答を提示",
      "担当者は複雑な相談に集中できる",
      "夜間・休日も自動対応が可能"
    ],
    delivered: true,
    channel: "LINE",
    aiTime: 1.5
  },
  {
    id: 3,
    category: "ビジネス",
    title: "中小企業向けDX支援サービスが開始",
    date: "2026-07-04 07:30",
    body: "中小企業のデジタル化を支援する新サービスが開始された。\n専門知識がなくても導入できるよう、初期設定から運用サポートまでを一括で提供する。\n紙の書類管理からの脱却や、業務データの見える化など、企業ごとの課題に合わせた支援メニューが用意されている。",
    summary: "中小企業向けのDX支援サービスが開始。初期設定から運用まで一括サポートし、ペーパーレス化やデータの見える化など企業ごとの課題に対応する。",
    points: [
      "初期設定から運用サポートまで一括提供",
      "専門知識がなくても導入可能",
      "企業ごとの課題に合わせた支援メニュー"
    ],
    delivered: true,
    channel: "Slack",
    aiTime: 1.1
  },
  {
    id: 4,
    category: "経済",
    title: "地域企業の設備投資が3年連続で増加",
    date: "2026-07-04 07:00",
    body: "地域企業を対象とした調査によると、設備投資額が3年連続で増加していることが分かった。\n特に省人化・自動化に関する投資が伸びており、人手不足への対応が背景にあるとみられる。\n調査担当者は「デジタル関連投資は今後も拡大が続く見込み」と分析している。",
    summary: "地域企業の設備投資が3年連続で増加。人手不足を背景に省人化・自動化への投資が伸びており、デジタル関連投資は今後も拡大が見込まれる。",
    points: [
      "設備投資額が3年連続で増加",
      "省人化・自動化への投資が中心",
      "背景には人手不足への対応"
    ],
    delivered: true,
    channel: "Slack",
    aiTime: 0.9
  },
  {
    id: 5,
    category: "IT",
    title: "音声入力で日報を作成できるアプリが登場",
    date: "2026-07-04 06:30",
    body: "話すだけで日報が完成するスマートフォンアプリが登場した。\n移動中に音声で報告内容を吹き込むと、AIが文章を整えて日報の形式に自動変換する。\n営業担当者など外出の多い職種を中心に、利用が広がると見込まれている。",
    summary: "音声入力だけで日報を作成できるアプリが登場。AIが話した内容を整った文章に自動変換するため、外出の多い営業職などでの活用が見込まれる。",
    points: [
      "音声を吹き込むだけで日報が完成",
      "AIが文章を自動で整形",
      "営業など外出の多い職種で活用が期待"
    ],
    delivered: true,
    channel: "メール",
    aiTime: 1.3
  },
  {
    id: 6,
    category: "ビジネス",
    title: "テレワーク定着に向けた新しい勤務制度の導入広がる",
    date: "2026-07-04 06:00",
    body: "テレワークとオフィス勤務を柔軟に組み合わせる新しい勤務制度を導入する企業が増えている。\n週の出社日数を社員自身が選べる仕組みや、地方在住のまま働ける制度など、形はさまざまだ。\n採用力の強化や離職率の低下につながったという声も聞かれる。",
    summary: "テレワークと出社を柔軟に組み合わせる勤務制度の導入が拡大。出社日数の自己選択制などにより、採用力強化や離職率低下の効果も報告されている。",
    points: [
      "出社日数を社員が選べる制度が増加",
      "地方在住のまま働ける仕組みも",
      "採用力強化・離職率低下の効果"
    ],
    delivered: false,
    channel: null,
    aiTime: 1.4
  },
  {
    id: 7,
    category: "経済",
    title: "キャッシュレス決済の利用率が過去最高を更新",
    date: "2026-07-04 05:30",
    body: "最新の調査で、キャッシュレス決済の利用率が過去最高を更新したことが分かった。\n小規模店舗での導入が進んだことが要因の一つとされ、決済手段の多様化も進んでいる。\n専門家は「今後は決済データを活用した経営改善が焦点になる」と指摘する。",
    summary: "キャッシュレス決済の利用率が過去最高を更新。小規模店舗への普及が進み、今後は決済データを活用した経営改善が注目される。",
    points: [
      "利用率が過去最高を更新",
      "小規模店舗での導入拡大が要因",
      "決済データの経営活用が今後の焦点"
    ],
    delivered: false,
    channel: null,
    aiTime: 1.0
  },
  {
    id: 8,
    category: "IT",
    title: "社内文書をAIが自動整理する新機能が発表",
    date: "2026-07-04 05:00",
    body: "文書管理サービスに、AIが社内文書を自動で分類・整理する新機能が追加された。\nファイル名や内容をAIが読み取り、適切なフォルダへの振り分けやタグ付けを自動で行う。\n「探す時間」を減らすことで、社員一人あたり月数時間の削減効果が見込まれるという。",
    summary: "AIが社内文書を自動分類・整理する新機能が発表。フォルダ振り分けやタグ付けを自動化し、文書を探す時間を大幅に削減できる。",
    points: [
      "AIが文書の分類・タグ付けを自動化",
      "ファイル内容を読み取り自動で振り分け",
      "一人あたり月数時間の削減効果を見込む"
    ],
    delivered: false,
    channel: null,
    aiTime: 1.2
  },
  {
    id: 9,
    category: "ライフ",
    title: "健康経営に取り組む企業が増加、支援サービスも充実",
    date: "2026-07-04 04:30",
    body: "社員の健康づくりを経営課題として取り組む「健康経営」を導入する企業が増えている。\n歩数計アプリと連動した社内イベントや、オンライン健康相談などの支援サービスも充実してきた。\n生産性の向上や医療費の削減につながるとして、中小企業にも広がりを見せている。",
    summary: "社員の健康を経営課題と捉える「健康経営」が拡大中。アプリ連動イベントやオンライン健康相談などの支援も充実し、中小企業にも広がっている。",
    points: [
      "健康経営を導入する企業が増加",
      "アプリ連動イベントなど支援サービスが充実",
      "生産性向上・医療費削減の効果に期待"
    ],
    delivered: true,
    channel: "LINE",
    aiTime: 1.6
  },
  {
    id: 10,
    category: "ライフ",
    title: "オンライン学習で資格取得を目指す社会人が増加",
    date: "2026-07-04 04:00",
    body: "スキマ時間を活用したオンライン学習で、資格取得を目指す社会人が増えている。\nスマートフォンだけで学べる講座や、AIが苦手分野を分析して出題する仕組みが人気を集めている。\n企業側も学習費用の補助制度を設けるなど、社員の学び直しを後押しする動きが広がっている。",
    summary: "オンライン学習で資格取得を目指す社会人が増加。AIによる苦手分析機能が人気で、企業も費用補助などで学び直しを支援する動きが拡大している。",
    points: [
      "スキマ時間のオンライン学習が人気",
      "AIが苦手分野を分析して出題",
      "企業の学習費用補助も拡大"
    ],
    delivered: false,
    channel: null,
    aiTime: 1.1
  }
];

// 配信先の表示順
const CHANNELS = ["LINE", "Slack", "メール"];

// ---------- 共通ユーティリティ ----------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusBadge(delivered) {
  return delivered
    ? '<span class="status status-delivered">配信済み</span>'
    : '<span class="status status-pending">配信待ち</span>';
}

// ---------- 画面切替 ----------
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

navItems.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const viewName = btn.dataset.view;

    navItems.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");

    views.forEach(function (v) { v.classList.remove("active"); });
    document.getElementById("view-" + viewName).classList.add("active");

    sidebar.classList.remove("open");
    window.scrollTo(0, 0);
  });
});

menuToggle.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});

// ---------- ① ダッシュボード ----------
function renderDashboard() {
  const fetched = NEWS_DATA.length;
  const summarized = NEWS_DATA.filter(function (n) { return n.summary; }).length;
  const delivered = NEWS_DATA.filter(function (n) { return n.delivered; }).length;

  document.getElementById("statFetched").textContent = fetched;
  document.getElementById("statSummarized").textContent = summarized;
  document.getElementById("statDelivered").textContent = delivered;

  const latest = NEWS_DATA.slice(0, 5);
  const list = document.getElementById("latestList");
  list.innerHTML = latest.map(function (n) {
    return (
      "<li>" +
      '<span class="badge">' + escapeHtml(n.category) + "</span>" +
      '<span class="latest-title">' + escapeHtml(n.title) + "</span>" +
      '<span class="latest-date">' + escapeHtml(n.date) + "</span>" +
      statusBadge(n.delivered) +
      "</li>"
    );
  }).join("");
}

// 配信先ごとの件数
function renderChannelCounts() {
  const list = document.getElementById("channelList");
  list.innerHTML = CHANNELS.map(function (ch) {
    const count = NEWS_DATA.filter(function (n) {
      return n.delivered && n.channel === ch;
    }).length;
    return (
      "<li>" +
      '<span class="channel-name">' + escapeHtml(ch) + "</span>" +
      '<span class="channel-count">' + count + '<span class="channel-unit">件</span></span>' +
      "</li>"
    );
  }).join("");
}

// ---------- ② ニュース一覧 ----------
let currentCategory = "すべて";
let searchQuery = "";

function renderCategoryFilter() {
  const categories = ["すべて"];
  NEWS_DATA.forEach(function (n) {
    if (categories.indexOf(n.category) === -1) categories.push(n.category);
  });

  const bar = document.getElementById("categoryFilter");
  bar.innerHTML = categories.map(function (c) {
    const activeClass = c === currentCategory ? " active" : "";
    return '<button class="filter-btn' + activeClass + '" data-category="' + escapeHtml(c) + '">' + escapeHtml(c) + "</button>";
  }).join("");

  bar.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentCategory = btn.dataset.category;
      renderCategoryFilter();
      renderNewsTable();
    });
  });
}

function renderNewsTable() {
  const rows = NEWS_DATA.filter(function (n) {
    const matchCategory = currentCategory === "すべて" || n.category === currentCategory;
    const matchSearch = searchQuery === "" || n.title.indexOf(searchQuery) !== -1;
    return matchCategory && matchSearch;
  });

  const tbody = document.getElementById("newsTableBody");
  if (rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#6b7684;">該当するニュースがありません。</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map(function (n) {
    return (
      "<tr>" +
      '<td><span class="badge">' + escapeHtml(n.category) + "</span></td>" +
      '<td class="col-title">' + escapeHtml(n.title) + "</td>" +
      '<td class="col-date">' + escapeHtml(n.date) + "</td>" +
      '<td class="col-summary">' + escapeHtml(n.summary) + "</td>" +
      "<td>" + statusBadge(n.delivered) + "</td>" +
      "</tr>"
    );
  }).join("");
}

// タイトル検索
document.getElementById("searchInput").addEventListener("input", function (e) {
  searchQuery = e.target.value.trim();
  renderNewsTable();
});

// ---------- ③ AI要約プレビュー ----------
let selectedArticleId = NEWS_DATA[0].id;

function renderArticleSelector() {
  const list = document.getElementById("articleSelectList");
  list.innerHTML = NEWS_DATA.map(function (n) {
    const activeClass = n.id === selectedArticleId ? " active" : "";
    return (
      "<li>" +
      '<button class="article-select-btn' + activeClass + '" data-id="' + n.id + '">' +
      escapeHtml(n.title) +
      "</button></li>"
    );
  }).join("");

  list.querySelectorAll(".article-select-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedArticleId = Number(btn.dataset.id);
      renderArticleSelector();
      renderPreview();
    });
  });
}

function renderPreview() {
  const article = NEWS_DATA.find(function (n) { return n.id === selectedArticleId; });
  if (!article) return;

  document.getElementById("previewTitle").textContent = article.title;
  document.getElementById("previewMeta").textContent =
    "カテゴリ：" + article.category + "｜取得日時：" + article.date;
  document.getElementById("previewBody").textContent = article.body;

  // AI処理情報（架空データ）：要約率は本文と要約の文字数から算出
  const ratio = Math.round((article.summary.length / article.body.length) * 100);
  const status = article.summary ? "要約完了" : "処理中";
  document.getElementById("previewAiMeta").textContent =
    "AI処理時間：" + article.aiTime.toFixed(1) + "秒" +
    "｜要約率：約" + ratio + "%（" + article.body.length + "文字 → " + article.summary.length + "文字）" +
    "｜処理ステータス：" + status;

  document.getElementById("previewSummary").textContent = article.summary;

  document.getElementById("previewPoints").innerHTML = article.points.map(function (p) {
    return "<li>" + escapeHtml(p) + "</li>";
  }).join("");
}

// ---------- 初期化 ----------
renderDashboard();
renderChannelCounts();
renderCategoryFilter();
renderNewsTable();
renderArticleSelector();
renderPreview();
