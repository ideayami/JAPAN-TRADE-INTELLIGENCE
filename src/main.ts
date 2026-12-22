import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
interface Category { name: string; detail: string; source: string; url: string }
const CUSTOMS = { source: '財務省貿易統計', url: 'https://www.customs.go.jp/toukei/info/' };
const JETRO = { source: 'JETRO（日本貿易振興機構）', url: 'https://www.jetro.go.jp/' };
const METI_EPA = { source: '経済産業省 EPA/FTA/投資協定', url: 'https://www.meti.go.jp/policy/trade_policy/epa/index.html' };
const MOFA_FTA = { source: '外務省 我が国の経済連携協定（EPA／FTA）等の取組', url: 'https://www.mofa.go.jp/mofaj/gaiko/fta/index.html' };
const MAFF_EXPORT = { source: '農林水産省 日本国内の輸出に係る制度', url: 'https://www.maff.go.jp/j/shokusan/export/e_info/seido/index.html' };
const METI_ANPO = { source: '経済産業省 安全保障貿易管理', url: 'https://www.meti.go.jp/policy/anpo/' };

const STATISTICS: Category[] = [
  { name: '輸出額', detail: '2025年の日本の輸出額（世界向け総額・確定値）は110.40兆円。2024年は107.09兆円。本サイトの実データ検索で1979年以降の地域別推移を確認できます。', ...CUSTOMS },
  { name: '輸入額', detail: '2025年の日本の輸入額（世界から・確定値）は113.57兆円。2024年は112.72兆円。本サイトの実データ検索で1979年以降の地域別推移を確認できます。', ...CUSTOMS },
  { name: '貿易収支', detail: '2025年は輸出110.40兆円・輸入113.57兆円で、差引は約3.17兆円の輸入超過（確定値からの算出）。2026年1〜10月は輸出104.93兆円・輸入108.76兆円で約3.83兆円の輸入超過（月次データからの算出、直近月は速報値）。', ...CUSTOMS },
  { name: '輸出数量', detail: '世界向け品目別月次データ（1988年1月〜2026年10月）で、原資料に数量が公表されている品目（単位は品目ごとに表示）の輸出数量を収録しています。数量が公表されていない品目は「データなし」と表示します。', ...CUSTOMS },
  { name: '輸入数量', detail: '世界からの品目別月次データ（1988年1月〜2026年10月）で、原資料に数量が公表されている品目（単位は品目ごとに表示）の輸入数量を収録しています。数量が公表されていない品目は「データなし」と表示します。', ...CUSTOMS },
  { name: '品目別輸出入', detail: '概況品83品目の輸出入額（2000〜2025年、26,494件）を収録。2025年の輸出は輸送用機器24.14兆円、一般機械19.71兆円、電気機器18.54兆円が上位です。', ...CUSTOMS },
  { name: '国別輸出入', detail: '国別年別総額（242か国・地域、1979〜2025年、22,748件）と地域別総額（1,128件）を収録。2025年の輸出はアメリカ合衆国20.37兆円、中華人民共和国18.78兆円、台湾7.91兆円が上位です。地域別月次総額（1979年1月〜2026年10月、13,776件）も収録しています。', ...CUSTOMS },
  { name: '貿易依存度', detail: '2025年の輸出入合計は223.97兆円（確定値からの算出）。貿易依存度の算出にはGDPが必要で本サイト未収録のため、依存度そのものは未算出です。GDPは内閣府・e-Statの国民経済計算で確認してください。', ...CUSTOMS },
];
const ITEMS: Category[] = [
  { name: '農林水産物', detail: '概況品「食料品及び動物」の2025年輸出1.10兆円・輸入9.01兆円。輸出時の検疫証明書等の制度は農林水産省の輸出制度ページで確認できます。', ...CUSTOMS },
  { name: '食品', detail: '概況品「１．食料品」の2025年輸出1.37兆円・輸入10.23兆円。', ...CUSTOMS },
  { name: '化学製品', detail: '2025年輸出11.85兆円・輸入12.19兆円。', ...CUSTOMS },
  { name: '医薬品', detail: '2025年輸出1.41兆円・輸入5.24兆円で輸入超過。', ...CUSTOMS },
  { name: '鉄鋼', detail: '2025年輸出3.93兆円・輸入1.22兆円で輸出超過。', ...CUSTOMS },
  { name: '金属', detail: '概況品「非鉄金属」の2025年輸出2.82兆円・輸入2.83兆円。', ...CUSTOMS },
  { name: '機械', detail: '概況品「一般機械」の2025年輸出19.71兆円・輸入12.27兆円。輸出品目の上位分野です。', ...CUSTOMS },
  { name: '電子部品', detail: '概況品「半導体等電子部品」の2025年輸出6.59兆円・輸入4.18兆円。', ...CUSTOMS },
  { name: '半導体関連', detail: '概況品「半導体等製造装置」の2025年輸出4.55兆円（2023年3.54兆円から増加）。本サイト収録は輸出系列のみで、輸入系列は未収録です。', ...CUSTOMS },
  { name: '自動車', detail: '2025年輸出17.61兆円・輸入2.01兆円。単一品目として最大級の輸出品目です。', ...CUSTOMS },
  { name: '精密機器', detail: '概況品「科学光学機器」の2025年輸出2.68兆円・輸入2.57兆円。', ...CUSTOMS },
  { name: '繊維', detail: '概況品「織物用糸及び繊維製品」の2025年輸出0.85兆円・輸入1.16兆円。', ...CUSTOMS },
  { name: 'エネルギー資源', detail: '概況品「鉱物性燃料」の2025年輸出1.26兆円・輸入22.15兆円。輸入品目の最大分野です。', ...CUSTOMS },
];
const MARKETS: Category[] = [
  { name: '国別市場規模', detail: 'JETROの国・地域別情報で各国の基礎データと市場概況を確認できます。本サイトでは国別市場規模の数値を未収録のため、対象国を選んで公式情報で確認してください。', ...JETRO },
  { name: '人口', detail: '対象国の人口はJETRO国・地域別情報の基礎データで確認できます。本サイト未収録のため数値は掲載していません。', ...JETRO },
  { name: '所得水準', detail: '対象国の所得水準はJETRO国・地域別情報の基礎データで確認できます。本サイト未収録のため数値は掲載していません。', ...JETRO },
  { name: 'GDP', detail: '対象国のGDPはJETRO国・地域別情報の基礎データで確認できます。本サイト未収録のため数値は掲載していません。', ...JETRO },
  { name: '経済成長率', detail: '対象国の経済成長率はJETRO国・地域別情報と各国公式統計で確認できます。実績と予測を区別して確認してください。', ...JETRO },
  { name: '輸入需要', detail: '日本の地域別輸出額は本サイト実データで確認できます（2025年：アジア59.90兆円、北米22.02兆円）。対象国の品目別輸入需要はJETROの市場調査資料で確認してください。', ...JETRO },
  { name: '品目別市場規模', detail: '品目別の市場規模はJETROの市場調査・レポートで確認できます。本サイトでは日本の品目別輸出入額（概況品83品目）を収録しています。', ...JETRO },
  { name: '市場成長率', detail: '市場成長率は対象国・品目の公式統計とJETROレポートで、対象期間を明示して確認してください。予測値は実績と区別します。', ...JETRO },
  { name: '消費動向', detail: '消費動向はJETROの国・地域別レポートで確認できます。本サイト未収録のため、対象国・品目ごとに公式レポートを確認してください。', ...JETRO },
];
const RULES: Category[] = [
  { name: '国別関税制度', detail: '輸出先国の関税率はJETRO経由のWorld Tariff（175カ国収録、要ユーザー登録）等で確認できます。最終的には輸入国税関の公式情報で確認してください。', ...JETRO },
  { name: '品目別関税率', detail: '日本へ輸入する場合の関税率は、HSコードを確認したうえで税関の実行関税率表（輸入統計品目表）で基本・暫定・WTO協定・特恵・EPA税率を確認します。品名だけでは税率は確定しません。', ...CUSTOMS },
  { name: '輸入規制', detail: '輸入時は関税だけでなく他法令（食品衛生・検疫・製品安全等）の許可・検査が必要な場合があります。品目ごとに所管官庁の公式情報で確認してください。', ...CUSTOMS },
  { name: '輸出規制', detail: '安全保障貿易管理は外為法に基づき、リスト規制とキャッチオール規制に該当する貨物の輸出・技術提供には経済産業大臣の許可が必要です。該非判定は経済産業省の公式情報で確認してください。', ...METI_ANPO },
  { name: '原産地規則', detail: 'EPA税率の適用には、協定税率の設定、原産品であること（原産地基準）、積送基準、証明書類等の手続的規定を満たす必要があります。協定ごとに条件が異なります。', ...METI_EPA },
  { name: '検疫制度', detail: '植物の輸出は植物防疫所の輸出検査と植物検疫証明書、畜産物の輸出は動物検疫所の輸出検査と輸出検疫証明書が、相手国の要求に応じて必要です。品目・輸出先ごとに確認してください。', ...MAFF_EXPORT },
  { name: '通関制度', detail: '輸出入は税関への申告・審査・許可の手続きを経ます。申告はNACCSによる電子申告が中心で、輸入では関税・消費税の納付後に許可されます。詳細は税関の公式案内で確認してください。', ...CUSTOMS },
  { name: '経済連携協定（EPA）', detail: '発効済みEPAの例：シンガポール（2002年11月）、メキシコ（2005年4月）、ASEAN（2008年12月）、CPTPP（2018年12月）、日EU（2019年2月）、日英（2021年1月）、RCEP（2022年1月）。最新の発効・署名状況は外務省・経済産業省の一覧で確認してください。', ...MOFA_FTA },
  { name: '自由貿易協定（FTA）', detail: '日本は関税撤廃に加え投資・サービス等を含むEPAの締結を軸に取り組んでいます。日米貿易協定は2020年1月に発効。交渉中の協定は発効済みと区別して外務省一覧で確認してください。', ...MOFA_FTA },
];
const SUPPORT: Category[] = [
  { name: '海外展開支援制度', detail: 'JETROは輸出支援・海外進出支援のサービスを提供しています。対象・条件は制度ごとに異なるため、JETRO公式ページで最新の募集内容を確認してください。', ...JETRO },
  { name: '輸出支援制度', detail: 'JETROの輸出支援では展示会・商談会、市場調査、相談対応等を利用できます。農林水産物・食品の輸出制度は農林水産省のページでも確認できます。', ...JETRO },
  { name: '海外展示会', detail: 'JETROは海外有力展示会へのジャパンパビリオン（日本企業共同ブース）出展を募集しています。出展は有料で、募集中の展示会はJETRO公式ページで確認できます。', ...JETRO },
  { name: '海外商談会', detail: 'JETROは国内で海外バイヤーを招へいする商談会（参加費無料、通訳手配あり）等を開催しています。募集中の商談会はJETRO公式ページで確認できます。', ...JETRO },
  { name: '海外市場調査資料', detail: 'JETROは国・地域別レポートや市場調査資料を公開しています。対象国・品目で検索し、公表日を確認して利用してください。', ...JETRO },
  { name: '国別ビジネス情報', detail: 'JETROの国・地域別情報で基礎データ、貿易・投資制度、ビジネス慣行等を確認できます。', ...JETRO },
  { name: '海外進出相談窓口', detail: 'JETROの最寄りの貿易情報センター・事務所へ相談できます。相談前に輸出先国・品目・HSコードを整理すると確認が進めやすくなります。', ...JETRO },
];

