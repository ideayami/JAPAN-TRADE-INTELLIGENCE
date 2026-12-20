import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const STATISTICS = ['輸出額','輸入額','貿易収支','輸出数量','輸入数量','品目別輸出入','国別輸出入','貿易依存度'];
const ITEMS = ['農林水産物','食品','化学製品','医薬品','鉄鋼','金属','機械','電子部品','半導体関連','自動車','精密機器','繊維','エネルギー資源'];
const MARKETS = ['国別市場規模','人口','所得水準','GDP','経済成長率','輸入需要','品目別市場規模','市場成長率','消費動向'];
const RULES = ['国別関税制度','品目別関税率','輸入規制','輸出規制','原産地規則','検疫制度','通関制度','経済連携協定（EPA）','自由貿易協定（FTA）'];
const SUPPORT = ['海外展開支援制度','輸出支援制度','海外展示会','海外商談会','海外市場調査資料','国別ビジネス情報','海外進出相談窓口'];

const SOURCES = [
  { name: '財務省 貿易統計', url: 'https://www.customs.go.jp/toukei/info/', note: '日本の輸出入統計' },
  { name: 'JETRO', url: 'https://www.jetro.go.jp/', note: '国別市場・海外展開情報' },
  { name: '経済産業省', url: 'https://www.meti.go.jp/', note: '貿易・輸出管理情報' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '国内産業・経済統計' },
];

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
        <a href="#/statistics">輸出入統計</a>
        <a href="#/items">品目別分析</a>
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
    ['輸出入統計分析', '輸出入額・貿易収支・依存度', '#/statistics'],
    ['品目別貿易分析', 'HSコードと品目別動向', '#/items'],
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
  root.replaceChildren(page);
}

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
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
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', item), el('p', '', '統計・制度情報：未取得（公式情報で確認）'),
        el('p', 'meta', '出典・適用年度・更新日：未確認。古い制度情報を最新情報として表示しません。'));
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
  const meta = el('p', 'meta', `出典：${d.source}（${d.sourceUrl}）／取得日：${d.fetchedAt}／単位：${d.unit}／利用条件：${d.license}／${d.note}／収録：地域別総額${d.totals.length.toLocaleString()}件、品目別${d.commodity.length.toLocaleString()}件`);
  const mode = el('select', 'input'); mode.setAttribute('aria-label','データ種別');
  for (const [v,t] of [['commodity','品目別（概況品）'],['totals','地域別総額']] as const) { const o=el('option','',t); o.value=v; mode.append(o); }
  const region = el('select', 'input'); region.setAttribute('aria-label','地域');
  const regions = [...new Set([...d.totals.map(r=>r[0]), ...d.commodity.map(r=>r[0])])];
  for (const r of ['すべて',...regions]) { const o=el('option','',r); o.value=r; region.append(o); }
  const flow = el('select', 'input'); flow.setAttribute('aria-label','輸出入区分');
  for (const f of ['すべて','輸出','輸入']) { const o=el('option','',f); o.value=f; flow.append(o); }
  const year = el('select', 'input'); year.setAttribute('aria-label','年');
  const years = [...new Set(d.totals.map(r=>r[2]))].sort((a,b)=>b-a);
  for (const y of ['すべて',...years.map(String)]) { const o=el('option','',y); o.value=y; year.append(o); }
  year.value = '2025';
  const search = el('input', 'input'); search.placeholder='品目名で検索（例：自動車、半導体）'; search.setAttribute('aria-label','品目名で検索');
  const count = el('p', 'meta', '');
  const tableWrap = el('div', 'card');
  const draw = () => {
    const q = search.value.trim();
    type Row = [string,string,string,number,number];
    let rows: Row[] = mode.value==='totals'
      ? d.totals.map(r=>[r[0],r[1],'総額',r[2],r[3]] as Row)
      : d.commodity.map(r=>[r[0],r[1],d.items[r[2]] ?? '未確認',r[3],r[4]] as Row);
    rows = rows.filter(r => (region.value==='すべて'||r[0]===region.value) && (flow.value==='すべて'||r[1]===flow.value) && (year.value==='すべて'||r[3]===Number(year.value)) && (!q||r[2].includes(q)||r[0].includes(q)));
    rows.sort((a,b)=>b[4]-a[4]);
    count.textContent = `該当 ${rows.length.toLocaleString()} 件（金額の大きい順に最大200件表示）`;
    const table = el('table', 'data-table');
    const head = el('tr','');
    for (const h of ['地域','区分','品目','年',`金額（${d.unit}）`]) head.append(el('th','',h));
    table.append(head);
    for (const r of rows.slice(0,200)) {
      const tr = el('tr','');
      tr.append(el('td','',r[0]),el('td','',r[1]),el('td','',r[2]),el('td','',String(r[3])),el('td','',r[4].toLocaleString()));
      table.append(tr);
    }
    tableWrap.replaceChildren(rows.length ? table : el('p','','該当するデータがありません。'));
  };
  for (const c of [mode,region,flow,year]) c.addEventListener('change',draw);
  search.addEventListener('input',draw);
  const form = el('div','form'); form.append(mode,region,flow,year,search);
  page.append(meta, form, count, tableWrap);
  status.remove();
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
      card.append(el('h3', '', pref), el('p', '', '輸出入産業・貿易関連情報：未取得（公式統計で確認）'));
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
  if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/statistics')) categorySearch('日本の輸出入統計分析', '輸出入額の時系列比較や貿易収支の推移を、公式統計に基づいて分析します。', STATISTICS, '統計で検索（例：輸出）');
  else if (hash.startsWith('#/items')) categorySearch('品目別貿易分析', 'HSコードは改訂されるため、適用する年度・版を管理します。', ITEMS, '品目で検索（例：自動車）');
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
