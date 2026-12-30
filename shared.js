// === ETS Convergence Dashboard — shared.js ===
// Editorial/Magazine Design v2.0 — powered by frontend-design skill
// Common theme, navigation, i18n, and Plotly utilities

const THEME = {
  bg: '#0c1117', card: '#151d28', border: '#232e3c',
  text: '#dce4ec', muted: '#8a9bb0', dimmed: '#5a6b7f',
  accent: '#5BA4D9', gold: '#E8C468', hover: '#1c2736',
  countries: { EU: '#4A90D9', Korea: '#56B870', China: '#E8943A', Japan: '#D64545' }
};

const COUNTRY_FLAGS = { EU: '\u{1F1EA}\u{1F1FA}', Korea: '\u{1F1F0}\u{1F1F7}', China: '\u{1F1E8}\u{1F1F3}', Japan: '\u{1F1EF}\u{1F1F5}' };

const NAV_PAGES = [
  { id: 'index', href: 'index.html', en: 'Overview', ja: '\u6982\u8981', ko: '\uAC1C\uC694', zh: '\u6982\u89C8' },
  { id: 'compare', href: 'compare.html', en: 'Compare', ja: '\u6BD4\u8F03', ko: '\uBE44\uAD50', zh: '\u6BD4\u8F83' },
  { id: 'allocation', href: 'allocation.html', en: 'Allocation', ja: '\u5272\u5F53', ko: '\uD560\uB2F9', zh: '\u5206\u914D' },
  { id: 'banking', href: 'banking.html', en: 'Banking', ja: '\u7E70\u8D8A', ko: '\uC774\uC6D4', zh: '\u7ED3\u8F6C' },
  { id: 'cbam', href: 'cbam.html', en: 'CBAM', ja: 'CBAM', ko: 'CBAM', zh: 'CBAM' },
  { id: 'convergence', href: 'convergence.html', en: 'Convergence', ja: '\u7D71\u5408\u5206\u6790', ko: '\uC218\uB834\u00B7\uBD84\uAE30', zh: '\u8D8B\u540C\u00B7\u5206\u6B67' },
  { id: 'rosetta', href: 'rosetta.html', en: 'Rosetta', ja: '\u30ED\u30BC\u30C3\u30BF', ko: '\uB85C\uC81C\uD0C0', zh: '\u7F57\u585E\u5854' },
  { id: 'map', href: 'map.html', en: 'Map', ja: '\u5730\u56F3', ko: '\uC9C0\uB3C4', zh: '\u5730\u56FE' }
];

const LAST_UPDATED = '2026-12-30';