const SOURCES = [
  { name: '財務省 貿易統計', url: 'https://www.customs.go.jp/toukei/info/', note: '日本の輸出入統計' },
  { name: 'JETRO', url: 'https://www.jetro.go.jp/', note: '国別市場・海外展開情報' },
  { name: '経済産業省', url: 'https://www.meti.go.jp/', note: '貿易・輸出管理情報' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '国内産業・経済統計' },
];

const CUSTOMS_BY_PREF: Record<string, string> = {
  '北海道':'函館税関','青森県':'函館税関','岩手県':'函館税関','秋田県':'函館税関',
  '山形県':'東京税関','群馬県':'東京税関','埼玉県':'東京税関','千葉県':'東京税関（一部）・横浜税関','東京都':'東京税関','新潟県':'東京税関','山梨県':'東京税関',
  '宮城県':'横浜税関','福島県':'横浜税関','茨城県':'横浜税関','栃木県':'横浜税関','神奈川県':'横浜税関',
  '長野県':'名古屋税関','岐阜県':'名古屋税関','静岡県':'名古屋税関','愛知県':'名古屋税関','三重県':'名古屋税関',
  '富山県':'大阪税関','石川県':'大阪税関','福井県':'大阪税関','滋賀県':'大阪税関','京都府':'大阪税関','大阪府':'大阪税関','奈良県':'大阪税関','和歌山県':'大阪税関',
  '兵庫県':'神戸税関','鳥取県':'神戸税関','島根県':'神戸税関','岡山県':'神戸税関','広島県':'神戸税関','徳島県':'神戸税関','香川県':'神戸税関','愛媛県':'神戸税関','高知県':'神戸税関',
  '山口県':'門司税関','福岡県':'門司税関・長崎税関（地域により異なる）','佐賀県':'門司税関（一部）・長崎税関','長崎県':'長崎税関・門司税関（対馬市・壱岐市）','大分県':'門司税関','宮崎県':'門司税関',
  '熊本県':'長崎税関','鹿児島県':'長崎税関','沖縄県':'沖縄地区税関',
};

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN TRADE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/data">実データ検索</a>
        <a href="#/analysis">国別・集中度分析</a>
        <a href="#/statistics">輸出入統計</a>
        <a href="#/items">品目別分析</a>
        <a href="#/hs">HSコード確認</a>
        <a href="#/map">貿易マップ</a>
        <a href="#/markets">海外市場</a>
        <a href="#/rules">関税・制度</a>
        <a href="#/support">海外展開支援</a>
        <a href="#/regions">地域別</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AI貿易相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN TRADE INTELLIGENCE — 全国貿易・国際取引・海外市場分析プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '出典のない情報を生成しません。関税率や輸入可否をAIが断定せず、公式情報とAI分析を区別します。実績値・推計値・予測値を明確に区別します。');
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-trade-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本企業と世界市場を、つなぐ'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['実データ検索', '財務省貿易統計の地域別・品目別輸出入額を検索', '#/data'],
    ['国別・集中度分析', '国別推移、上位国シェア、地域別シェアを実データから算出', '#/analysis'],
    ['輸出入統計分析', '輸出入額・貿易収支・依存度', '#/statistics'],
    ['品目別貿易分析', '概況品83品目の金額・割合・推移', '#/items'],
    ['HSコード確認ガイド', '桁の分解と公式品目表・事前教示への導線（分類は断定しません）', '#/hs'],
    ['貿易マップ', '地理圏ごとの輸出入シェアをタイル表示（模式図）', '#/map'],
    ['海外市場分析', '市場規模と輸入需要', '#/markets'],
    ['関税・貿易制度検索', '関税・規制・EPA・FTA', '#/rules'],
    ['海外展開支援情報', '支援制度・展示会・相談窓口', '#/support'],
    ['地域別貿易情報', '47都道府県の貿易関連情報', '#/regions'],
    ['ブックマーク', '国・品目を保存（このブラウザ内）', '#/bookmarks'],
    ['AI貿易相談', '市場調査の確認項目の整理補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
    ['運用方針', '制度情報の扱いと無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);

  const press = el('div', 'card');
  const pressLink = el('a', 'button secondary', '公式発表を開く');
  pressLink.href = 'https://www.customs.go.jp/toukei/shinbun/trade-st/2026/2026114.html';
  pressLink.target = '_blank'; pressLink.rel = 'noopener noreferrer';
  press.append(el('h2', '', '2026年11月分 貿易統計（速報・報道発表）'),
    el('p', '', '輸出 108,296億円（前年同月比 +11.5%）／輸入 120,462億円（前年同月比 +27.5%）／差引 △12,166億円。輸出はFOB価格、輸入はCIF価格です。'),
    el('p', 'meta', '出典：財務省貿易統計「令和8年11月分貿易統計（速報）」（2026年12月16日公表、2026-12-22確認）。本サイト収録の月次CSV系列は2026年10月分までで、11月分はCSV系列へ未収録のため、報道発表値として区別して表示しています。速報値は後で修正される場合があります。'),
    pressLink);
  page.append(press);
  const latest = el('div', 'card');
  latest.append(el('h2', '', '最新月の輸出入（実データ）'), el('p', 'meta', 'データを読み込んでいます…'));
  page.append(latest);
  void (async () => {
    try {
      const res = await fetch('data/trade-monthly.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const m = await res.json() as { source: string; fetchedAt: string; note: string; regions: string[]; months: string[]; parts: string[] };
      const parts = await Promise.all(m.parts.map(async (name) => {
        const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return await r.json() as Array<{ r: number; f: string; v: Array<number | null> }>;
      }));
      const series = parts.flat();
      const worldIdx = m.regions.indexOf('世界');
      const last = m.months.length - 1;
      const get = (flow: string, k: number) => series.find((x) => x.r === worldIdx && x.f === flow)?.v[k] ?? null;
      const exp = get('輸出', last); const imp = get('輸入', last);
      const expPrev = get('輸出', last - 12); const impPrev = get('輸入', last - 12);
      const yoy = (v: number | null, prev: number | null) => v === null || !prev ? 'データなし' : `${((v / prev - 1) * 100).toFixed(1)}%`;
      latest.replaceChildren(el('h2', '', `最新月 ${m.months[last]} の輸出入（世界・速報値）`),
        el('p', '', `輸出 ${exp === null ? 'データなし' : oku(exp)}（前年同月比 ${yoy(exp, expPrev)}）／輸入 ${imp === null ? 'データなし' : oku(imp)}（前年同月比 ${yoy(imp, impPrev)}）／貿易収支 ${exp === null || imp === null ? 'データなし' : oku(exp - imp)}（算出）`),
        el('p', 'meta', `出典：${m.source}／取得日：${m.fetchedAt}／${m.note}`));
    } catch {
      latest.replaceChildren(el('h2', '', '最新月の輸出入（実データ）'),
        el('p', 'meta', 'データを取得できませんでした（未取得）。実データ検索で確認してください。'));
    }
  })();
  root.replaceChildren(page);
}

function categorySearch(title: string, lead: string, items: Category[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.name.includes(q) || i.detail.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.detail),
        el('p', 'meta', `出典：${item.source}／確認日：2026-12-20／確認状態：公式情報で確認`), link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
  root.replaceChildren(page);
}


interface TradeData { source: string; sourceUrl: string; fetchedAt: string; unit: string; license: string; note: string; totals: Array<[string,string,number,number]>; items: string[]; commodity: Array<[string,string,number,number,number]>; commodityParts?: string[]; commodityCount?: number }
let tradeCache: TradeData | null = null;
async function loadTrade(): Promise<TradeData> {
  if (!tradeCache) {
    const res = await fetch('data/trade.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    tradeCache = await res.json() as TradeData;
    if (tradeCache.commodityParts?.length && !tradeCache.commodity.length) {
      const parts = await Promise.all(tradeCache.commodityParts.map(async (name) => {
        const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return await r.json() as TradeData['commodity'];
      }));
      tradeCache.commodity = parts.flat();
    }
  } else if (tradeCache.commodityParts?.length && !tradeCache.commodity.length) {
    const parts = await Promise.all(tradeCache.commodityParts.map(async (name) => {
      const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json() as TradeData['commodity'];
    }));
    tradeCache.commodity = parts.flat();
  }
  return tradeCache;
}

function downloadCsv(filename: string, header: string[], rows: Array<Array<string | number>>): void {
  const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
  const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ検索：輸出入額'), notice(), el('p', '', '財務省貿易統計の実データを検索できます。'));
  const status = el('p', 'meta', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  try {
    if (!tradeCache) {
      const res = await fetch('data/trade.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      tradeCache = await res.json() as TradeData;
      if (tradeCache.commodityParts?.length) {
        const parts = await Promise.all(tradeCache.commodityParts.map(async (name) => {
          const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return await r.json() as TradeData['commodity'];
        }));
        tradeCache.commodity = parts.flat();
      }
    }
  } catch { status.textContent = 'データを取得できませんでした（未取得）。公式ページで確認してください。'; return; }
  const d = tradeCache;
  const meta = el('p', 'meta', '');
  const mode = el('select', 'input'); mode.setAttribute('aria-label','データ種別');
  for (const [v,t] of [['commodity','品目別年別（概況品）'],['totals','地域別年別総額'],['country','国別年別総額'],['monthly','地域別月別総額（2026年10月まで）'],['monthlyCommodity','品目別月別・世界（数量付き）']] as const) { const o=el('option','',t); o.value=v; mode.append(o); }
  const region = el('select', 'input'); region.setAttribute('aria-label','地域');
  const regions = [...new Set([...d.totals.map(r=>r[0]), ...d.commodity.map(r=>r[0])])];
  for (const r of ['すべて',...regions]) { const o=el('option','',r); o.value=r; region.append(o); }
  const flow = el('select', 'input'); flow.setAttribute('aria-label','輸出入区分');
  for (const f of ['すべて','輸出','輸入']) { const o=el('option','',f); o.value=f; flow.append(o); }
  const year = el('select', 'input'); year.setAttribute('aria-label','年');
  const years = [...new Set([...d.totals.map(r=>r[2]), 2026])].sort((a,b)=>b-a);
  for (const y of ['すべて',...years.map(String)]) { const o=el('option','',y); o.value=y; year.append(o); }
  year.value = '2025';
  const search = el('input', 'input'); search.placeholder='国名・品目名・年月で検索（例：アメリカ、自動車、2026/10）'; search.setAttribute('aria-label','国名・品目名・年月で検索');
  const count = el('p', 'meta', '');
  const csvButton = el('button', 'button secondary', '絞り込み結果をCSVで保存');
  csvButton.type = 'button';
  let lastRows: Array<[string,string,string,string,number,string]> = [];
  csvButton.addEventListener('click', () => {
    if (!lastRows.length) return;
    downloadCsv('japan-trade-data.csv', ['地域・国','区分','品目・地域','年・年月',`金額（${d.unit}）`,'数量','出典','取得日'],
      lastRows.map((r) => [...r, d.source, d.fetchedAt]));
  });
  const tableWrap = el('div', 'card');
  interface Extra { note: string; count: number; rows: Array<[string,string,string,string,number,string]> }
  const extraCache = new Map<string, Extra>();
  async function loadExtra(kind: string): Promise<Extra> {
    const cached = extraCache.get(kind);
    if (cached) return cached;
    const res = await fetch(`data/trade-${kind}.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const m = await res.json() as { note: string; count: number; parts: string[]; countries?: string[][]; years?: number[]; regions?: string[]; months?: string[]; items?: Record<string,string[][]> };
    const parts = await Promise.all(m.parts.map(async (name) => {
      const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json() as Array<{ c?: number; r?: number; i?: number; f: string; v: Array<number|null>; q?: Array<number|null> }>;
    }));
    const rows: Extra['rows'] = [];
    for (const s of parts.flat()) {
      if (kind === 'country' && m.countries && m.years) {
        const c = m.countries[s.c ?? 0] ?? ['','','',''];
        s.v.forEach((v, k) => { if (v !== null) rows.push([c[1] ?? '', s.f, c[3] ?? '', String(m.years?.[k]), v, 'データなし']); });
      } else if (kind === 'monthly' && m.regions && m.months) {
        const label = m.regions[s.r ?? 0] ?? '';
        s.v.forEach((v, k) => { if (v !== null) rows.push([label, s.f, '総額', m.months?.[k] ?? '', v, 'データなし']); });
      } else if (kind === 'monthly-commodity' && m.items && m.months) {
        const item = (m.items[s.f] ?? [])[s.i ?? 0] ?? ['',''];
        s.v.forEach((v, k) => {
          if (v === null) return;
          const q = s.q?.[k];
          rows.push(['世界', s.f, item[0] ?? '', m.months?.[k] ?? '', v, q === null || q === undefined ? 'データなし' : `${q.toLocaleString()}${item[1] ? ` ${item[1]}` : ''}`]);
        });
      }
    }
    const extra = { note: m.note, count: m.count, rows };
    extraCache.set(kind, extra);
    return extra;
  }
  const draw = async () => {
    const q = search.value.trim();
    type Row = [string,string,string,string,number,string];
    let rows: Row[];
    if (mode.value === 'totals' || mode.value === 'commodity') {
      meta.textContent = `出典：${d.source}（${d.sourceUrl}）／取得日：${d.fetchedAt}／単位：${d.unit}／利用条件：${d.license}／${d.note}／収録：地域別総額${d.totals.length.toLocaleString()}件、品目別${d.commodity.length.toLocaleString()}件`;
      rows = mode.value==='totals'
        ? d.totals.map(r=>[r[0],r[1],'総額',String(r[2]),r[3],'データなし'] as Row)
        : d.commodity.map(r=>[r[0],r[1],d.items[r[2]] ?? '未確認',String(r[3]),r[4],'データなし'] as Row);
    } else {
      const kind = mode.value === 'country' ? 'country' : mode.value === 'monthly' ? 'monthly' : 'monthly-commodity';
      count.textContent = 'データを読み込んでいます…';
      try {
        const extra = await loadExtra(kind);
        meta.textContent = `出典：${d.source}（${d.sourceUrl}）／取得日：2026-12-20／単位：千円／利用条件：${d.license}／${extra.note}／収録：${extra.count.toLocaleString()}件`;
        rows = extra.rows;
      } catch { count.textContent = 'データを取得できませんでした（未取得）。公式ページで確認してください。'; return; }
    }
    rows = rows.filter(r => (region.value==='すべて'||r[0]===region.value||r[2]===region.value) && (flow.value==='すべて'||r[1]===flow.value) && (year.value==='すべて'||r[3].startsWith(year.value)) && (!q||r[2].includes(q)||r[0].includes(q)||r[3].includes(q)));
    rows.sort((a,b)=>b[4]-a[4]);
    lastRows = rows;
    count.textContent = `該当 ${rows.length.toLocaleString()} 件（金額の大きい順に最大200件表示）`;
    const table = el('table', 'data-table');
    const head = el('tr','');
    for (const h of ['地域・国','区分','品目・地域','年・年月',`金額（${d.unit}）`,'数量']) head.append(el('th','',h));
    table.append(head);
    for (const r of rows.slice(0,200)) {
      const tr = el('tr','');
      tr.append(el('td','',r[0]),el('td','',r[1]),el('td','',r[2]),el('td','',r[3]),el('td','',r[4].toLocaleString()),el('td','',r[5]));
      table.append(tr);
    }
    tableWrap.replaceChildren(rows.length ? table : el('p','','該当するデータがありません。'));
  };
  for (const c of [mode,region,flow,year]) c.addEventListener('change',() => { void draw(); });
  search.addEventListener('input',() => { void draw(); });
  const form = el('div','form'); form.append(mode,region,flow,year,search);
  page.append(meta, form, count, csvButton, tableWrap);
  status.remove();
  void draw();
}

interface CountryData { source: string; sourceUrl: string; fetchedAt: string; unit: string; license: string; note: string; countries: string[][]; years: number[]; count: number; parts: string[] }
let countryCache: { meta: CountryData; series: Array<{ c: number; f: string; v: Array<number | null> }> } | null = null;
const GEO_REGIONS = ['アジア', '大洋州', '北米', '中南米', '西欧', '中東欧・ロシア等', '中東', 'アフリカ', '特殊地域'];
function oku(v: number): string { return `${Math.round(v / 100000).toLocaleString()}億円`; }
async function renderAnalysis(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '国別・集中度分析'), notice(),
    el('p', '', '財務省貿易統計の国別・地域別実データから、上位国のシェア、集中度指標（HHI）、地域別シェア、国別推移を算出します。算出値は実績値からの計算であり、予測ではありません。集中度だけで供給リスクを断定しません。'));
  const status = el('p', 'meta', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  try {
    if (!tradeCache) {
      const res = await fetch('data/trade.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      tradeCache = await res.json() as TradeData;
    }
    if (!countryCache) {
      const res = await fetch('data/trade-country.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const meta = await res.json() as CountryData;
      const parts = await Promise.all(meta.parts.map(async (name) => {
        const r = await fetch(`data/${name}`); if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return await r.json() as Array<{ c: number; f: string; v: Array<number | null> }>;
      }));
      countryCache = { meta, series: parts.flat() };
    }
  } catch { status.textContent = 'データを取得できませんでした（未取得）。公式ページで確認してください。'; return; }
  const d = tradeCache; const { meta, series } = countryCache;
  status.textContent = `出典：${meta.source}（${meta.sourceUrl}）／取得日：${meta.fetchedAt}／単位：${meta.unit}／利用条件：${meta.license}／${meta.note}`;
  const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '分析年');
  for (const y of [...meta.years].sort((a, b) => b - a)) { const o = el('option', '', String(y)); o.value = String(y); yearSel.append(o); }
  yearSel.value = String(meta.years[meta.years.length - 1]);
  const flowSel = el('select', 'input'); flowSel.setAttribute('aria-label', '輸出入区分');
  for (const f of ['輸出', '輸入']) { const o = el('option', '', f); o.value = f; flowSel.append(o); }
  const latestIdx = meta.years.length - 1;
  const totalsByCountry = meta.countries.map((_, ci) => series.filter((x) => x.c === ci).reduce((sum, x) => sum + (x.v[latestIdx] ?? 0), 0));
  const countrySel = el('select', 'input'); countrySel.setAttribute('aria-label', '国・地域');
  meta.countries.map((c, ci) => ({ name: c[1] ?? '', ci, total: totalsByCountry[ci] ?? 0 }))
    .sort((a, b) => b.total - a.total)
    .forEach(({ name, ci }) => { const o = el('option', '', name); o.value = String(ci); countrySel.append(o); });
  const usIdx = meta.countries.findIndex((c) => c[1] === 'アメリカ合衆国');
  if (usIdx >= 0) countrySel.value = String(usIdx);
  const summary = el('div', 'card-grid');
  const topWrap = el('div', 'card');
  const regionWrap = el('div', 'card');
  const trendWrap = el('div', 'card');
  const draw = () => {
    const year = Number(yearSel.value); const yi = meta.years.indexOf(year); const flow = flowSel.value;
    const rows = series.filter((x) => x.f === flow)
      .map((x) => ({ name: meta.countries[x.c]?.[1] ?? '未確認', region: meta.countries[x.c]?.[3] ?? '', value: x.v[yi] ?? 0 }))
      .filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
    const total = rows.reduce((sum, r) => sum + r.value, 0);
    const share = (v: number) => total ? v / total * 100 : 0;
    const top10 = rows.slice(0, 10);
    const hhi = rows.reduce((sum, r) => sum + share(r.value) ** 2, 0);
    summary.replaceChildren();
    for (const [label, value] of [
      [`${year}年 ${flow}総額（国別合計）`, oku(total)],
      ['首位国のシェア', rows[0] ? `${rows[0].name} ${share(rows[0].value).toFixed(1)}%` : 'データなし'],
      ['上位10か国・地域のシェア', `${share(top10.reduce((s, r) => s + r.value, 0)).toFixed(1)}%`],
      ['集中度指標 HHI（算出）', hhi.toFixed(0)],
    ] as Array<[string, string]>) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      summary.append(card);
    }
    topWrap.replaceChildren(el('h2', '', `${year}年 ${flow} 上位10か国・地域`),
      el('p', 'meta', 'HHIは各国のシェア（%）の二乗和で、大きいほど特定国への集中度が高いことを示す算出指標です。品目構成や代替可能性を含まないため、供給リスクの判断材料の一つに過ぎません。'));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    for (const h of ['順位', '国・地域', '地域区分', '金額', 'シェア', '累積シェア']) head.append(el('th', '', h));
    table.append(head);
    let cumulative = 0;
    top10.forEach((r, i) => {
      cumulative += share(r.value);
      const tr = el('tr', '');
      tr.append(el('td', '', String(i + 1)), el('td', '', r.name), el('td', '', r.region || '未確認'), el('td', '', oku(r.value)), el('td', '', `${share(r.value).toFixed(1)}%`), el('td', '', `${cumulative.toFixed(1)}%`));
      table.append(tr);
    });
    topWrap.append(table);
    regionWrap.replaceChildren(el('h2', '', `${year}年 ${flow} 地域別シェア`),
      el('p', 'meta', '地理圏の地域区分のみを表示します。EU・ASEANは地域区分と重なるため、この表示には含めていません。'));
    const regionRows = GEO_REGIONS.map((name) => ({ name, value: d.totals.find((t) => t[0] === name && t[1] === flow && t[2] === year)?.[3] ?? 0 }))
      .sort((a, b) => b.value - a.value);
    const regionTotal = regionRows.reduce((s, r) => s + r.value, 0);
    for (const r of regionRows) {
      const pct = regionTotal ? r.value / regionTotal * 100 : 0;
      const row = el('div', 'bar-row');
      const track = el('div', 'bar-track');
      const fill = el('div', 'bar-fill');
      fill.style.width = `${pct.toFixed(1)}%`;
      track.append(fill);
      row.append(el('span', 'bar-label', r.name), track, el('span', 'bar-value', `${pct.toFixed(1)}%（${oku(r.value)}）`));
      regionWrap.append(row);
    }
    const ci = Number(countrySel.value);
    const exp = series.find((x) => x.c === ci && x.f === '輸出');
    const imp = series.find((x) => x.c === ci && x.f === '輸入');
    trendWrap.replaceChildren(el('h2', '', `${meta.countries[ci]?.[1] ?? '未確認'} の推移（直近10年）`),
      el('p', 'meta', `地域区分：${meta.countries[ci]?.[3] ?? '未確認'}／貿易収支は輸出額から輸入額を差し引いた算出値です。`));
    const tTable = el('table', 'data-table');
    const tHead = el('tr', '');
    for (const h of ['年', '輸出額', '輸入額', '貿易収支（算出）', '輸出 前年比']) tHead.append(el('th', '', h));
    tTable.append(tHead);
    for (let k = Math.max(0, meta.years.length - 10); k < meta.years.length; k++) {
      const e = exp?.v[k]; const im = imp?.v[k]; const prev = k > 0 ? exp?.v[k - 1] : null;
      const tr = el('tr', '');
      tr.append(el('td', '', String(meta.years[k])),
        el('td', '', e === null || e === undefined ? 'データなし' : oku(e)),
        el('td', '', im === null || im === undefined ? 'データなし' : oku(im)),
        el('td', '', e === null || e === undefined || im === null || im === undefined ? 'データなし' : oku(e - im)),
        el('td', '', e === null || e === undefined || !prev ? 'データなし' : `${((e / prev - 1) * 100).toFixed(1)}%`));
      tTable.append(tr);
    }
    trendWrap.append(tTable);
  };
  for (const c of [yearSel, flowSel, countrySel]) c.addEventListener('change', draw);
  const form = el('div', 'form'); form.append(yearSel, flowSel, countrySel);
  page.append(form, summary, topWrap, regionWrap, trendWrap);
  draw();
}



async function renderItems(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '品目別貿易分析'), notice(),
    el('p', '', '概況品83品目の年別輸出入額（2000〜2025年、確定値）から、品目ごとの金額・総額に占める割合・前年比・地域別内訳・直近10年の推移を算出します。算出値は実績値からの計算であり、予測ではありません。'));
  const status = el('p', 'meta', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let d: TradeData;
  try { d = await loadTrade(); } catch { status.textContent = 'データを取得できませんでした（未取得）。公式ページで確認してください。'; return; }
  status.textContent = `出典：${d.source}（${d.sourceUrl}）／取得日：${d.fetchedAt}／単位：${d.unit}／利用条件：${d.license}／${d.note}`;
  const itemSel = el('select', 'input'); itemSel.setAttribute('aria-label', '品目');
  d.items.forEach((name, i) => { if (i === 0) return; const o = el('option', '', name); o.value = String(i); itemSel.append(o); });
  const autoIdx = d.items.findIndex((n) => n === '自動車');
  if (autoIdx > 0) itemSel.value = String(autoIdx);
  const flowSel = el('select', 'input'); flowSel.setAttribute('aria-label', '輸出入区分');
  for (const f of ['輸出', '輸入']) { const o = el('option', '', f); o.value = f; flowSel.append(o); }
  const years = [...new Set(d.commodity.map((r) => r[3]))].sort((a, b) => b - a);
  const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '年');
  for (const y of years) { const o = el('option', '', String(y)); o.value = String(y); yearSel.append(o); }
  const summary = el('div', 'card-grid');
  const regionWrap = el('div', 'card');
  const trendWrap = el('div', 'card');
  const valueOf = (region: string, flow: string, item: number, year: number) =>
    d.commodity.find((r) => r[0] === region && r[1] === flow && r[2] === item && r[3] === year)?.[4];
  const draw = () => {
    const item = Number(itemSel.value); const flow = flowSel.value; const year = Number(yearSel.value);
    const world = valueOf('世界', flow, item, year);
    const total = valueOf('世界', flow, 0, year);
    const prev = valueOf('世界', flow, item, year - 1);
    summary.replaceChildren();
    for (const [label, value] of [
      [`${year}年 ${d.items[item]} ${flow}額（世界）`, world === undefined ? 'データなし' : oku(world)],
      ['総額に占める割合（算出）', world === undefined || !total ? 'データなし' : `${(world / total * 100).toFixed(1)}%`],
      ['前年比（算出）', world === undefined || !prev ? 'データなし' : `${((world / prev - 1) * 100).toFixed(1)}%`],
    ] as Array<[string, string]>) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      summary.append(card);
    }
    regionWrap.replaceChildren(el('h2', '', `${year}年 ${d.items[item]} ${flow} 地域別内訳`),
      el('p', 'meta', '原資料の地域区分（アジア・EU・ASEAN・中国・米国・韓国等）は互いに重なる集計を含むため、合計は世界総額と一致しません。割合は世界総額に対する参考値です。'));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    for (const h of ['地域・国', '金額', '世界総額に対する割合（参考・算出）']) head.append(el('th', '', h));
    table.append(head);
    const regionRows = [...new Set(d.commodity.map((r) => r[0]))].filter((r) => r !== '世界')
      .map((region) => ({ region, value: valueOf(region, flow, item, year) }))
      .sort((a, b) => (b.value ?? -1) - (a.value ?? -1));
    for (const r of regionRows) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.region),
        el('td', '', r.value === undefined ? 'データなし' : oku(r.value)),
        el('td', '', r.value === undefined || !world ? 'データなし' : `${(r.value / world * 100).toFixed(1)}%`));
      table.append(tr);
    }
    regionWrap.append(table);
    trendWrap.replaceChildren(el('h2', '', `${d.items[item]} の推移（直近10年・世界）`));
    const tTable = el('table', 'data-table');
    const tHead = el('tr', '');
    for (const h of ['年', '輸出額', '輸入額', '貿易収支（算出）']) tHead.append(el('th', '', h));
    tTable.append(tHead);
    const maxYear = years[0] ?? year;
    for (let y = maxYear - 9; y <= maxYear; y++) {
      const e = valueOf('世界', '輸出', item, y); const im = valueOf('世界', '輸入', item, y);
      const tr = el('tr', '');
      tr.append(el('td', '', String(y)),
        el('td', '', e === undefined ? 'データなし' : oku(e)),
        el('td', '', im === undefined ? 'データなし' : oku(im)),
        el('td', '', e === undefined || im === undefined ? 'データなし' : oku(e - im)));
      tTable.append(tr);
    }
    trendWrap.append(tTable);
  };
  for (const c of [itemSel, flowSel, yearSel]) c.addEventListener('change', draw);
  const form = el('div', 'form'); form.append(itemSel, flowSel, yearSel);
  page.append(form, summary, regionWrap, trendWrap, el('h2', '', '主要品目の概況（公式情報で確認）'));
  const grid = el('div', 'card-grid');
  for (const item of ITEMS) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', item.name), el('p', '', item.detail),
      el('p', 'meta', `出典：${item.source}／確認日：2026-12-20／確認状態：公式情報で確認`), link);
    grid.append(card);
  }
  page.append(grid);
  draw();
}


function renderHs(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'HSコード確認ガイド'), notice(),
    el('p', '', '入力した番号の桁構成を分解して表示します。この画面は品目分類や関税率を判定・断定するものではありません。分類は商品の材質・成分・用途・加工状態などにより決まるため、公式の品目表と注を確認してください。'),
    el('p', '', 'HSは上2桁が類、上4桁が項、上6桁が号で、6桁までが国際共通です。日本では統計細分3桁を加えた9桁の統計品目番号が輸出入申告に使われます。輸出先国では、その国の国内細分が別に付く場合があります。'));
  const input = el('input', 'input');
  input.placeholder = '番号を入力（例：090121、0901.21-000）';
  input.setAttribute('aria-label', 'HSコードまたは統計品目番号');
  input.inputMode = 'numeric';
  const result = el('div', 'card');
  result.append(el('p', 'meta', '2桁・4桁・6桁・9桁のいずれかを入力すると分解を表示します。'));
  const draw = () => {
    const digits = input.value.replace(/[^0-9]/g, '');
    result.replaceChildren();
    if (!digits) { result.append(el('p', 'meta', '2桁・4桁・6桁・9桁のいずれかを入力すると分解を表示します。')); return; }
    if (![2, 4, 6, 9].includes(digits.length)) {
      result.append(el('p', '', `入力は${digits.length}桁です。類（2桁）・項（4桁）・号（6桁）・日本の統計品目番号（9桁）のいずれかで確認してください。桁数が合わない番号では分類を確定できません（未確認）。`));
      return;
    }
    const rows: Array<[string, string]> = [['類（上2桁）', digits.slice(0, 2)]];
    if (digits.length >= 4) rows.push(['項（上4桁）', `${digits.slice(0, 2)}.${digits.slice(2, 4)}`]);
    if (digits.length >= 6) rows.push(['号（上6桁・国際共通）', `${digits.slice(0, 4)}.${digits.slice(4, 6)}`]);
    if (digits.length === 9) rows.push(['日本の統計品目番号（9桁）', `${digits.slice(0, 4)}.${digits.slice(4, 6)}-${digits.slice(6, 9)}`]);
    const table = el('table', 'data-table');
    const head = el('tr', ''); head.append(el('th', '', '区分'), el('th', '', '番号'));
    table.append(head);
    for (const [label, value] of rows) {
      const tr = el('tr', ''); tr.append(el('td', '', label), el('td', '', value)); table.append(tr);
    }
    result.append(el('h2', '', '桁の分解（分類の判定ではありません）'), table,
      el('p', 'meta', digits.length < 9
        ? '9桁まで確定していないため、日本の申告に使う統計品目番号としては未確定です。公式品目表で下位の細分と注を確認してください。'
        : '9桁の形をしていますが、その番号が対象商品に当てはまるかは未確認です。公式品目表の品名・注と照合し、迷う場合は事前教示を利用してください。'));
  };
  input.addEventListener('input', draw);
  const links = el('div', 'card-grid');
  for (const [title, text, href] of [
    ['税関 事前教示回答（品目分類関係）検索', '過去の事前教示回答を品名・統計品目番号などで検索できます。回答は発行時点の取扱いで、現在の税率と異なる場合があります。', 'https://www.customs.go.jp/searchsv/jitsv002.jsp'],
    ['財務省貿易統計', '輸出統計品目表・輸入統計品目表（実行関税率表）への導線と貿易統計を確認できます。適用日を確認してください。', 'https://www.customs.go.jp/toukei/info/'],
    ['JETRO', '輸出先国の関税率（World Tariff、要ユーザー登録）や国・地域別情報を確認できます。最終確認は輸入国税関の公式情報で行ってください。', 'https://www.jetro.go.jp/'],
  ] as Array<[string, string, string]>) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', title), el('p', '', text),
      el('p', 'meta', '出典：税関・財務省・JETRO公式ページ／確認日：2026-12-22／確認状態：公式情報で確認'), link);
    links.append(card);
  }
  const checklist = el('div', 'card');
  checklist.append(el('h2', '', '確認の順序'),
    el('p', '', '1. 商品の材質・成分・用途・加工状態・包装を書き出す　2. 輸出か輸入かで参照する品目表を選ぶ　3. 候補の項・号だけでなく部注・類注を読む　4. 輸出先国の国内細分と税率は輸入国側で確認する　5. 迷う場合は通関業者または税関の事前教示で確認する'));
  page.append(input, result, checklist, links);
  root.replaceChildren(page);
}

async function renderMap(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '貿易マップ（地域タイル）'), notice(),
    el('p', '', '地理圏ごとの輸出入額とシェアをタイルで表示します。位置と大きさは模式図で、実際の地理・面積を表す地図ではありません。EU・ASEANは地理圏と重なる集計のため含めていません。'));
  const status = el('p', 'meta', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let d: TradeData;
  try { d = await loadTrade(); } catch { status.textContent = 'データを取得できませんでした（未取得）。公式ページで確認してください。'; return; }
  status.textContent = `出典：${d.source}（${d.sourceUrl}）／取得日：${d.fetchedAt}／単位：${d.unit}／利用条件：${d.license}`;
  const years = [...new Set(d.totals.map((r) => r[2]))].sort((a, b) => b - a);
  const yearSel = el('select', 'input'); yearSel.setAttribute('aria-label', '表示年');
  for (const y of years) { const o = el('option', '', String(y)); o.value = String(y); yearSel.append(o); }
  const flowSel = el('select', 'input'); flowSel.setAttribute('aria-label', '輸出入区分');
  for (const f of ['輸出', '輸入']) { const o = el('option', '', f); o.value = f; flowSel.append(o); }
  const tiles = el('div', 'card-grid');
  const order = ['北米', '中南米', '西欧', '中東欧・ロシア等', '中東', 'アジア', '大洋州', 'アフリカ', '特殊地域'];
  const draw = () => {
    const year = Number(yearSel.value); const flow = flowSel.value;
    const valueOf = (region: string, f: string) => d.totals.find((t) => t[0] === region && t[1] === f && t[2] === year)?.[3];
    const rows = order.map((region) => ({ region, value: valueOf(region, flow), exp: valueOf(region, '輸出'), imp: valueOf(region, '輸入') }));
    const total = rows.reduce((sum, r) => sum + (r.value ?? 0), 0);
    tiles.replaceChildren();
    for (const r of rows) {
      const share = r.value === undefined || !total ? null : r.value / total * 100;
      const card = el('article', 'card stat-card');
      if (share !== null) card.style.borderTop = `${Math.max(2, Math.round(share / 2))}px solid var(--primary)`;
      card.append(el('h3', '', r.region),
        el('p', 'stat-value', share === null ? 'データなし' : `${share.toFixed(1)}%`),
        el('p', 'stat-label', `${year}年 ${flow}シェア（算出）`),
        el('p', '', `${flow}額：${r.value === undefined ? 'データなし' : oku(r.value)}`),
        el('p', 'meta', `貿易収支（算出）：${r.exp === undefined || r.imp === undefined ? 'データなし' : oku(r.exp - r.imp)}`));
      tiles.append(card);
    }
  };
  for (const c of [yearSel, flowSel]) c.addEventListener('change', draw);
  const form = el('div', 'form'); form.append(yearSel, flowSel);
  page.append(form, tiles, el('p', 'meta', 'シェアは地理圏9区分の合計に対する算出値です。地域区分の定義は原資料に従います。'));
  draw();
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別貿易情報'), notice(),
    el('p', '', '都道府県別の貿易額など、公開統計で把握できない数値は推定で補いません。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = 'https://www.customs.go.jp/tetsuzuki/c-answer/imtsukan/1115_jr.htm';
      link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', pref),
        el('p', '', `管轄税関：${CUSTOMS_BY_PREF[pref] ?? '税関公式ページで確認'}。都道府県別の輸出入額は本サイト未収録で、各税関の貿易統計・財務省貿易統計で確認できます。全国の2025年輸出110.40兆円・輸入113.57兆円は実データ検索で確認できます。`),
        el('p', 'meta', '出典：税関 カスタムスアンサー1115「税関の管轄区域について」・財務省貿易統計／確認日：2026-12-20／確認状態：公式情報で確認'), link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。'));
  const key = 'japan-trade-intelligence:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '国・品目の名称';
  const kind = el('select', 'input');
  for (const k of ['国・地域', '品目', '海外市場', '関税・制度', '支援制度', 'その他']) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AI貿易相談'), notice(),
    el('p', '', 'AIは輸出入の成功や利益を保証しません。法律・通関・税務の専門判断をAIだけで確定しません。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：食品輸出が増えている国は？）';
  input.setAttribute('aria-label', '貿易の相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：対象国・品目、HSコードと適用年度、統計の出典と対象期間、関税・規制の公式情報、実績・推計・予測の区分。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、調査の補助に使えます。関税率や輸入可否を断定させないでください。'),
      el('p', '', `次の貿易に関する相談について、確認項目と調査の整理だけを行ってください。出典のない情報を生成せず、関税率や輸入可否を断定しないでください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '財務省貿易統計、JETRO、経済産業省、国際機関の公開情報を優先して調査します。利用規約を確認し、無断スクレイピングはしません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '企業の非公開取引情報や機密契約情報を収集・公開しません。'),
    el('p', '', '制裁対象者・企業との取引をAIが許可・保証しません。貿易制度の法的判断をAIだけで確定しません。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/analysis')) void renderAnalysis();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/statistics')) categorySearch('日本の輸出入統計分析', '輸出入額の時系列比較や貿易収支の推移を、公式統計に基づいて分析します。', STATISTICS, '統計で検索（例：輸出）');
  else if (hash.startsWith('#/hs')) renderHs();
  else if (hash.startsWith('#/map')) void renderMap();
  else if (hash.startsWith('#/items')) void renderItems();
  else if (hash.startsWith('#/markets')) categorySearch('海外市場分析', '国別市場規模や輸入需要を、公開統計に基づいて比較します。', MARKETS, '市場で検索（例：GDP）');
  else if (hash.startsWith('#/rules')) categorySearch('関税・貿易制度検索', '制度情報は更新日・適用地域・対象品目を明示します。', RULES, '制度で検索（例：関税）');
  else if (hash.startsWith('#/support')) categorySearch('海外展開支援情報', '海外進出・輸出入を検討する企業向けの公的支援情報をまとめます。', SUPPORT, '支援で検索（例：展示会）');
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