const LANG = {
  en: {
    dashTitle: 'ETS Convergence Dashboard',
    dashSub: '4-Country ETS Convergence & Divergence toward 2030',
    footer: 'JIN-Z-pop and his merry AI brothers | Plotly.js',
    lastUpdated: 'System information as of',
    pricesAsOf: 'Price data as of',
    radarNoPrice: 'Price level: annual price data not available',
    disclaimer: 'This tool is provided for research and educational purposes only. The authors make no warranties regarding accuracy, completeness, or fitness for any particular purpose, and accept no liability for any loss or damage arising from its use. Use of this tool is entirely at your own risk.',
    srcMethod: 'Annual prices for China, Korea and EU 2025–2026 are simple averages of daily closing prices (Korea: all KAU vintages combined); 2021 for China covers 16 July to December only. The Banking Rules page uses separately compiled annual figures.',
    srcPrices: 'Prices — China (CEA): Shanghai Environment and Energy Exchange (until December 2025) and carbonmarket.cn (from 25 December 2025). Korea (KAU): Korea Exchange (KRX) emissions market; 2015–2023 from historical data imported in bulk. EU (EUA): 2005–2024 are approximate annual figures recorded with the source note "ICE ECX EUA" and not yet re-verified against the original data; 2025–2026 are calculated from daily prices of an exchange-traded commodity backed by physical EUAs (listed on the London Stock Exchange; Yahoo Finance symbol CO2.L), not from EUA futures.',
    srcFx: 'USD conversions use fixed assumed rates (1 USD = 1,400 KRW = 7.2 CNY; 1 EUR = 1.1 USD), not market exchange rates.',
    srcSystems: 'System information is compiled by the authors mainly from these public documents: the European Commission\'s carbon market report (COM(2026) 596) and EU legislation on the ETS and CBAM; the report on the national carbon market (September 2026) and the 2025-26 allocation plan of China\'s Ministry of Ecology and Environment; Korea\'s 4th national allocation plan (November 2025); documents on GX-ETS from Japan\'s Ministry of Economy, Trade and Industry (January 2026); and the ICAP fact sheets on Korea and Japan (April and May 2026). Please check the original sources before use.',
    srcOwn: 'The price axis of the radar chart, the phase (Gantt) chart, allocation-method shares, the coverage values and the 2030 outlook on the Convergence & Divergence Map are the authors\' own assessments and assumptions, not official figures.',
    price: 'Price', coverage: 'Coverage', entities: 'Entities', since: 'Since',
    eu: 'EU', korea: 'Korea', china: 'China', japan: 'Japan',
    usdPerTon: 'USD/t', approx: 'approx.',
    convergence: 'Convergence', divergence: 'Divergence',
    source: 'Source', noData: 'No market data yet',
    pageCompareTitle: 'System Comparison',
    pageCompareSub: 'Radar chart \u2014 4 key dimensions across 4 ETS systems',
    pageAllocTitle: 'Allocation Evolution',
    pageAllocSub: 'From Grandfathering to Benchmark to Auctioning',
    pageCbamTitle: 'CBAM Impact Timeline',
    pageCbamSub: 'EU Carbon Border Adjustment Mechanism \u2014 Timeline & Asian ETS Impact',
    pageConvTitle: 'Convergence & Divergence Map',
    pageConvSub: 'Where 4 ETS systems stand today and where they\'re heading by 2030',
    pageRosettaTitle: 'Rosetta Stone',
    pageRosettaSub: '4-Language ETS Terminology \u2014 EN / JA / KO / ZH',
    chartPrice: 'Carbon Price Trends (USD/t)',
    chartRadar: '4-Dimension ETS Comparison',
    chartGantt: 'Allocation Phase Timeline (2005 \u2192 2040)',
    chartMethod: 'Allocation Method Mix (%)',
    chartScatter: 'ETS Position Map: System Age vs Carbon Price',
    aboutTitle: 'About This Dashboard',
    detailCompare: 'Detailed Comparison',
    allocPath: 'Allocation Method Migration Path',
    twoWorlds: '\u201CTwo Worlds\u201D \u2014 EU vs Asia ETS Paradigm',
    keyInsights: 'Key Insights',
    convAxes: '\u2192 5 Convergence Axes',
    divAxes: '\u2190 5 Divergence Axes',
    searchPlaceholder: 'Search across all 4 languages...',
    showingTerms: 'Showing',
    ofTerms: 'of',
    terms: 'terms',
    allCats: 'All',
    category: 'Category',
    metric: 'Metric',
    year: 'Year',
    bubbleNote: 'Bubble size = Covered emissions (relative)',
    solidFaded: 'Solid = Current (2026) | Faded = Predicted (2030)',
    jpNoPrice: 'Japan GX-ETS: no market price yet',
    cbamNote: 'CBAM is the bridge forcing convergence \u2014 Asia must either raise carbon prices or pay the EU difference',
    euWorld: 'EU World',
    asiaWorld: 'Asia World',
    phaseView: 'Phase:',
    phase1: 'Phase 1', phase2: 'Phase 2', phase3: 'Phase 3', phase4: 'Phase 4',
    phaseAll: 'All', phase2From2026: 'Phase 2 (2026-04~)', yearAvg: '({y} avg)', pwr: 'Pwr',
    cbamFull: 'CBAM Full', cbamStart: '▼ CBAM Start', powerBM: 'Power BM',
    fourSectorBM: '4-Sector BM', gxLeague: 'GX League', gxEtsP2: 'GX-ETS P2', gxEtsP3: 'GX-ETS P3',
    auction: 'Auction', benchmarkBM: 'Benchmark (BM)', grandfatheringGF: 'Grandfathering (GF)',
    systemAge: 'System Age (years)', carbonPriceUsd: 'Carbon Price (USD/tCO₂)', strictness: 'Strictness',
    pageBankingTitle: 'Banking Rules',
    pageBankingSub: 'How allowance carryover rules shape market behavior across 4 ETS systems',
    chartPhaseEvo: 'K-ETS Phase Evolution: Restriction vs Market Activity',
    chartTrading: 'K-ETS Trading Volume & Price (2015\u20132022)',
    chartCountryCompare: '4-Country Banking Rule Comparison',
    simTitle: 'Carryover Limit Simulator',
    simSub: 'Adjust net sales volume to see how much you can bank',
    simNetSales: 'Net Sales (tCO2)',
    simCarryover: 'Carryover Limit (tCO2)',
    simYear1: '2026 allowances',
    simYear2: '2027 allowances',
    simMinGuarantee: 'Min guarantee applied',
    simNoteNs5: 'NS × {n} = ', simNoteCn: '2025+ allowances; the plan sets no volume limit (use is subject to the relevant rules)',
    bankingInsights: 'Key Insights',
    volume: 'Volume (Mt)',
    priceKRW: 'Price (\u20A9/t)',
    freeAlloc: 'Free Allocation %',
    auctionPct: 'Auction %',
    restriction: 'Restriction',
    banking: 'Banking',
    borrowing: 'Borrowing',
    offset: 'Offset',
    stabilization: 'Stabilization',
    pageMapTitle: 'China ETS Facility Map',
    pageMapSub: 'Covered entities and EU CBAM exposure by location',
    mapTabEntities: 'Covered entities: {n} mapped ({m} listed)',
    mapTabCbam: 'CBAM exposure: {n} mapped ({m} listed)',
    mapCbamInfo: 'EU CBAM sectors: {n} mapped entities in {p} regions',
    mapTop5: 'Top 5 regions (listed CBAM entities)', mapLegend: 'Legend', mapHeat: 'Heatmap density', mapLow: 'Low', mapHigh: 'High',
    mapSector: 'Sector', mapProvince: 'Region', mapCity: 'City', mapListYear: 'List year',
    mapCbamPct: 'CBAM share (not summable)', mapColListed: 'Listed', mapColMapped: 'Mapped', mapColNoCoord: 'No coordinates',
    mapTotal: 'Total',
    mapApproxNote: 'Locations are approximate: geocoded from company names and addresses, some at city level and in mixed coordinate systems; errors of several hundred metres to a few kilometres are possible. The list combines the 2021 roster (power) with 2024-2026 rosters (cement, steel, aluminium), so its total differs from the 3,680 entities for 2026 on the Compare page.',
  },
  ja: {
    dashTitle: 'ETS\u7D71\u5408\u5206\u6790\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9',
    dashSub: '4\u30AB\u56FDETS\u5236\u5EA6\u306E2030\u5E74\u306B\u5411\u3051\u305F\u7D71\u5408\u5206\u6790',
    footer: 'JIN-Z-pop and his merry AI brothers | Plotly.js',
    lastUpdated: '制度情報の基準日',
    pricesAsOf: '価格データの基準日',
    radarNoPrice: '価格水準: 年次価格データ未取得',
    disclaimer: '本ツールは研究・教育目的で公開しています。内容の正確性・完全性・特定目的への適合性について一切保証せず、本ツールの利用により生じたいかなる損害についても責任を負いません。ご利用は利用者ご自身の責任において行ってください。',
    srcMethod: '中国・韓国と EU の2025〜2026年の年次の価格は、日次終値の単純平均（韓国は KAU の全ビンテージを合わせた値）。中国の2021年は7月16日〜12月のみ。バンキングルールのページは、別にまとめた年次の値を使っている。',
    srcPrices: '価格 — 中国（CEA）: 上海環境能源交易所（2025年12月まで）、carbonmarket.cn（2025年12月25日から）。韓国（KAU）: 韓国取引所（KRX）排出権市場。2015〜2023年は一括で取り込んだ過去データによる。EU（EUA）: 2005〜2024年は「ICE ECX EUA」と出典注記のある年次の概数で、原データとの再照合は済んでいない。2025〜2026年は EUA の現物を裏付けとする上場商品（ロンドン証券取引所に上場・Yahoo Finance の記号 CO2.L）の日次価格から計算した値で、EUA 先物の価格ではない。',
    srcFx: '米ドル換算は固定の仮定レート（1米ドル＝1,400ウォン＝7.2元、1ユーロ＝1.1米ドル）によるもので、市場の為替レートではない。',
    srcSystems: '制度の情報は、主に次の公開資料から作成者がまとめたもの: 欧州委員会の炭素市場報告（COM(2026) 596）とEUのETS・CBAMの法令、中国 生態環境部の全国炭素市場の報告（2026年9月）と2025・2026年度の割当計画、韓国の第4次 国家排出権割当計画（2025年11月）、日本 経済産業省のGX-ETSの資料（2026年1月）、ICAPの韓国と日本の資料（2026年4月・5月）。利用の際は原典を確認してください。',
    srcOwn: 'レーダーの価格の軸、段階の図（ガント図）、割当方法の構成比、統合分析マップのカバー率と2030年の見通しは、作成者による評価・想定であり、公式の数値ではない。',
    price: '\u4FA1\u683C', coverage: '\u30AB\u30D0\u30FC\u7387', entities: '\u5BFE\u8C61\u4F01\u696D', since: '\u958B\u59CB',
    eu: 'EU', korea: '\u97D3\u56FD', china: '\u4E2D\u56FD', japan: '\u65E5\u672C',
    usdPerTon: 'USD/t', approx: '\u7D04',
    convergence: '\u53CE\u675F', divergence: '\u4E56\u96E2',
    source: '\u51FA\u5178', noData: '\u5E02\u5834\u30C7\u30FC\u30BF\u672A\u5F62\u6210',
    pageCompareTitle: '\u5236\u5EA6\u6BD4\u8F03',
    pageCompareSub: '\u30EC\u30FC\u30C0\u30FC\u30C1\u30E3\u30FC\u30C8 \u2014 4\u30AB\u56FDETS\u306E4\u3064\u306E\u4E3B\u8981\u6B21\u5143\u3092\u6BD4\u8F03',
    pageAllocTitle: '\u5272\u5F53\u65B9\u5F0F\u306E\u9032\u5316',
    pageAllocSub: '\u904E\u53BB\u6392\u51FA\u91CF\u57FA\u6E96\u304B\u3089\u30D9\u30F3\u30C1\u30DE\u30FC\u30AF\u3001\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3\u3078',
    pageCbamTitle: 'CBAM\u30A4\u30F3\u30D1\u30AF\u30C8\u5E74\u8868',
    pageCbamSub: 'EU\u70AD\u7D20\u56FD\u5883\u8ABF\u6574\u30E1\u30AB\u30CB\u30BA\u30E0 \u2014 \u5E74\u8868\u3068\u30A2\u30B8\u30A2ETS\u3078\u306E\u5F71\u97FF',
    pageConvTitle: '\u7D71\u5408\u5206\u6790\u30DE\u30C3\u30D7',
    pageConvSub: '4\u3064\u306EETS\u5236\u5EA6\u306E\u73FE\u5728\u5730\u3001\u305D\u3057\u30662030\u5E74\u306B\u5411\u304B\u3046\u5148',
    pageRosettaTitle: '\u30ED\u30BC\u30C3\u30BF\u30B9\u30C8\u30FC\u30F3',
    pageRosettaSub: '4\u8A00\u8A9EETS\u7528\u8A9E\u96C6 \u2014 \u82F1\u8A9E\u30FB\u65E5\u672C\u8A9E\u30FB\u97D3\u56FD\u8A9E\u30FB\u4E2D\u56FD\u8A9E',
    chartPrice: '\u70AD\u7D20\u4FA1\u683C\u63A8\u79FB (USD/t)',
    chartRadar: '4\u6B21\u5143ETS\u6BD4\u8F03',
    chartGantt: '\u5272\u5F53\u30D5\u30A7\u30FC\u30BA\u5E74\u8868 (2005 \u2192 2040)',
    chartMethod: '\u5272\u5F53\u65B9\u5F0F\u306E\u69CB\u6210 (%)',
    chartScatter: 'ETS\u30DD\u30B8\u30B7\u30E7\u30F3\u30DE\u30C3\u30D7\uFF1A\u5236\u5EA6\u5E74\u9F62 \u00D7 \u70AD\u7D20\u4FA1\u683C',
    aboutTitle: '\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u306B\u3064\u3044\u3066',
    detailCompare: '\u8A73\u7D30\u6BD4\u8F03',
    allocPath: '\u5272\u5F53\u65B9\u5F0F\u306E\u79FB\u884C\u30D1\u30B9',
    twoWorlds: '\u300C\u4E8C\u3064\u306E\u4E16\u754C\u300D\u2014 EU vs \u30A2\u30B8\u30A2ETS\u30D1\u30E9\u30C0\u30A4\u30E0',
    keyInsights: '\u4E3B\u8981\u306A\u77E5\u898B',
    convAxes: '\u2192 5\u3064\u306E\u53CE\u675F\u8981\u56E0',
    divAxes: '\u2190 5\u3064\u306E\u4E56\u96E2\u8981\u56E0',
    searchPlaceholder: '4\u8A00\u8A9E\u3067\u691C\u7D22...',
    showingTerms: '\u8868\u793A\u4E2D',
    ofTerms: '/',
    terms: '\u4EF6',
    allCats: '\u5168\u3066',
    category: '\u30AB\u30C6\u30B4\u30EA',
    metric: '\u6307\u6A19',
    year: '\u5E74',
    bubbleNote: '\u30D0\u30D6\u30EB\u30B5\u30A4\u30BA = \u6392\u51FA\u30AB\u30D0\u30FC\u898F\u6A21\uFF08\u76F8\u5BFE\u5024\uFF09',
    solidFaded: '\u5B9F\u7DDA = \u73FE\u5728(2026) | \u8584\u8272 = \u4E88\u6E2C(2030)',
    jpNoPrice: '\u65E5\u672CGXETS\uFF1A\u5E02\u5834\u4FA1\u683C\u672A\u5F62\u6210',
    cbamNote: 'CBAM\u306F\u5236\u5EA6\u7D71\u5408\u3092\u4FC3\u3059\u67B6\u3051\u6A4B \u2014 \u30A2\u30B8\u30A2\u306F\u70AD\u7D20\u4FA1\u683C\u3092\u5F15\u304D\u4E0A\u3052\u308B\u304B\u3001EU\u5DEE\u984D\u3092\u652F\u6255\u3046',
    euWorld: 'EU\u306E\u4E16\u754C',
    asiaWorld: '\u30A2\u30B8\u30A2\u306E\u4E16\u754C',
    phaseView: '\u30D5\u30A7\u30FC\u30BA:',
    phase1: 'フェーズ1', phase2: 'フェーズ2', phase3: 'フェーズ3', phase4: 'フェーズ4',
    phaseAll: '全期間', phase2From2026: 'フェーズ2（2026年4月〜）', yearAvg: '（{y}年平均）', pwr: '電力',
    cbamFull: 'CBAM完全施行', cbamStart: '▼ CBAM開始', powerBM: '電力BM',
    fourSectorBM: '4業種BM', gxLeague: 'GXリーグ', gxEtsP2: 'GX-ETS 第2フェーズ', gxEtsP3: 'GX-ETS 第3フェーズ',
    auction: 'オークション', benchmarkBM: 'ベンチマーク（BM）', grandfatheringGF: 'グランドファザリング（GF）',
    systemAge: '制度年数（年）', carbonPriceUsd: '炭素価格（USD/tCO₂）', strictness: '厳格度',
    pageBankingTitle: '\u30D0\u30F3\u30AD\u30F3\u30B0\u30EB\u30FC\u30EB',
    pageBankingSub: '\u6392\u51FA\u67A0\u306E\u7E70\u8D8A\u898F\u5236\u304C\u5E02\u5834\u884C\u52D5\u3092\u3069\u3046\u5F62\u4F5C\u308B\u304B \u2014 4\u30AB\u56FD\u6BD4\u8F03',
    chartPhaseEvo: 'K-ETS\u30D5\u30A7\u30FC\u30BA\u5225\u9032\u5316\uFF1A\u898F\u5236 vs \u5E02\u5834\u6D3B\u52D5',
    chartTrading: 'K-ETS\u53D6\u5F15\u91CF\u30FB\u4FA1\u683C\u63A8\u79FB (2015\u20132022)',
    chartCountryCompare: '4\u30AB\u56FD\u30D0\u30F3\u30AD\u30F3\u30B0\u30EB\u30FC\u30EB\u6BD4\u8F03',
    simTitle: '\u7E70\u8D8A\u4E0A\u9650\u30B7\u30DF\u30E5\u30EC\u30FC\u30BF',
    simSub: '\u7D14\u58F2\u6E21\u91CF\u3092\u8ABF\u6574\u3057\u3066\u7E70\u8D8A\u53EF\u80FD\u91CF\u3092\u78BA\u8A8D',
    simNetSales: '\u7D14\u58F2\u6E21\u91CF (tCO2)',
    simCarryover: '\u7E70\u8D8A\u4E0A\u9650 (tCO2)',
    simYear1: '2026年分',
    simYear2: '2027年分',
    simMinGuarantee: '\u6700\u4F4E\u4FDD\u8A3C\u67A0\u9069\u7528',
    simNoteNs5: '純売渡量 × {n} = ', simNoteCn: '2025年度以降の枠。割当計画に量の上限の定めは無い（使い方は関連の規定による）',
    bankingInsights: '\u4E3B\u8981\u306A\u77E5\u898B',
    volume: '\u53D6\u5F15\u91CF (Mt)',
    priceKRW: '\u4FA1\u683C (\u20A9/t)',
    freeAlloc: '\u7121\u511F\u5272\u5F53 %',
    auctionPct: '\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3 %',
    restriction: '\u898F\u5236',
    banking: '\u7E70\u8D8A',
    borrowing: '\u501F\u5165',
    offset: '\u30AA\u30D5\u30BB\u30C3\u30C8',
    stabilization: '\u5E02\u5834\u5B89\u5B9A\u5316',
    pageMapTitle: '中国 ETS 対象事業者マップ',
    pageMapSub: '対象事業者の分布と EU CBAM 暴露',
    mapTabEntities: '対象事業者 {n} 社（名簿 {m} 社）',
    mapTabCbam: 'CBAM 暴露 {n} 社（名簿 {m} 社）',
    mapCbamInfo: 'EU CBAM 対象業種: 地図上の点 {n} 社（{p} 地域）',
    mapTop5: '上位 5 地域（名簿の CBAM 社数）', mapLegend: '凡例', mapHeat: 'ヒートマップ密度', mapLow: '低', mapHigh: '高',
    mapSector: '業種', mapProvince: '地域', mapCity: '市', mapListYear: '名簿年',
    mapCbamPct: 'CBAM 比率（合計しない）', mapColListed: '名簿', mapColMapped: '地図上の点', mapColNoCoord: '座標なし',
    mapTotal: '合計',
    mapApproxNote: '位置は近似です。社名・住所からのジオコーディングで、一部は市の中心で代用し、座標系の違いによるずれも含むため、数百 m〜数 km の誤差がありえます。名簿は、発電が2021年、セメント・鉄鋼・アルミが2024〜2026年の公表分を合わせたもので、比較ページの3,680社（2026年）とは数え方が違います。',
  },
  ko: {
    dashTitle: 'ETS \uC218\uB834 \uB300\uC2DC\uBCF4\uB4DC',
    dashSub: '4\uAC1C\uAD6D ETS \uC81C\uB3C4\uC758 2030\uB144 \uC218\uB834\uACFC \uBD84\uAE30',
    footer: 'JIN-Z-pop and his merry AI brothers | Plotly.js',
    lastUpdated: '제도 정보 기준일',
    pricesAsOf: '가격 데이터 기준일',
    radarNoPrice: '가격 수준: 연간 가격 데이터 미확보',
    disclaimer: '본 도구는 연구·교육 목적으로 공개되었습니다. 정확성·완전성·특정 목적에 대한 적합성을 보증하지 않으며, 본 도구의 사용으로 인해 발생한 어떠한 손해에 대해서도 책임을 지지 않습니다. 이용은 전적으로 이용자 본인의 책임하에 이루어집니다.',
    srcMethod: '중국·한국 및 EU 2025~2026년의 연간 가격은 일별 종가의 단순 평균임(한국은 KAU 전체 빈티지를 합친 값). 중국의 2021년은 7월 16일~12월만 해당함. 뱅킹 규칙 페이지는 별도로 정리한 연간 값을 사용함.',
    srcPrices: '가격 — 중국(CEA): 상하이환경에너지거래소(2025년 12월까지), carbonmarket.cn(2025년 12월 25일부터). 한국(KAU): 한국거래소(KRX) 배출권시장. 2015~2023년은 일괄 입력한 과거 데이터에 따름. EU(EUA): 2005~2024년은 "ICE ECX EUA"라는 출처 주기가 있는 연간 근삿값이며, 원자료와의 재대조는 완료되지 않았음. 2025~2026년은 EUA 실물로 뒷받침되는 상장지수상품(ETC, 런던증권거래소 상장·Yahoo Finance 기호 CO2.L)의 일별 가격으로 계산한 값이며, EUA 선물 가격이 아님.',
    srcFx: '미 달러 환산은 고정 가정 환율(1달러=1,400원=7.2위안, 1유로=1.1달러)에 따른 것이며, 시장 환율이 아님.',
    srcSystems: '제도 정보는 주로 다음 공개 자료를 바탕으로 작성자가 정리한 것임: 유럽위원회의 탄소시장 보고서(COM(2026) 596)와 EU의 ETS·CBAM 법령, 중국 생태환경부의 전국 탄소시장 보고서(2026년 9월)와 2025·2026년도 할당방안, 한국의 제4차 국가 배출권 할당계획(2025년 11월), 일본 경제산업성의 GX-ETS 자료(2026년 1월), ICAP의 한국·일본 자료(2026년 4월·5월). 이용 시 원문 자료를 확인하시기 바랍니다.',
    srcOwn: '레이더의 가격 축, 단계 도표(간트 차트), 할당 방식 구성비, 수렴·분기 맵의 커버리지 값과 2030년 전망은 작성자의 평가·가정이며 공식 수치가 아님.',
    price: '\uAC00\uACA9', coverage: '\uCEE4\uBC84\uC728', entities: '\uB300\uC0C1\uAE30\uC5C5', since: '\uC2DC\uC791',
    eu: 'EU', korea: '\uD55C\uAD6D', china: '\uC911\uAD6D', japan: '\uC77C\uBCF8',
    usdPerTon: 'USD/t', approx: '\uC57D',
    convergence: '\uC218\uB834', divergence: '\uBD84\uAE30',
    source: '\uCD9C\uCC98', noData: '\uC2DC\uC7A5 \uB370\uC774\uD130 \uBBF8\uD615\uC131',
    pageCompareTitle: '\uC81C\uB3C4 \uBE44\uAD50',
    pageCompareSub: '\uB808\uC774\uB354 \uCC28\uD2B8 \u2014 4\uAC1C\uAD6D ETS\uC758 4\uB300 \uD575\uC2EC \uCC28\uC6D0 \uBE44\uAD50',
    pageAllocTitle: '\uD560\uB2F9 \uBC29\uC2DD\uC758 \uC9C4\uD654',
    pageAllocSub: '\uACFC\uAC70\uBC30\uCD9C\uB7C9 \uAE30\uC900\uC5D0\uC11C \uBCA4\uCE58\uB9C8\uD06C, \uACBD\uB9E4\uAE4C\uC9C0',
    pageCbamTitle: 'CBAM \uC601\uD5A5 \uD0C0\uC784\uB77C\uC778',
    pageCbamSub: 'EU \uD0C4\uC18C\uAD6D\uACBD\uC870\uC815\uBA54\uCEE4\uB2C8\uC998 \u2014 \uD0C0\uC784\uB77C\uC778\uACFC \uC544\uC2DC\uC544 ETS \uC601\uD5A5',
    pageConvTitle: '\uC218\uB834\u00B7\uBD84\uAE30 \uB9F5',
    pageConvSub: '4\uAC1C ETS \uC81C\uB3C4\uC758 \uD604\uC7AC\uC640 2030\uB144\uC758 \uBC29\uD5A5',
    pageRosettaTitle: '\uB85C\uC81C\uD0C0 \uC2A4\uD1A4',
    pageRosettaSub: '4\uAC1C \uC5B8\uC5B4 ETS \uC6A9\uC5B4\uC9D1 \u2014 \uC601\uC5B4\u00B7\uC77C\uBCF8\uC5B4\u00B7\uD55C\uAD6D\uC5B4\u00B7\uC911\uAD6D\uC5B4',
    chartPrice: '\uD0C4\uC18C \uAC00\uACA9 \uCD94\uC774 (USD/t)',
    chartRadar: '4\uCC28\uC6D0 ETS \uBE44\uAD50',
    chartGantt: '\uD560\uB2F9 \uB2E8\uACC4 \uD0C0\uC784\uB77C\uC778 (2005 \u2192 2040)',
    chartMethod: '\uD560\uB2F9 \uBC29\uC2DD \uAD6C\uC131 (%)',
    chartScatter: 'ETS \uC704\uCE58 \uB9F5: \uC81C\uB3C4 \uC5F0\uB839 \u00D7 \uD0C4\uC18C \uAC00\uACA9',
    aboutTitle: '\uB300\uC2DC\uBCF4\uB4DC \uC18C\uAC1C',
    detailCompare: '\uC0C1\uC138 \uBE44\uAD50',
    allocPath: '\uD560\uB2F9 \uBC29\uC2DD \uC804\uD658 \uACBD\uB85C',
    twoWorlds: '"\uB450 \uAC1C\uC758 \uC138\uACC4" \u2014 EU vs \uC544\uC2DC\uC544 ETS \uD328\uB7EC\uB2E4\uC784',
    keyInsights: '\uD575\uC2EC \uC778\uC0AC\uC774\uD2B8',
    convAxes: '\u2192 5\uB300 \uC218\uB834 \uCD95',
    divAxes: '\u2190 5\uB300 \uBD84\uAE30 \uCD95',
    searchPlaceholder: '4\uAC1C \uC5B8\uC5B4\uB85C \uAC80\uC0C9...',
    showingTerms: '\uD45C\uC2DC',
    ofTerms: '/',
    terms: '\uAC74',
    allCats: '\uC804\uCCB4',
    category: '\uCE74\uD14C\uACE0\uB9AC',
    metric: '\uC9C0\uD45C',
    year: '\uC5F0\uB3C4',
    bubbleNote: '\uBC84\uBE14 \uD06C\uAE30 = \uBC30\uCD9C\uB7C9 \uCEE4\uBC84 \uADDC\uBAA8 (\uC0C1\uB300\uAC12)',
    solidFaded: '\uC2E4\uC120 = \uD604\uC7AC(2026) | \uD750\uB9BC = \uC608\uCE21(2030)',
    jpNoPrice: '\uC77C\uBCF8 GX-ETS: \uC2DC\uC7A5 \uAC00\uACA9 \uBBF8\uD615\uC131',
    cbamNote: 'CBAM\uC740 \uC218\uB834\uC744 \uAC15\uC81C\uD558\uB294 \uB2E4\uB9AC \u2014 \uC544\uC2DC\uC544\uB294 \uD0C4\uC18C \uAC00\uACA9\uC744 \uC62C\uB9AC\uAC70\uB098 EU \uCC28\uC561\uC744 \uC9C0\uBD88',
    euWorld: 'EU\uC758 \uC138\uACC4',
    asiaWorld: '\uC544\uC2DC\uC544\uC758 \uC138\uACC4',
    phaseView: '\uB2E8\uACC4:',
    phase1: '1단계', phase2: '2단계', phase3: '3단계', phase4: '4단계',
    phaseAll: '전체', phase2From2026: '2단계(2026-04~)', yearAvg: '({y}년 평균)', pwr: '전력',
    cbamFull: 'CBAM 완전 시행', cbamStart: '▼ CBAM 시작', powerBM: '전력 BM',
    fourSectorBM: '4개 업종 BM', gxLeague: 'GX 리그', gxEtsP2: 'GX-ETS 2단계', gxEtsP3: 'GX-ETS 3단계',
    auction: '경매', benchmarkBM: '벤치마크(BM)', grandfatheringGF: '그랜드파더링(GF)',
    systemAge: '제도 연수(년)', carbonPriceUsd: '탄소 가격(USD/tCO₂)', strictness: '엄격도',
    pageBankingTitle: '\uBC45\uD0B9 \uADDC\uCE59',
    pageBankingSub: '\uBC30\uCD9C\uAD8C \uC774\uC6D4 \uADDC\uC81C\uAC00 \uC2DC\uC7A5 \uD589\uB3D9\uC744 \uC5B4\uB5BB\uAC8C \uD615\uC131\uD558\uB294\uAC00 \u2014 4\uAC1C\uAD6D \uBE44\uAD50',
    chartPhaseEvo: 'K-ETS \uB2E8\uACC4\uBCC4 \uC9C4\uD654: \uADDC\uC81C vs \uC2DC\uC7A5 \uD65C\uB3D9',
    chartTrading: 'K-ETS \uAC70\uB798\uB7C9 \uBC0F \uAC00\uACA9 \uCD94\uC774 (2015\u20132022)',
    chartCountryCompare: '4\uAC1C\uAD6D \uBC45\uD0B9 \uADDC\uCE59 \uBE44\uAD50',
    simTitle: '\uC774\uC6D4 \uC0C1\uD55C \uC2DC\uBBAC\uB808\uC774\uD130',
    simSub: '\uC21C\uB9E4\uB3C4\uB7C9\uC744 \uC870\uC808\uD558\uC5EC \uC774\uC6D4 \uAC00\uB2A5\uB7C9\uC744 \uD655\uC778\uD558\uC138\uC694',
    simNetSales: '\uC21C\uB9E4\uB3C4\uB7C9 (tCO2)',
    simCarryover: '\uC774\uC6D4 \uC0C1\uD55C (tCO2)',
    simYear1: '2026년분',
    simYear2: '2027년분',
    simMinGuarantee: '\uCD5C\uC18C\uBCF4\uC7A5 \uC801\uC6A9',
    simNoteNs5: '순매도량 × {n} = ', simNoteCn: '2025년도 이후 배출권. 할당방안에 수량 상한 규정 없음 (사용은 관련 규정에 따름)',
    bankingInsights: '\uD575\uC2EC \uC778\uC0AC\uC774\uD2B8',
    volume: '\uAC70\uB798\uB7C9 (Mt)',
    priceKRW: '\uAC00\uACA9 (\u20A9/t)',
    freeAlloc: '\uBB34\uC0C1\uD560\uB2F9 %',
    auctionPct: '\uACBD\uB9E4 %',
    restriction: '\uADDC\uC81C',
    banking: '\uC774\uC6D4',
    borrowing: '\uCC28\uC785',
    offset: '\uC624\uD504\uC14B',
    stabilization: '\uC2DC\uC7A5\uC548\uC815\uD654',
    pageMapTitle: '중국 ETS 대상 사업장 지도',
    pageMapSub: '대상 사업장 분포와 EU CBAM 노출',
    mapTabEntities: '대상 사업장 {n}개사(명단 {m}개사)',
    mapTabCbam: 'CBAM 노출 {n}개사(명단 {m}개사)',
    mapCbamInfo: 'EU CBAM 대상 업종: 지도 표시 {n}개사({p}개 지역)',
    mapTop5: '상위 5개 지역(명단 기준 CBAM 사업장 수)', mapLegend: '범례', mapHeat: '히트맵 밀도', mapLow: '낮음', mapHigh: '높음',
    mapSector: '업종', mapProvince: '지역', mapCity: '시', mapListYear: '명단 연도',
    mapCbamPct: 'CBAM 비율(합산 불가)', mapColListed: '명단', mapColMapped: '지도 표시', mapColNoCoord: '좌표 없음',
    mapTotal: '합계',
    mapApproxNote: '위치는 근사치입니다. 회사명·주소로 지오코딩했으며 일부는 시 중심으로 대체했고 좌표계 차이에 따른 어긋남도 포함되어 수백 m~수 km의 오차가 있을 수 있습니다. 명단은 2021년(발전)과 2024~2026년(시멘트·철강·알루미늄) 공표분을 합친 것으로, 비교 페이지의 3,680개사(2026년)와는 집계 방식이 다릅니다.',
  },
  zh: {
    dashTitle: 'ETS\u8D8B\u540C\u4EEA\u8868\u677F',
    dashSub: '\u56DB\u56FDETS\u5236\u5EA62030\u5E74\u8D8B\u540C\u4E0E\u5206\u6B67',
    footer: 'JIN-Z-pop and his merry AI brothers | Plotly.js',
    lastUpdated: '制度信息截至',
    pricesAsOf: '价格数据截至',
    radarNoPrice: '价格水平：暂无年度价格数据',
    disclaimer: '本工具仅供研究与教育目的使用。作者不对其准确性、完整性或特定用途的适用性作任何保证，亦不对因使用本工具而产生的任何损失或损害承担责任。使用本工具的风险由用户自行承担。',
    srcMethod: '中国、韩国及欧盟2025–2026年的年度价格为每日收盘价的简单平均值（韩国为KAU所有年份配额合并计算）。中国2021年仅涵盖7月16日至12月。结转规则页面使用另行整理的年度数值。',
    srcPrices: '价格 — 中国（CEA）：上海环境能源交易所（至2025年12月）、carbonmarket.cn（2025年12月25日起）。韩国（KAU）：韩国交易所（KRX）排放权市场；2015–2023年采用一次性导入的历史数据。欧盟（EUA）：2005–2024年为标注来源为“ICE ECX EUA”的年度概数，尚未与原始数据重新核对；2025–2026年根据以EUA实物为支持的交易所交易商品（ETC，伦敦证券交易所上市，Yahoo Finance代码 CO2.L）的每日价格计算，并非EUA期货价格。',
    srcFx: '美元换算采用固定的假定汇率（1美元＝1,400韩元＝7.2元人民币，1欧元＝1.1美元），并非市场汇率。',
    srcSystems: '制度信息由作者主要根据以下公开资料整理：欧盟委员会碳市场报告（COM(2026) 596）及欧盟ETS、CBAM法规、中国生态环境部全国碳市场报告（2026年9月）及2025、2026年度配额分配方案、韩国第四次国家排放权分配计划（2025年11月）、日本经济产业省GX-ETS资料（2026年1月）、ICAP韩国和日本资料（2026年4月、5月）。使用时请核对原始资料。',
    srcOwn: '雷达图的价格轴、阶段图（甘特图）、配额分配方式构成比、趋同·分歧地图中的覆盖率数值与2030年展望，均为作者的评估与假设，并非官方数值。',
    price: '\u4EF7\u683C', coverage: '\u8986\u76D6\u7387', entities: '\u7EB3\u5165\u4F01\u4E1A', since: '\u542F\u52A8',
    eu: 'EU', korea: '\u97E9\u56FD', china: '\u4E2D\u56FD', japan: '\u65E5\u672C',
    usdPerTon: 'USD/t', approx: '\u7EA6',
    convergence: '\u8D8B\u540C', divergence: '\u5206\u6B67',
    source: '\u6765\u6E90', noData: '\u5C1A\u65E0\u5E02\u573A\u6570\u636E',
    pageCompareTitle: '\u5236\u5EA6\u6BD4\u8F83',
    pageCompareSub: '\u96F7\u8FBE\u56FE \u2014 \u56DB\u56FDETS\u56DB\u5927\u5173\u952E\u7EF4\u5EA6\u6BD4\u8F83',
    pageAllocTitle: '\u5206\u914D\u65B9\u5F0F\u6F14\u53D8',
    pageAllocSub: '\u4ECE\u5386\u53F2\u6392\u653E\u6CD5\u5230\u57FA\u51C6\u503C\u6CD5\u518D\u5230\u62CD\u5356',
    pageCbamTitle: 'CBAM\u5F71\u54CD\u65F6\u95F4\u7EBF',
    pageCbamSub: 'EU\u78B3\u8FB9\u5883\u8C03\u8282\u673A\u5236 \u2014 \u65F6\u95F4\u7EBF\u4E0E\u4E9A\u6D32ETS\u5F71\u54CD',
    pageConvTitle: '\u8D8B\u540C\u00B7\u5206\u6B67\u5730\u56FE',
    pageConvSub: '\u56DB\u56FDETS\u5236\u5EA6\u7684\u73B0\u72B6\u4E0E2030\u5E74\u8D70\u5411',
    pageRosettaTitle: '\u7F57\u585E\u5854\u77F3\u7891',
    pageRosettaSub: '\u56DB\u8BEDETS\u672F\u8BED\u53C2\u8003 \u2014 \u82F1\u8BED\u00B7\u65E5\u8BED\u00B7\u97E9\u8BED\u00B7\u4E2D\u6587',
    chartPrice: '\u78B3\u4EF7\u683C\u8D8B\u52BF (USD/t)',
    chartRadar: '\u56DB\u7EF4ETS\u6BD4\u8F83',
    chartGantt: '\u5206\u914D\u9636\u6BB5\u65F6\u95F4\u7EBF (2005 \u2192 2040)',
    chartMethod: '\u5206\u914D\u65B9\u5F0F\u6784\u6210 (%)',
    chartScatter: 'ETS\u5B9A\u4F4D\u56FE\uFF1A\u5236\u5EA6\u5E74\u9F84 \u00D7 \u78B3\u4EF7\u683C',
    aboutTitle: '\u5173\u4E8E\u6B64\u4EEA\u8868\u677F',
    detailCompare: '\u8BE6\u7EC6\u6BD4\u8F83',
    allocPath: '\u5206\u914D\u65B9\u5F0F\u8FC1\u79FB\u8DEF\u5F84',
    twoWorlds: '\u201C\u4E24\u4E2A\u4E16\u754C\u201D \u2014 EU vs \u4E9A\u6D32ETS\u8303\u5F0F',
    keyInsights: '\u5173\u952E\u53D1\u73B0',
    convAxes: '\u2192 5\u5927\u8D8B\u540C\u8F74',
    divAxes: '\u2190 5\u5927\u5206\u6B67\u8F74',
    searchPlaceholder: '\u56DB\u8BED\u641C\u7D22...',
    showingTerms: '\u663E\u793A',
    ofTerms: '/',
    terms: '\u6761',
    allCats: '\u5168\u90E8',
    category: '\u7C7B\u522B',
    metric: '\u6307\u6807',
    year: '\u5E74\u4EFD',
    bubbleNote: '\u6C14\u6CE1\u5927\u5C0F = \u8986\u76D6\u6392\u653E\u91CF\u89C4\u6A21\uFF08\u76F8\u5BF9\u503C\uFF09',
    solidFaded: '\u5B9E\u7EBF = \u5F53\u524D(2026) | \u6DE1\u8272 = \u9884\u6D4B(2030)',
    jpNoPrice: '\u65E5\u672CGXETS\uFF1A\u5C1A\u65E0\u5E02\u573A\u4EF7\u683C',
    cbamNote: 'CBAM\u662F\u5F3A\u5236\u8D8B\u540C\u7684\u6865\u6881 \u2014 \u4E9A\u6D32\u987B\u63D0\u9AD8\u78B3\u4EF7\u6216\u652F\u4ED8EU\u5DEE\u989D',
    euWorld: 'EU\u4E16\u754C',
    asiaWorld: '\u4E9A\u6D32\u4E16\u754C',
    phaseView: '\u9636\u6BB5:',
    phase1: '第一阶段', phase2: '第二阶段', phase3: '第三阶段', phase4: '第四阶段',
    phaseAll: '全部', phase2From2026: '第二阶段（2026-04起）', yearAvg: '（{y}年均值）', pwr: '电力',
    cbamFull: 'CBAM全面实施', cbamStart: '▼ CBAM启动', powerBM: '电力基准法',
    fourSectorBM: '四行业基准法', gxLeague: 'GX联盟', gxEtsP2: 'GX-ETS 第二阶段', gxEtsP3: 'GX-ETS 第三阶段',
    auction: '拍卖', benchmarkBM: '基准法（BM）', grandfatheringGF: '历史法（GF）',
    systemAge: '制度年限（年）', carbonPriceUsd: '碳价（USD/tCO₂）', strictness: '严格度',
    pageBankingTitle: '\u7ED3\u8F6C\u89C4\u5219',
    pageBankingSub: '\u914D\u989D\u7ED3\u8F6C\u89C4\u5236\u5982\u4F55\u5851\u9020\u5E02\u573A\u884C\u4E3A \u2014 \u56DB\u56FD\u6BD4\u8F83',
    chartPhaseEvo: 'K-ETS\u9636\u6BB5\u6F14\u53D8\uFF1A\u89C4\u5236 vs \u5E02\u573A\u6D3B\u52A8',
    chartTrading: 'K-ETS\u4EA4\u6613\u91CF\u4E0E\u4EF7\u683C\u8D8B\u52BF (2015\u20132022)',
    chartCountryCompare: '\u56DB\u56FD\u7ED3\u8F6C\u89C4\u5219\u6BD4\u8F83',
    simTitle: '\u7ED3\u8F6C\u4E0A\u9650\u6A21\u62DF\u5668',
    simSub: '\u8C03\u6574\u51C0\u5356\u51FA\u91CF\u67E5\u770B\u53EF\u7ED3\u8F6C\u91CF',
    simNetSales: '\u51C0\u5356\u51FA\u91CF (tCO2)',
    simCarryover: '\u7ED3\u8F6C\u4E0A\u9650 (tCO2)',
    simYear1: '2026年度',
    simYear2: '2027年度',
    simMinGuarantee: '\u6700\u4F4E\u4FDD\u969C\u9002\u7528',
    simNoteNs5: '净卖出量 × {n} = ', simNoteCn: '2025年度起的配额；方案未规定数量上限（按有关规定使用）',
    bankingInsights: '\u5173\u952E\u53D1\u73B0',
    volume: '\u4EA4\u6613\u91CF (Mt)',
    priceKRW: '\u4EF7\u683C (\u20A9/t)',
    freeAlloc: '\u514D\u8D39\u5206\u914D %',
    auctionPct: '\u62CD\u5356 %',
    restriction: '\u89C4\u5236',
    banking: '\u7ED3\u8F6C',
    borrowing: '\u501F\u5165',
    offset: '\u62B5\u6D88',
    stabilization: '\u5E02\u573A\u7A33\u5B9A\u5316',
    pageMapTitle: '中国碳市场控排企业地图',
    pageMapSub: '控排企业分布与欧盟 CBAM 暴露',
    mapTabEntities: '控排企业 {n}家（名单 {m}家）',
    mapTabCbam: 'CBAM 暴露 {n}家（名单 {m}家）',
    mapCbamInfo: '欧盟 CBAM 覆盖行业：地图点位{n}家（{p}个省份）',
    mapTop5: '前五省份（名单口径 CBAM 企业数）', mapLegend: '图例', mapHeat: '热力密度', mapLow: '低', mapHigh: '高',
    mapSector: '行业', mapProvince: '省份', mapCity: '城市', mapListYear: '名单年份',
    mapCbamPct: 'CBAM 占比（不可加总）', mapColListed: '名单', mapColMapped: '地图点位', mapColNoCoord: '无坐标',
    mapTotal: '合计',
    mapApproxNote: '位置为近似值：根据企业名称和地址进行地理编码，部分以城市中心代替，并含坐标系差异造成的偏移，可能存在数百米至数公里的误差。名单由2021年的发电企业与2024—2026年的水泥、钢铁、铝冶炼企业合并而成，与比较页面的3,680家（2026年）口径不同。',
  }
};

// --- Language ---
function getLang() { return localStorage.getItem('ets-dash-lang') || 'en'; }
function setLang(lang) { localStorage.setItem('ets-dash-lang', lang); }
function t(key) { return (LANG[getLang()] || LANG.en)[key] || (LANG.en[key] || key); }

// --- Display names for values that live in the data files (English/internal keys) ---
const COUNTRY_KEY = { EU: 'eu', Korea: 'korea', China: 'china', Japan: 'japan' };
function countryName(name) { return t(COUNTRY_KEY[name] || name); }

const PHASE_KEY = {
  'Phase 1': 'phase1', 'Phase 2': 'phase2', 'Phase 3': 'phase3', 'Phase 4': 'phase4',
  'CBAM Full': 'cbamFull', 'Power BM': 'powerBM', '4-Sector BM': 'fourSectorBM',
  'GX League': 'gxLeague', 'GX-ETS P2': 'gxEtsP2', 'GX-ETS P3': 'gxEtsP3'
};
function phaseName(name) { return t(PHASE_KEY[name] || name); }

function switchLang(lang) {
  setLang(lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    const page = NAV_PAGES.find(p => p.id === a.dataset.pageId);
    if (page) a.textContent = page[lang] || page.en;
  });
  // The active language button must follow the active language (D8).
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('lang-active', b.dataset.lang === lang);
  });
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

// --- Navigation ---
function createNavHTML(currentPageId) {
  const lang = getLang();
  const links = NAV_PAGES.map(p => {
    const active = p.id === currentPageId ? ' nav-active' : '';
    return `<a href="${p.href}" class="nav-link${active}" data-page-id="${p.id}">${p[lang] || p.en}</a>`;
  }).join('');

  const langOptions = ['en','ja','ko','zh'].map(l => {
    const labels = { en: 'EN', ja: 'JA', ko: 'KO', zh: 'ZH' };
    const active = lang === l ? ' lang-active' : '';
    return `<button class="lang-btn${active}" data-lang="${l}" onclick="switchLang('${l}')">${labels[l]}</button>`;
  }).join('');

  return `<nav class="top-nav">
    <a href="index.html" class="nav-brand">
      <span class="brand-mark"></span>
      <span class="brand-text" data-i18n="dashTitle">${t('dashTitle')}</span>
    </a>
    <div class="nav-links">${links}</div>
    <div class="lang-switcher">${langOptions}</div>
    <button class="nav-hamburger" onclick="this.parentElement.classList.toggle('open')" aria-label="Menu">\u2261</button>
  </nav>`;
}

function createFooterHTML() {
  return `<footer class="dash-footer">
    <div class="footer-rule"></div>
    <p class="footer-disclaimer" data-i18n="disclaimer">${t('disclaimer')}</p>
    <p class="footer-sources footer-sources-head" data-i18n="source">${t('source')}</p>
    <p class="footer-sources" data-i18n="srcMethod">${t('srcMethod')}</p>
    <p class="footer-sources" data-i18n="srcPrices">${t('srcPrices')}</p>
    <p class="footer-sources" data-i18n="srcFx">${t('srcFx')}</p>
    <p class="footer-sources" data-i18n="srcSystems">${t('srcSystems')}</p>
    <p class="footer-sources" data-i18n="srcOwn">${t('srcOwn')}</p>
    <span data-i18n="footer">${t('footer')}</span>
    <div class="footer-asof" style="margin-top:6px;color:var(--muted);font-size:0.85em;display:flex;flex-wrap:wrap;justify-content:center;gap:2px 14px;">
      <span class="footer-prices" id="footerPrices" hidden><span data-i18n="pricesAsOf">${t('pricesAsOf')}</span>: </span>
      <span class="footer-updated">
        <span data-i18n="lastUpdated">${t('lastUpdated')}</span>: ${LAST_UPDATED}
      </span>
    </div>
  </footer>`;
}

// data/prices.json は 1 回だけ取得し、Promise を共有する(フッター・カード・グラフ・比較表・散布図が同じ 1 回を使う)。
// 失敗(404・不正な JSON)は reject せず null で解決する=呼び出し側は null を「取れなかった」として扱う。
let _pricesPromise = null;
function loadPrices() {
  if (!_pricesPromise) {
    _pricesPromise = fetch('data/prices.json')
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null);
  }
  return _pricesPromise;
}

// 市場ごとの当年(year が最大の行)の年平均を、画面に出す文字列にする。DOM に触れない純関数(selftest が取り出して回す)。
// 丸めを避ける: EU・中国は prices.json の小数 2 桁をそのまま(整数 cents から文字列を組む)・韓国は整数 3 桁区切り。
// USD は Math.round(avg x fx)。取れない(配列が無い/空・avg が数値でない)時は null。fx が無い時は USD 無し。
// <formatYearlyPrice>
function formatYearlyPrice(prices, key) {
  const META = {
    eu_eur: { sym: '\u20AC', fx: 'EUR_USD', dec: 2 },
    korea_krw: { sym: '\u20A9', fx: 'KRW_USD', dec: 0 },
    china_cny: { sym: '\u00A5', fx: 'CNY_USD', dec: 2 }
  }[key];
  const rows = prices && prices[key];
  if (!META || !Array.isArray(rows) || !rows.length) return null;
  let row = null;
  rows.forEach(r => { if (r && (row === null || Number(r.year) > Number(row.year))) row = r; });
  const avg = row ? row.avg_price : null;
  if (typeof avg !== 'number' || !isFinite(avg) || avg < 0) return null;
  let num;
  if (META.dec === 0) {
    num = String(Math.round(avg)).replace(/\B(?=(\d{3})+$)/g, ',');
  } else {
    const cents = Math.round(avg * 100);
    num = Math.floor(cents / 100) + '.' + String(cents % 100).padStart(2, '0');
  }
  const price = META.sym + num + '/t';
  const fx = prices.fx ? prices.fx[META.fx] : null;
  const usdValue = (typeof fx === 'number' && isFinite(fx) && fx > 0) ? Math.round(avg * fx) : null;
  return {
    price: price,
    usd: usdValue === null ? null : '~$' + usdValue + '/t',
    usdValue: usdValue,
    year: String(row.year),
    table: '~' + price + (usdValue === null ? '' : ' (~$' + usdValue + ')')
  };
}
// </formatYearlyPrice>

// 解説の文章の中の価格(cbam=「二つの世界」・convergence=「2. 大きな価格差」と「5A」)と、レーダーの価格水準を、
// formatYearlyPrice の当年平均から作る。DOM に触れない純関数(selftest が取り出して回す・formatYearlyPrice と同じ context が要る)。
// 3 市場とも usdValue(Math.round 済みの整数)を使う=新しい換算係数は書かない。
// 倍率: N = round(EU / 高い方)・M = round(EU / 低い方)(整数どうしの比)。N == M なら 1 つにする。
// 取れない市場が 1 つでもあれば、その文の数字は「—」・倍率の句は出さない(古い固定値は出さない)。
// <priceText>
function priceUsdValue(prices, key) {
  const f = formatYearlyPrice(prices, key);
  return (f && f.usdValue !== null && f.usdValue > 0) ? { v: f.usdValue, year: f.year, price: f.price } : null;
}

function buildPriceTexts(prices, lang) {
  const DASH = '—';
  const eu = priceUsdValue(prices, 'eu_eur');
  const kr = priceUsdValue(prices, 'korea_krw');
  const cn = priceUsdValue(prices, 'china_cny');
  const all = !!(eu && kr && cn);
  const uniq = arr => arr.filter((y, i) => arr.indexOf(y) === i).join('/');
  const o = {
    p: eu ? eu.price : DASH,
    e: eu ? '$' + eu.v : DASH,
    k: kr ? '$' + kr.v : DASH,
    c: cn ? '$' + cn.v : DASH,
    yEu: eu ? eu.year : '',
    yAsia: (kr && cn) ? uniq([kr.year, cn.year]) : '',
    yAll: all ? uniq([eu.year, kr.year, cn.year]) : ''
  };
  let N = null, M = null, lo = null, hi = null;
  if (all) {
    lo = Math.min(kr.v, cn.v);
    hi = Math.max(kr.v, cn.v);
    N = Math.round(eu.v / hi);
    M = Math.round(eu.v / lo);
  }
  const L = {
    ja: {
      sep: '〜', nm: s => (N === M ? N : N + s + M),
      t1: '炭素価格 {p}（{yEu} 年平均）— 世界最高水準', t1na: '炭素価格 ' + DASH,
      t2: '炭素価格{r}/t（{yAsia} 年平均）— EU の約 {fr} 分の 1', t2na: '炭素価格 ' + DASH,
      t3Title: '2. 大きな価格差',
      ap: v => '約 ' + v + '/t',
      t3: 'EU {eP} vs 韓国 {kP} vs 中国 {cP}{meta}。この差は、異なる経済的優先順位と炭素コスト許容度を反映。',
      meta: '（{yAll} 年平均・約 {nm} 倍）',
      t4: '約 {nm} 倍の格差（{r4} vs {e}）', t4na: '価格の格差（' + DASH + '）'
    },
    en: {
      sep: '–', nm: s => (N === M ? N : N + s + M),
      t1: '{p} carbon price ({yEu} avg) — among the world\'s highest', t1na: 'Carbon price ' + DASH,
      t2: '{r}/t carbon prices ({yAsia} avg) — about {fr} of EU', t2na: 'Carbon price ' + DASH,
      t3Title: '2. Large Price Gap',
      ap: v => '~' + v + '/t',
      t3: 'EU {eP} vs Korea {kP} vs China {cP}{meta}. The gap reflects different economic priorities and carbon cost tolerance.',
      meta: ' ({yAll} avg, about {nm}x)',
      t4: 'roughly {nm}x gap ({r4} vs {e})', t4na: 'gap (' + DASH + ')'
    },
    ko: {
      sep: '~', nm: s => (N === M ? N : N + s + M),
      t1: '탄소 가격 {p}({yEu}년 평균) — 세계 최고 수준', t1na: '탄소 가격 ' + DASH,
      t2: '탄소 가격 {r}/t({yAsia}년 평균) — EU의 약 {fr}분의 1', t2na: '탄소 가격 ' + DASH,
      t3Title: '2. 큰 가격 격차',
      ap: v => '약 ' + v + '/t',
      t3: 'EU {eP} vs 한국 {kP} vs 중국 {cP}{meta}. 이 차이는 서로 다른 경제적 우선순위와 탄소 비용 수용도를 반영.',
      meta: '({yAll}년 평균, 약 {nm}배)',
      t4: '약 {nm}배 격차({r4} vs {e})', t4na: '가격 격차(' + DASH + ')'
    },
    zh: {
      sep: '～', nm: s => (N === M ? N : N + s + M),
      t1: '碳价{p}（{yEu}年均值）— 全球最高水平', t1na: '碳价' + DASH,
      t2: '碳价{r}/t（{yAsia}年均值）— 约为EU的{fr}', t2na: '碳价' + DASH,
      t3Title: '2. 显著价格差',
      ap: v => '约' + v + '/t',
      t3: 'EU {eP} vs 韩国 {kP} vs 中国 {cP}{meta}。这一差距反映不同的经济优先级和碳成本承受力。',
      meta: '（{yAll}年均值，约{nm}倍）',
      t4: '约{nm}倍差距({r4} vs {e})', t4na: '价格差距(' + DASH + ')'
    }
  };
  const T = L[lang] || L.en;
  // T3 の市場ごとの句: 取れた市場=「約 $82/t」・取れない市場=「—」だけ(/t も「約」も付けない)
  o.eP = eu ? T.ap(o.e) : DASH;
  o.kP = kr ? T.ap(o.k) : DASH;
  o.cP = cn ? T.ap(o.c) : DASH;
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  // 倍率・範囲(3 市場そろった時だけ)。en の分数は lo↔1/M・hi↔1/N の向き(1/7–1/6)
  if (all) {
    const dollar = x => '$' + x;
    o.nm = T.nm(T.sep);
    o.r = lo === hi ? dollar(lo) : dollar(lo) + T.sep + dollar(hi);
    o.r4 = lo === hi ? dollar(lo) : dollar(lo) + T.sep + dollar(hi);
    o.fr = lang === 'en' ? (N === M ? '1/' + N : '1/' + M + T.sep + '1/' + N)
      : lang === 'zh' ? (N === M ? '1/' + N : '1/' + M + T.sep + '1/' + N)
      : o.nm;
    o.meta = fill(T.meta, o);
  } else {
    o.meta = '';   // 取れない市場がある時は年・倍率の括弧ごと出さない
  }
  return {
    t1: eu ? fill(T.t1, o) : T.t1na,
    t2: all ? fill(T.t2, o) : T.t2na,
    t3Title: T.t3Title,
    t3Desc: fill(T.t3, o),
    t4Gap: all ? fill(T.t4, o) : T.t4na,
    n: N, m: M
  };
}

// レーダーの「価格水準」(EU=100)の韓国・中国。3 市場そろわなければ null(0 にしない=「価格 0」と読まれる)。
function buildRadarPrice(prices) {
  const eu = priceUsdValue(prices, 'eu_eur');
  const kr = priceUsdValue(prices, 'korea_krw');
  const cn = priceUsdValue(prices, 'china_cny');
  if (!(eu && kr && cn)) return null;
  return { Korea: Math.round(kr.v / eu.v * 100), China: Math.round(cn.v / eu.v * 100) };
}
// </priceText>

// 価格データの基準日(EU / 韓国 / 中国)を data/prices.json の as_of から後埋めする。
// 在る市場だけ出す・1市場も無ければ行ごと出さない(古い日付を出さない)。
// 日付は data-i18n を持たない要素に入れる=言語切替(textContent一括置換)で消えない。
function fillFooterPrices() {
  loadPrices()
    .then(d => {
      const asOf = d && d.as_of;
      const box = document.getElementById('footerPrices');
      if (!asOf || !box) return;
      const items = ['eu', 'korea', 'china'].filter(k => /^\d{4}-\d{2}-\d{2}$/.test(String(asOf[k] || '')));
      if (!items.length) return;
      items.forEach((key, i) => {
        if (i) box.appendChild(document.createTextNode(' / '));
        const item = document.createElement('span');
        item.style.whiteSpace = 'nowrap';
        const label = document.createElement('span');
        label.setAttribute('data-i18n', key);
        label.textContent = t(key);
        item.appendChild(label);
        item.appendChild(document.createTextNode(' ' + asOf[key]));
        box.appendChild(item);
      });
      box.hidden = false;
    })
    .catch(() => {});
}

// --- Common CSS (Editorial/Magazine v2) ---
function getCommonCSS() {
  return `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

:root {
  --bg: ${THEME.bg};
  --card: ${THEME.card};
  --border: ${THEME.border};
  --text: ${THEME.text};
  --muted: ${THEME.muted};
  --dimmed: ${THEME.dimmed};
  --accent: ${THEME.accent};
  --gold: ${THEME.gold};
  --hover: ${THEME.hover};
  --eu: ${THEME.countries.EU};
  --korea: ${THEME.countries.Korea};
  --china: ${THEME.countries.China};
  --japan: ${THEME.countries.Japan};
  --font-display: 'DM Serif Display', 'Noto Serif JP', 'Noto Serif KR', 'Noto Serif SC', Georgia, serif;
  --font-body: 'DM Sans', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', system-ui, sans-serif;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: var(--font-body);
  font-size: 17px;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  position: relative;
}

/* --- Grain overlay --- */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  opacity: 0.03;
  pointer-events: none;
  z-index: 9999;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 200px;
}

/* --- Ambient light --- */
body::after {
  content: '';
  position: fixed;
  top: -30%; left: 50%; transform: translateX(-50%);
  width: 120vw; height: 60vh;
  background: radial-gradient(ellipse, rgba(91,164,217,0.06) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* --- Fade-in animation --- */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-in {
  opacity: 0;
  animation: fadeUp 0.5s ease-out forwards;
}

/* ==================== NAV ==================== */
.top-nav {
  display: flex; align-items: center; gap: 12px;
  padding: 16px 32px;
  background: rgba(12,17,23,0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; z-index: 100;
}

.nav-brand {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; white-space: nowrap;
}
.brand-mark {
  display: inline-block; width: 8px; height: 24px;
  background: linear-gradient(180deg, var(--accent), var(--gold));
  border-radius: 2px;
}
.brand-text {
  font-family: var(--font-display);
  font-size: 1.15em; color: var(--text);
  letter-spacing: -0.01em;
}

.nav-links {
  display: flex; gap: 2px; flex: 1; justify-content: center;
}
.nav-link {
  padding: 6px 16px;
  text-decoration: none; color: var(--muted);
  font-size: 0.9em; font-weight: 500;
  letter-spacing: 0.02em;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.3s;
}
.nav-link:hover {
  color: var(--text);
  border-bottom-color: var(--dimmed);
}
.nav-link.nav-active {
  color: var(--accent);
  border-bottom-color: var(--accent);
  font-weight: 600;
}

.lang-switcher {
  display: flex; gap: 2px;
}
.lang-btn {
  background: none; border: 1px solid transparent;
  color: var(--dimmed); font-size: 0.8em; font-weight: 600;
  letter-spacing: 0.08em; padding: 4px 8px;
  border-radius: 4px; cursor: pointer;
  transition: all 0.2s; font-family: var(--font-body);
}
.lang-btn:hover {
  color: var(--muted); border-color: var(--border);
}
.lang-btn.lang-active {
  color: var(--gold); border-color: var(--gold);
}

.nav-hamburger {
  display: none; background: none; border: none;
  color: var(--text); font-size: 1.5em;
  cursor: pointer; padding: 4px 8px;
  line-height: 1;
}

@media (max-width: 768px) {
  .top-nav { padding: 12px 16px; flex-wrap: wrap; }
  .nav-links {
    display: none; order: 10; width: 100%;
    flex-direction: column; gap: 0; padding-top: 12px;
    border-top: 1px solid var(--border); margin-top: 8px;
  }
  .nav-link { padding: 10px 0; border-bottom: none; }
  .top-nav.open .nav-links { display: flex; }
  .nav-hamburger { display: block; }
  .brand-text { font-size: 1em; }
  .lang-switcher { margin-left: auto; }
}

/* ==================== PAGE HEADER ==================== */
.page-header {
  text-align: center;
  padding: 28px 32px 18px;
  position: relative;
}
.page-header h1 {
  font-family: var(--font-display);
  font-size: 2em; font-weight: 400;
  color: var(--text);
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}
.page-header p {
  color: var(--muted); font-size: 0.92em;
  font-weight: 400; letter-spacing: 0.01em;
}
.page-header::after {
  content: '';
  display: block; width: 48px; height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--gold));
  margin: 20px auto 0;
  border-radius: 1px;
}

/* ==================== CARDS ==================== */
.cards {
  display: flex; gap: 16px; padding: 0 32px 28px;
  flex-wrap: wrap; justify-content: center;
  max-width: 1400px; margin: 8px auto 0;
}
.card {
  background: var(--card);
  border-radius: 8px; padding: 24px 28px;
  font-size: 18px;
  min-width: 220px; text-align: center;
  border: 1px solid var(--border);
  flex: 1; max-width: 310px;
  position: relative; overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}
.card .country-flag { font-size: 1.5em; }
.card .country-name {
  font-size: 0.82em; color: var(--muted);
  margin: 6px 0 10px;
  text-transform: uppercase; letter-spacing: 0.15em;
  font-weight: 600;
}
.card .value {
  font-family: var(--font-display);
  font-size: 1.8em; font-weight: 400;
  line-height: 1.2;
}
.card .label { color: var(--muted); font-size: 0.8em; margin-top: 6px; }
.card .sub { color: var(--dimmed); font-size: 0.82em; margin-top: 3px; }

/* ==================== CHARTS ==================== */
.chart-wrap {
  padding: 6px 32px; max-width: 1400px; margin: 0 auto;
}
.chart-box {
  background: var(--card);
  border-radius: 8px; margin-bottom: 12px;
  padding: 8px 20px 8px; border: 1px solid var(--border);
  transition: border-color 0.3s;
  min-height: 420px;
}
.chart-box:hover {
  border-color: var(--dimmed);
}

/* ==================== SECTIONS ==================== */
.section-title {
  font-family: var(--font-display);
  color: var(--text); font-size: 1.3em; font-weight: 400;
  margin: 32px 0 16px; padding-left: 32px;
  letter-spacing: -0.01em;
  position: relative;
}
.section-title::before {
  content: '';
  position: absolute; left: 20px; top: 50%;
  width: 4px; height: 60%; transform: translateY(-50%);
  background: var(--gold);
  border-radius: 2px;
}

/* ==================== ANALYSIS BOX ==================== */
.analysis-box {
  background: var(--card);
  border-radius: 8px; padding: 28px 32px;
  border: 1px solid var(--border);
  border-left: 3px solid var(--gold);
  margin: 16px 32px; max-width: 1400px;
  margin-left: auto; margin-right: auto;
  color: var(--text); line-height: 1.75;
}
.analysis-box h3 {
  font-family: var(--font-display);
  color: var(--text); margin-bottom: 12px;
  font-size: 1.15em; font-weight: 400;
}
.analysis-box p {
  margin-bottom: 12px; font-size: 0.9em;
  color: var(--muted);
}

/* ==================== PHASE SELECTOR ==================== */
.phase-btn {
  padding: 5px 14px; border-radius: 4px; font-size: 0.8em;
  font-family: var(--font-body); font-weight: 500;
  background: transparent; color: var(--btn-c, var(--muted));
  border: 1px solid var(--btn-c, var(--border));
  cursor: pointer; transition: all 0.2s;
}
.phase-btn:hover {
  background: color-mix(in srgb, var(--btn-c, var(--accent)) 15%, transparent);
}
.phase-btn-active {
  background: color-mix(in srgb, var(--btn-c, var(--accent)) 25%, transparent);
  color: var(--text); border-color: var(--btn-c, var(--accent));
  box-shadow: 0 0 8px color-mix(in srgb, var(--btn-c, var(--accent)) 30%, transparent);
}
.analysis-box code {
  background: rgba(91,164,217,0.1);
  color: var(--accent);
  padding: 2px 7px; border-radius: 3px;
  font-size: 0.86em;
}

/* ==================== FOOTER ==================== */
.dash-footer {
  text-align: center; padding: 28px 32px;
  color: var(--dimmed); font-size: 0.86em;
  letter-spacing: 0.03em;
}
.footer-rule {
  width: 64px; height: 1px;
  background: linear-gradient(90deg, transparent, var(--border), transparent);
  margin: 0 auto 16px;
}
.footer-disclaimer {
  max-width: 720px; margin: 0 auto 14px;
  font-size: 0.75em; line-height: 1.6;
  color: var(--dimmed); opacity: 0.6;
}
.footer-sources {
  max-width: 720px; margin: 0 auto 14px;
  font-size: 0.75em; line-height: 1.6;
  color: var(--dimmed); opacity: 1.0;
}
.footer-sources-head { font-weight: 700; }

/* ==================== TABLE (Rosetta, Compare) ==================== */
table { border-collapse: collapse; }
th {
  font-family: var(--font-body);
  font-weight: 600; font-size: 0.78em;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ==================== MISC ==================== */
mark {
  background: rgba(232,196,104,0.25);
  color: var(--text);
  padding: 0 3px; border-radius: 2px;
}

::selection {
  background: rgba(91,164,217,0.3);
  color: var(--text);
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--dimmed); }
`;
}

// --- Plotly ---
function darkLayout(title, extra) {
  return Object.assign({
    height: 420,
    paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: THEME.card,
    font: { color: THEME.text, family: "'DM Sans', system-ui, sans-serif", size: 12 },
    title: {
      text: title,
      font: { color: THEME.text, size: 15, family: "'DM Serif Display', Georgia, serif" },
      x: 0.02, xanchor: 'left', y: 1, yanchor: 'top', pad: { t: 4 }
    },
    xaxis: {
      gridcolor: THEME.border, zerolinecolor: THEME.border,
      tickfont: { color: THEME.muted, size: 11 },
      linecolor: THEME.border
    },
    yaxis: {
      gridcolor: THEME.border, zerolinecolor: THEME.border,
      tickfont: { color: THEME.muted, size: 11 },
      linecolor: THEME.border
    },
    margin: { l: 60, r: 30, t: 52, b: 50 },
    legend: { font: { color: THEME.muted, size: 11 }, bgcolor: 'rgba(0,0,0,0)' },
    hoverlabel: {
      bgcolor: THEME.card, bordercolor: THEME.border,
      font: { color: THEME.text, family: "'DM Sans', system-ui, sans-serif", size: 12 }
    }
  }, extra || {});
}

var plotlyConfig = { responsive: true, displayModeBar: false };

// --- Staggered fade-in ---
function applyFadeIn() {
  const targets = document.querySelectorAll('.card, .chart-box, .analysis-box, .two-worlds, .timeline');
  targets.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.animationDelay = `${i * 60}ms`;
  });
}

// --- Page init ---
function initPage(pageId) {
  // Google Fonts preconnect
  const preconnect = document.createElement('link');
  preconnect.rel = 'preconnect';
  preconnect.href = 'https://fonts.googleapis.com';
  document.head.appendChild(preconnect);
  const preconnect2 = document.createElement('link');
  preconnect2.rel = 'preconnect';
  preconnect2.href = 'https://fonts.gstatic.com';
  preconnect2.crossOrigin = 'anonymous';
  document.head.appendChild(preconnect2);

  // Inject CSS
  const style = document.createElement('style');
  style.textContent = getCommonCSS();
  document.head.appendChild(style);

  // Inject nav
  document.body.insertAdjacentHTML('afterbegin', createNavHTML(pageId));

  // Inject footer after DOM is fully parsed
  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', createFooterHTML());
    fillFooterPrices();
  });

  // Apply fade-in after DOM settles
  requestAnimationFrame(() => {
    requestAnimationFrame(applyFadeIn);
  });
}
