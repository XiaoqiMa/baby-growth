'use strict';

// Static design models. All child, measurement and household data below are fictional.
const theme = 'journal';
const themes = {
  journal: {label: '家庭日记', title: '今天，也有小小的进步。', subtitle: '从第一次翻身，到迈出第一步。重要的日子和细微的成长，都值得好好记下。'}
};
const childAge = JIABAO.ageOn(new Date().toISOString().slice(0,10));
const sources = [
  ['V1','国家疾控局、国家卫健委','国家免疫规划疫苗儿童免疫程序及说明通知','2026 年版 · 通知 2026-06-17，发布 2026-07-03','已读取通知正文','https://www.ndcpa.gov.cn/jbkzzx/c100014/common/content/content_2073005020766703616.html'],
  ['V2','国家疾控局','2026 年免疫程序解读问答','2026 年版','已读取解读正文','https://www.ndcpa.gov.cn/jbkzzx/c100013/common/content/content_2073002930292035584.html'],
  ['V3','国家疾控局、国家卫健委','2026 年免疫程序正式附件','2026 年 6 月 · PDF 21 页','已读取程序与疫苗使用说明、早产段落；未实现自动个体补种','https://www.ndcpa.gov.cn/jbkzzx/c100014/2073005020766703616/BXZA3kH5.pdf'],
  ['N1','国家卫健委','婴幼儿营养喂养评估服务指南（试行）','2025 年发布','HTTP 412，正文待核验','https://www.nhc.gov.cn/fys/c100078/202502/19903ff647694f3a85ed6fe332380b34.shtml'],
  ['N2','国家卫健委','婴幼儿辅食添加营养指南','WS/T 678—2020 · PDF 8 页','已提取正文并核对起始月龄与分龄频次','https://www.nhc.gov.cn/fzs/c100048/202005/69a4ae35ff314ebbb34d281196a6dc87/files/1733125339160_47351.pdf'],
  ['N3','国家卫健委','托育机构婴幼儿喂养与营养指南','2021 年版 · 公开页 2022 年','HTTP 412，正文待核验','https://www.nhc.gov.cn/wjw/c100175/202201/898446ec1cea49358b6fdf3ab8d2260e.shtml'],
  ['G1','世界卫生组织 WHO','Child Growth Standards','WHO 2006 · 0～60 完成月龄','入口与逐月中位数已读取；个体百分位计算尚未实现','https://www.who.int/tools/child-growth-standards/'],
  ['G2','世界卫生组织 WHO','Growth reference data for 5–19 years','WHO 2007 · 61～228 月龄','已读取适用区间说明','https://www.who.int/toolkits/growth-reference-data-for-5to19-years'],
  ['G3','世界卫生组织 WHO','Child growth standards 问答','2025-02-12','已读取正文','https://www.who.int/news-room/questions-and-answers/item/child-growth-standards'],
  ['D1','美国 CDC','Developmental Milestones','2～60 月龄指定节点，版本待正文核验','HTTP 403，正文待核验','https://www.cdc.gov/act-early/milestones/index.html'],
  ['D2','美国 CDC','Key Points about Developmental Milestone Checklists','观察清单说明，版本待正文核验','HTTP 403，正文待核验','https://www.cdc.gov/act-early/milestones/key-points.html'],
  ['D3','美国 CDC','2 Month Online Milestone Checklist','2 月龄观察清单，版本待正文核验','HTTP 403，正文待核验','https://www.cdc.gov/act-early/digital-online-checklist/2-months.html'],
  ['T1','美国儿科学会 AAP / HealthyChildren','Baby’s First Tooth','当前公开资料，版本待正文复核','入口首次可访问，后续请求被限制；正文待复核','https://www.healthychildren.org/English/ages-stages/baby/teething-tooth-care/Pages/Babys-First-Tooth-Facts-Parents-Should-Know.aspx'],
  ['T2','美国 HRSA','Oral Health for Young Children','当前公开资料','HTTP 403，正文待核验','https://www.hrsa.gov/oral-health/young-children'],
  ['S1','美国 CDC','Providing Care for Babies to Sleep Safely','当前公开资料','HTTP 403，正文待核验','https://www.cdc.gov/sudden-infant-death/sleep-safely/'],
  ['E1','国家卫健委','0～6 岁儿童眼保健及视力检查服务规范（试行）','2021 年 6 月','HTTP 412，正文待核验','https://www.nhc.gov.cn/fys/c100078/202106/eab0d16758a545bb88c2dc84734ae6ee.shtml'],
  ['E2','教育部、国家卫健委、国家疾控局','科学保护儿童远视储备量通知','2025 年 10 月发文，11 月公开','已读取正文','https://www.moe.gov.cn/srcsite/A17/moe_943/s3285/202511/t20251107_1419599.html']
];
const guide = window.JIABAO_GUIDE;
if (guide) sources.push(...guide.extraSources);
const iconPaths = {
  home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  sprout:'<path d="M12 21v-9M12 14C4 14 3 7 3 4c6 0 9 3 9 10ZM12 11c0-6 4-8 9-8 0 6-3 9-9 9"/>',
  list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h6"/>',
  chart:'<path d="M4 3v17h17M7 14l4-4 4 2 5-7"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  spoon:'<ellipse cx="7" cy="6" rx="3" ry="4"/><path d="M7 10v11M16 2v8h4M20 2v19M18 2v8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3M14 15h3"/>',
  tooth:'<path d="M12 5C7 1 3 4 4 9c1 5 2 12 5 12 2 0 1-7 3-7s1 7 3 7c3 0 4-7 5-12 1-5-3-8-8-4Z"/>',
  heart:'<path d="M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z"/>',
  book:'<path d="M12 5v16M12 5C8 2 3 3 3 3v16s5-1 9 2c4-3 9-2 9-2V3s-5-1-9 2Z"/>',
  moon:'<path d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z"/>',
  vaccine:'<path d="m14 3 7 7M17 6l-9 9-3-3 9-9M5 12l-2 2 7 7 2-2M6 18l-4 4M12 9l3 3"/>',
  bottle:'<path d="M9 2h6v4H9zM8 6h8l2 4v10H6V10zM13 11h5M13 15h5"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  school:'<path d="M3 21V10l9-7 9 7v11H3ZM9 21v-7h6v7M7 10h2M15 10h2"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.sprout}</svg>`;
const logoHero = '<div class="hero-art hero-logo logo-frame"><img src="assets/jiabao-logo.jpg" alt="双手托住新芽，陪伴成长"></div>';
const art = `<svg class="hero-art" viewBox="0 0 220 190" aria-hidden="true"><circle class="bubble" cx="126" cy="81" r="66"/><circle class="bubble" cx="31" cy="44" r="12"/><circle class="bubble" cx="198" cy="143" r="8"/><path class="stem" d="M123 150V62M122 114 84 84M123 90l38-29"/><path class="petal" d="M123 110C75 111 65 79 67 58c38 0 55 20 56 52Z"/><path class="petal" d="M123 88c2-39 29-49 56-48-1 33-20 50-56 48Z"/><path class="petal" d="M124 66c-27-19-24-45-13-59 25 17 28 40 13 59Z"/><path class="pot" d="M90 144h65l-9 38h-47Z"/><rect class="pot" x="84" y="137" width="77" height="13" rx="5"/><path d="M43 132c-9-24-29-20-24-5 5 15 24 24 24 24s20-9 24-24c5-15-15-19-24 5Z" fill="var(--accent)" opacity=".45"/><circle cx="185" cy="21" r="3" fill="var(--primary)" opacity=".55"/></svg>`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const ref = id => {
  const s = sources.find(item => item[0] === id);
  return `<a class="source-ref" href="${s[5]}" target="_blank" rel="noopener noreferrer">${esc(s[1])} · ${esc(s[2])}</a>`;
};
const routeParts=location.hash.slice(1).split('?');
let currentView = ['home','timeline','checklist','growth','records','vaccines','tips','sources','family','allmonths'].includes(routeParts[0]) ? routeParts[0] : document.body.dataset.review==='all'?'allmonths':'home';
const initialMonth=new URLSearchParams(routeParts[1]||'').get('month');
let selectedStage = initialMonth!==null&&Number.isInteger(Number(initialMonth))&&Number(initialMonth)>=0&&Number(initialMonth)<84?Number(initialMonth):Math.min(childAge.whole,83);
let tipCategory = '推荐';
let tipQuery = '';
const navigation = [['home','home','今天'],['timeline','sprout','成长'],['checklist','list','清单'],['records','chart','记录'],['family','user','我的']];

function chart(big = false) {
  return `<svg class="${big ? 'big-chart' : 'tiny-chart'}" viewBox="0 0 640 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="生长曲线版式示意，参考线为占位，并非真实 WHO 百分位数据">
    <path d="M50 35H610M50 90H610M50 145H610M50 200H610" stroke="var(--border)" stroke-width="1"/>
    <path d="M50 175C160 100 270 89 365 77S520 45 610 37M50 207C170 160 270 128 365 111S520 83 610 69M50 230C170 189 270 160 365 145S520 126 610 107" stroke="var(--primary)" fill="none" stroke-width="2" opacity=".2"/>
    <path d="M50 199C130 164 180 151 236 137S345 116 425 103" stroke="var(--primary)" fill="none" stroke-width="3"/>
    <circle cx="50" cy="199" r="5" fill="var(--primary)"/><circle cx="180" cy="151" r="5" fill="var(--primary)"/><circle cx="300" cy="122" r="5" fill="var(--primary)"/><circle cx="425" cy="103" r="6" fill="var(--primary)"/>
    <g fill="var(--muted)" font-size="12" font-family="sans-serif"><text x="42" y="252">出生</text><text x="167" y="252">2 月</text><text x="287" y="252">4 月</text><text x="412" y="252">6 月</text><text x="590" y="252">1 岁</text></g>
  </svg>`;
}

function heading(title, description, action = '') {
  return `<div class="page-heading"><div><p class="eyebrow">${themes[theme].label}</p><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
}

function home() {
  const overview = theme === 'health' ? `<div class="health-overview"><div class="card"><p>当前月龄</p><strong>6 个月</strong><small>又过了 12 天</small></div><div class="card"><p>最新体重</p><strong>7.2 <small>kg</small></strong><small>虚构测量示例</small></div><div class="card"><p>最近安排</p><strong>儿童保健</strong><small>家庭计划示例</small></div><div class="card"><p>接种计划</p><strong>2026 版</strong><small>门诊日期优先</small></div></div>` : '';
  const journal = theme === 'journal' ? `<div class="journal-band"><span class="icon">${icon('heart')}</span><div><h3>属于我们的小瞬间</h3><p>今天伸手摸了摸小勺子。新的世界，一点一点认识。<span class="source-status"> · 虚构日记</span></p></div></div>` : '';
  return `${heading('早上好，家宝的家人', '2026 年 11 月 26 日 · 一起照顾，也照顾好自己', '<button class="btn secondary" data-record="成长瞬间">'+icon('plus')+'记一笔</button>')}
    <section class="hero"><div><div class="hero-label">家宝 · 6 个月 12 天</div><h1>${themes[theme].title}</h1><p>${themes[theme].subtitle}</p><div class="hero-footer"><button class="btn" data-detail="6">查看这个月</button><span class="pill">下一站 · 7 月龄</span><span class="pill">宝宝资料为虚构示例</span></div></div>${theme==='journal'?logoHero:art}</section>${overview}${journal}
    <div class="layout"><div class="left-stack">
      <section class="card"><div class="card-heading"><div><h2>这个月，先关注这三件事</h2><p>不用一次做好所有事，先从眼前的一步开始。</p></div></div><div class="topic-list">
        <button class="topic" data-content="feeding"><span class="icon">${icon('spoon')}</span><h3>开始探索辅食</h3><p>继续奶类喂养，了解富铁食物和适合能力的质地。</p><small>喂养指南 · 可查看原始来源</small></button>
        <button class="topic" data-content="development"><span class="icon">${icon('sprout')}</span><h3>观察新的小本领</h3><p>在日常游戏里留意互动、手部探索和身体活动。</p><small>观察与陪伴 · 不是发育评分</small></button>
        <button class="topic" data-content="vaccines"><span class="icon">${icon('vaccine')}</span><h3>安排接种与儿保</h3><p>结合既往记录，向接种门诊确认本月安排。</p><small>国家免疫规划 · 2026 年版</small></button>
      </div></section>
      <div class="shortcut-grid"><button class="shortcut" data-content="feeding">${icon('spoon')}喂养与辅食</button><button class="shortcut" data-view="growth">${icon('chart')}身高体重</button><button class="shortcut" data-content="vaccines">${icon('vaccine')}疫苗计划</button><button class="shortcut" data-content="teeth">${icon('tooth')}牙齿与口腔</button></div>
      <section class="card"><div class="card-heading"><div><h2>家宝自己的成长</h2><p>最近测量 · 11 月 24 日 · 虚构数据</p></div><button class="text-btn" data-view="growth">查看记录</button></div><div class="growth-summary"><div class="measure"><p>体重</p><b>7.2 <small>kg</small></b><br><span>以测量记录观察变化</span></div><div class="measure"><p>身长</p><b>67.2 <small>cm</small></b><br><span>本次记录为卧位身长</span></div><div class="measure"><p>头围</p><b>42.3 <small>cm</small></b><br><span>记录日期与方法一起保留</span></div></div>${chart()}<div class="chart-label">曲线版式示意 · 浅色线为占位，不是真实 WHO 百分位</div></section>
    </div><aside class="right-stack">
      <section class="card"><div class="card-heading"><h2>近期安排</h2>${icon('calendar')}</div><div class="task"><div class="task-date"><b>28</b>11 月</div><div><h3>儿童保健</h3><p>整理近期的喂养与生长记录</p><small>家庭计划示例</small></div></div><div class="task"><div class="task-date"><b>30</b>11 月</div><div><h3>确认接种安排</h3><p>带好既往接种记录</p><small>示例日期 · 以门诊安排为准</small></div></div><div class="task"><div class="task-date"><b>02</b>12 月</div><div><h3>清点辅食用品</h3><p>需要的先备好，其他以后再买</p></div></div></section>
      <section class="card"><div class="card-heading"><h2>随手记录</h2></div><div class="record-buttons"><button data-record="喂养">${icon('bottle')}喂养</button><button data-record="睡眠">${icon('moon')}睡眠</button><button data-record="测量">${icon('chart')}测量</button><button data-record="成长瞬间">${icon('heart')}成长</button></div></section>
      <section class="card note-card"><h3>下个月，提前一点点</h3><p>随着探索范围变大，检查家中的小物件与活动空间。用品按实际需要准备。</p><button class="text-btn" data-view="checklist">打开准备清单</button></section>
    </aside></div>
    <div class="below-grid"><section class="card"><div class="card-heading"><h2>从出生，一直陪到入学</h2></div><p class="section-intro">每个月的照护、检查与准备，都有自己的位置。</p><div class="age-strip"><button class="age-btn" data-detail="0">新生儿</button><button class="age-btn selected" data-detail="6">6 月龄</button><button class="age-btn" data-detail="12">1 岁</button><button class="age-btn" data-detail="36">入园</button><button class="age-btn" data-detail="72">入学</button></div><button class="text-btn" data-view="timeline">浏览全部成长阶段</button></section><section class="card"><div class="card-heading"><h2>今天的一点小知识</h2></div><div class="article"><span class="article-art icon">${icon('book')}</span><div><h3>辅食，要从长牙以后开始吗？</h3><p>辅食时间与食物质地，需要结合月龄、健康与进食能力。</p><button class="text-btn" data-content="feeding">阅读来源与说明</button></div></div></section></div>`;
}

function latestMeasurement() {
  const data = JIABAO.load();
  return data.measurements.slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1) || null;
}
function addMonthsDate(months) {
  const [year,month,day]=JIABAO.PROFILE.birthDate.split('-').map(Number);
  const date=new Date(year,month-1+months,1);
  const last=new Date(date.getFullYear(),date.getMonth()+1,0).getDate();
  date.setDate(Math.min(day,last));
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function vaccineGroupsAt(age) {
  const group=[];
  (guide.vaccineNodes[age]||[]).forEach((text,index)=>group.push({id:`nip-${age}-${index}`,kind:'必打',text,source:['V3']}));
  (guide.optionalNodes[age]||[]).forEach((text,index)=>group.push({
    id:`opt-${age}-${index}`,
    kind:[2,3,4,18].includes(age)&&/五联|Hib|甲肝灭活/.test(text)?'可选替代':'可选',
    text,
    source:/流感/.test(text)?['V4']:/13价/.test(text)?['V7','V8']:/水痘/.test(text)?['V6']:['V8']
  }));
  return group;
}
function nextVaccineStage(age) {
  return Object.keys({...guide.vaccineNodes,...guide.optionalNodes}).map(Number).filter(n=>n>age).sort((a,b)=>a-b).find(n=>vaccineGroupsAt(n).length);
}
function nextVaccineSummary(age) {
  const next=nextVaccineStage(age);
  if(next===undefined)return '持续核对已完成剂次';
  const group=vaccineGroupsAt(next);
  return `满${guide.label(next)}：${group.map(item=>item.text.split('：')[0]).join('、')}`;
}
function conciseHome() {
  const data = JIABAO.load();
  const latest = latestMeasurement();
  const result = latest ? JIABAO.measure(latest) : null;
  const m = guide.months[Math.min(childAge.whole,83)];
  const vaccine = m.vaccination.startsWith('本月没有') ? nextVaccineSummary(m.age) : m.vaccination.split('。')[0];
  const growthText = result && !result.unavailable
    ? `<button class="metric-card warm" data-view="growth"><span>最近测量</span><strong>${latest.weight.toFixed(1)} kg</strong><small>体重 ${result.weight.percentile.toFixed(0)}% · ${latest.date}</small></button>`
    : `<button class="metric-card warm" data-record="测量"><span>成长记录</span><strong>记第一条</strong><small>自动计算男宝宝百分位</small></button>`;
  return `${heading(`你好，${JIABAO.PROFILE.name}`, `${JIABAO.PROFILE.birthDate}出生 · 男宝宝 · 今天${childAge.label}`, '<button class="btn round" data-record="测量">'+icon('plus')+'记测量</button>')}
  <section class="home-hero">
    <div class="home-hero-copy"><span class="eyebrow">${childAge.whole===0?'出生与满月':childAge.whole+'月龄'}重点 · 当前阶段</span><h1>${esc(m.title)}</h1><p>${esc(m.development.split('。')[0])}。</p><div class="hero-actions"><button class="btn" data-view="timeline">看本月重点</button><button class="btn secondary" data-view="checklist">准备清单</button></div></div>
    <div class="home-illustration">${ageIllustration(childAge.whole)}</div>
  </section>
  <section class="focus-strip">
    <button class="focus-tile" data-view="vaccines"><span class="tile-icon">${icon('vaccine')}</span><b>疫苗</b><small>${esc(vaccine)}</small></button>
    <button class="focus-tile" data-view="timeline"><span class="tile-icon">${icon('tooth')}</span><b>牙齿</b><small>${esc(teethFocus(childAge.whole))}</small></button>
    <button class="focus-tile" data-view="timeline"><span class="tile-icon">${icon('sprout')}</span><b>动作与交流</b><small>${esc(movementFocus(childAge.whole))}</small></button>
    ${growthText}
  </section>
  <div class="home-grid">
    <section class="card visual-card"><div class="card-heading"><div><h2>家宝的成长册</h2><p>真实记录保存在这台设备</p></div><button class="text-btn" data-view="growth">查看全部</button></div><div class="story-row"><div class="story-art">${recordArt()}</div><div><h3>${latest?'最近一次成长记录':'还没有测量记录'}</h3><p>${latest?`${latest.date} · ${latest.weight.toFixed(1)} kg · ${latest.height.toFixed(1)} cm`:'添加体重和身长/身高，自动计算WHO百分位。'}</p><button class="text-btn" data-record="测量">${latest?'记录新的测量':'现在记录'}</button></div></div></section>
    <section class="card"><div class="card-heading"><h2>最近安排</h2><span class="pill">${esc(m.label)}</span></div><ul class="short-list"><li><b>疫苗</b><span>${esc(vaccine)}</span></li><li><b>儿保</b><span>${esc(m.check.split('；')[0])}</span></li><li><b>家里</b><span>${esc(m.care.split('；')[0])}</span></li></ul><button class="btn full secondary" data-view="timeline">查看完整本月计划</button></section>
  </div>
  <section class="tips-preview"><div class="card-heading"><div><h3>这个月的小妙招</h3><p>奶量、辅食、夜醒、长牙和生病，短句先看重点。</p></div><button class="text-btn" data-view="tips">更多妙招</button></div><div class="tip-preview-grid">${homeTips().map(tip=>`<button class="tip-preview-card" data-tip="${tip.id}"><span>${icon(tip.icon)}</span><b>${esc(tip.title)}</b><small>${esc(tip.summary)}</small></button>`).join('')}</div></section>
  <section class="journal-band"><span class="icon">${icon('heart')}</span><div><h3>今天的小瞬间</h3><p>第一次尝试、一次拥抱、一个新词，都值得记下来。</p></div><button class="btn secondary" data-record="成长">写一条</button></section>`;
}
function homeTips() {
  return JIABAO_TIPS.filter(tip=>childAge.whole>=tip.min&&childAge.whole<=tip.max).slice(0,3);
}
function tipCard(tip) {
  return `<details class="tip-card"><summary><span class="tip-icon">${icon(tip.icon)}</span><span><b>${esc(tip.title)}</b><small>${esc(tip.summary)}</small></span><em>${esc(tip.category)}</em></summary><div class="tip-body">${tip.details.map(text=>`<p>${esc(text)}</p>`).join('')}<div class="inline-sources">${tip.sources.map(id=>ref(id)).join(' · ')}</div><button class="btn secondary" data-add-task="${esc(tip.action)}" data-task-due="">+ ${esc(tip.action)}</button></div></details>`;
}
function tasksPanel() {
  const tasks=JIABAO.load().tasks;
  if(!tasks.length)return '<p class="empty-text">把上面感兴趣的建议加入待办，就会出现在这里。</p>';
  return `<div class="task-list">${tasks.slice().reverse().map(task=>`<label class="task-check ${task.done?'done':''}"><input type="checkbox" data-toggle-task="${task.id}" ${task.done?'checked':''}><span>${esc(task.title)}</span><small>${task.done?'已完成':'待完成'}</small></label>`).join('')}</div>`;
}
function tipsView() {
  const categories=['推荐','喂养','睡眠','牙齿','健康','安全','互动'];
  const relevant=JIABAO_TIPS.filter(tip=>{
    const inAge=childAge.whole>=tip.min&&childAge.whole<=tip.max;
    const inCategory=tipCategory==='推荐'?inAge:tip.category===tipCategory;
    const inQuery=!tipQuery||`${tip.title}${tip.summary}${tip.details.join('')}`.includes(tipQuery);
    return inCategory&&inQuery;
  });
  return `${heading('育儿小妙招', '先看一句重点，点开再看怎么做', '<button class="btn secondary" data-view="timeline">回本月计划</button>')}<section class="tips-hero"><div><span class="eyebrow">家宝目前 · ${childAge.label}</span><h2>吃、睡、长牙、生病，都整理成好用的小卡片</h2><p>先给可以马上做的建议；涉及药物、就医和个体情况时，以专业意见为准。</p></div>${ageIllustration(childAge.whole)}</section><div class="tip-tools"><div class="month-picker">${categories.map(category=>`<button class="age-btn ${tipCategory===category?'selected':''}" data-tip-category="${category}">${category}</button>`).join('')}</div><label class="tip-search"><span>搜索</span><input id="tip-search" type="search" value="${esc(tipQuery)}" placeholder="例如：奶量、夜醒、出牙、发热"></label></div><div class="tips-layout"><section class="tip-list">${relevant.length?relevant.map(tipCard).join(''):'<div class="card empty-text">没有找到相关内容，换个关键词试试。</div>'}</section><aside class="card task-panel"><div class="card-heading"><h2>我的待办</h2><span class="pill">${JIABAO.load().tasks.filter(t=>!t.done).length} 项</span></div>${tasksPanel()}</aside></div>`;
}
function movementFocus(age) {
  if(age<2)return '抬头与头颈控制';
  if(age<4)return '看人脸、伸手、尝试翻身';
  if(age<6)return '翻身、抓握、坐姿准备';
  if(age<9)return '坐稳、爬行或移动';
  if(age<12)return '扶站、移动、可能迈步';
  if(age<15)return '行走与蹲起尝试';
  if(age<24)return '走得稳、跑跳探索';
  if(age<36)return '跑跳、攀爬、自己穿脱';
  if(age<60)return '平衡、球类与精细动作';
  return '运动、整理与学校生活技能';
}
function teethFocus(age) {
  if(age<4)return '多数还没长牙，正常清洁';
  if(age<6)return '个别开始萌牙，留意口水';
  if(age<9)return '常见第一颗乳牙出现';
  if(age<12)return '前牙陆续萌出，开始刷牙';
  if(age<24)return '磨牙与犬牙陆续长出';
  if(age<36)return '乳牙列通常逐渐完整';
  if(age<66)return '保护乳牙、预防龋齿';
  return '约6岁开始换牙与恒磨牙';
}
function ageIllustration(age) {
  if(age<12)return `<svg viewBox="0 0 300 260" aria-label="宝宝在地垫上探索"><circle cx="190" cy="62" r="38" fill="#f3ba72"/><path d="M45 207c42-22 73-17 103 3 27 18 64 19 104-8v55H45z" fill="#eec7a9"/><circle cx="142" cy="137" r="33" fill="#e9aa82"/><path d="M112 129c5-37 53-45 66-7 7 20-5 42-24 48-20 6-43-11-42-41z" fill="#f0b38d"/><path d="M124 142c7 9 20 13 29 8" fill="none" stroke="#784c3a" stroke-width="3" stroke-linecap="round"/><path d="M105 171c-25 4-36 22-27 36h75c8-12-5-29-25-34" fill="#b86a4d"/><path d="M156 176l31 18M164 194l-15 27" stroke="#805543" stroke-width="16" stroke-linecap="round"/><rect x="193" y="163" width="37" height="37" rx="7" fill="#8ca984" transform="rotate(18 211 181)"/></svg>`;
  if(age<36)return `<svg viewBox="0 0 300 260" aria-label="幼儿探索积木"><circle cx="240" cy="50" r="28" fill="#f3ba72"/><path d="M23 208h252v49H23z" fill="#efc6ad"/><circle cx="132" cy="116" r="32" fill="#e9aa82"/><path d="M101 112c2-34 44-43 61-12 10 19 2 41-18 49-21 8-45-8-43-37z" fill="#704b3c"/><path d="M121 120c8 7 19 9 27 5" fill="none" stroke="#704b3c" stroke-width="3"/><path d="M99 154c-25 6-32 31-13 37h63c15-16-5-34-19-36" fill="#f2b48f"/><path d="M113 191l-4 34M156 191l5 34" stroke="#805543" stroke-width="14" stroke-linecap="round"/><rect x="177" y="146" width="43" height="43" rx="7" fill="#88a680"/><rect x="217" y="169" width="37" height="37" rx="7" fill="#e8a45f"/></svg>`;
  return `<svg viewBox="0 0 300 260" aria-label="孩子带着书包向前走"><circle cx="236" cy="48" r="29" fill="#f3ba72"/><path d="M15 213h270v48H15z" fill="#efc6ad"/><circle cx="130" cy="94" r="29" fill="#e9aa82"/><path d="M102 91c4-29 41-35 55-8 9 17-1 36-18 42-18 6-37-7-37-34z" fill="#704b3c"/><path d="M111 101c6 7 17 8 25 4" fill="none" stroke="#704b3c" stroke-width="3"/><path d="M104 129h54l16 74H87z" fill="#b66b4e"/><path d="M102 194l-10 43M157 194l11 43" stroke="#6a5148" stroke-width="13" stroke-linecap="round"/><rect x="174" y="129" width="46" height="56" rx="10" fill="#8ba889"/><path d="M182 138h30" stroke="#f7eee6" stroke-width="5"/></svg>`;
}
function recordArt() {
  return `<svg viewBox="0 0 160 120" aria-label="成长记录卡片"><rect x="10" y="16" width="140" height="91" rx="17" fill="#f4ddce"/><circle cx="55" cy="58" r="22" fill="#f0b78f"/><path d="M51 46c16-3 25 7 21 20-4 10-17 14-27 5-10-10-7-23 6-25z" fill="#714d3d"/><path d="M98 42h37M98 55h27M98 68h32M98 81h20" stroke="#fffaf6" stroke-width="6" stroke-linecap="round"/></svg>`;
}

const stages = [
  [0,'新生儿','回家的第一段日子','喂养与排泄、安全睡眠、出院复查和照护人支持。','出生 ～ 满月'],
  [6,'6 月龄','新的味道，新的探索','辅食准备、互动观察、儿保与接种安排。','当前示例阶段'],
  [12,'1 岁','开始参与家庭生活','共餐、语言互动、安全探索与周岁儿保。','12 月龄'],
  [24,'2 岁','自己的想法多起来','情绪回应、生活规则、如厕准备与观察。','24 月龄'],
  [36,'3 岁 · 入园','慢慢走进小小的集体','表达需要、生活自理、分离与入园适应。','地区和入园日期可调整'],
  [48,'4～5 岁','一起游戏，一起生活','同伴互动、口腔、视听习惯与安全求助。','48～59 月龄'],
  [60,'5～6 岁','为新的生活做准备','作息、整理物品、换牙、入学材料与情绪准备。','60～71 月龄'],
  [72,'6～7 岁 · 入学','第一次背上书包','接送安全、学校适应、求助与恒牙护理。','72～83 月龄']
];
function timeline() {
  const group = selectedStage<12?0:Math.floor(selectedStage/12)*12;
  return `${heading('每月重点', '只看关键变化，详情按需展开', '<a class="btn secondary" href="content-review.html">全部内容</a>')}<div class="month-picker" aria-label="选择年龄">${[0,12,24,36,48,60,72].map(n=>`<button class="age-btn ${group===n?'selected':''}" data-select-stage="${n}">${n===0?'0～1岁':n/12+'～'+(n/12+1)+'岁'}</button>`).join('')}</div><div class="month-picker month-list">${guide.months.filter(m=>m.age>=group&&m.age<group+12).map(m=>`<button class="age-btn ${selectedStage===m.age?'selected':''}" data-select-stage="${m.age}">${m.age===0?'出生':m.age===12?'1岁':m.age%12===0?(m.age/12)+'岁':(m.age%12)+'月'}${m.age===childAge.whole?' · 当前':''}</button>`).join('')}</div>${monthCard(guide.months[selectedStage])}`;
}

function shortText(text, length=36) {
  const first = text.split('。')[0];
  return first.length > length ? first.slice(0,length) + '…' : first;
}
function monthCard(m) {
  const ownV= vaccineGroupsAt(m.age);
  const next=nextVaccineStage(m.age);
  const nextV=next===undefined?[]:vaccineGroupsAt(next);
  const vax = ownV.length ? ownV.map(item=>item.text.split('：')[0]).join('、') : (nextV.length?`下一阶段 ${guide.label(next)}：${nextV.map(item=>item.text.split('：')[0]).join('、')}`:'持续核对已完成剂次');
  const visual = ageIllustration(m.age);
  return `<article class="month-card"><section class="month-card-hero"><div><span class="eyebrow">${esc(m.label)}${m.age===childAge.whole?' · 家宝现在':''}</span><h2>${esc(m.title)}</h2><p>${esc(shortText(m.development,50))}</p></div><div class="month-illustration">${visual}</div></section>
    <section class="month-focus-grid">
      <button class="focus-card coral vaccine-link" data-view="vaccines"><span class="tile-icon">${icon('vaccine')}</span><h3>疫苗计划</h3><p>${esc(vax)}</p><small>${esc(nextVaccineSummary(m.age))}<br>点击记录接种状态</small></button>
      <div class="focus-card sage"><span class="tile-icon">${icon('tooth')}</span><h3>牙齿与口腔</h3><p>${esc(teethFocus(m.age))}</p><small>首颗牙多在6～12月出现，顺序有个体差异。</small></div>
      <div class="focus-card sand"><span class="tile-icon">${icon('sprout')}</span><h3>动作发展</h3><p>${esc(movementFocus(m.age))}</p><small>提供安全空间，按孩子自己的节奏探索。</small></div>
      <div class="focus-card peach"><span class="tile-icon">${icon('heart')}</span><h3>本月照护</h3><p>${esc(shortText(m.care,36))}</p><small>${esc(shortText(m.activity,34))}</small></div>
      <button class="focus-card feed-link" data-view="records"><span class="tile-icon">${icon('spoon')}</span><h3>喂养计划</h3><p>${esc(shortText(m.feeding,42))}</p><small>点击记录今天的喂养</small></button>
      <button class="focus-card sleep-link" data-view="records"><span class="tile-icon">${icon('moon')}</span><h3>睡眠与互动</h3><p>${esc(shortText(m.sleep,42))}</p><small>看睡前照顾，也可以记录睡眠</small></button>
    </section>
    <details class="month-detail"><summary>查看完整本月内容 <span>疫苗详情 · 喂养 · 生长 · 发育 · 安全 · 准备</span></summary>
      <div class="detail-stack">
        ${detailRow('疫苗与补种',m.vaccination,m.citations.vaccination,m.upcoming)}
        ${detailRow('儿保安排',m.check,m.citations.check)}
        ${detailRow('喂养重点',m.feeding,m.citations.feeding)}
        ${detailRow('发育观察',m.development,m.citations.development,`${movementFocus(m.age)}；语言交流按日常互动记录，不用单次表现判断发育。`)}
        ${detailRow('牙齿护理',m.teeth,m.citations.teeth)}
        ${detailRow('睡眠安全',m.sleep,m.citations.sleep)}
        ${detailRow('安全与准备',`${m.care} ${m.preparation}`)}
        ${detailRow('亲子活动',m.activity)}
        ${detailRow('需要关注',m.concern,m.citations.urgent,m.urgent)}
      </div>
    </details>
    <section class="month-growth-line"><span>男宝宝参考（${m.growth.standard}）</span><b>${m.growth.boy.height.toFixed(1)} cm</b><b>${m.growth.boy.weight.toFixed(1)} kg</b><small>满月龄中位数，不是达标线</small><button class="text-btn" data-view="growth">查看家宝记录</button><div class="month-nav"><button data-month-step="-1" ${m.age===0?'disabled':''}>‹ 上个月</button><button data-month-step="1" ${m.age===83?'disabled':''}>下个月 ›</button></div></section>
  </article>`;
}
function detailRow(title,text,sourceIds=[],extra='') {
  return `<section class="detail-row"><h3>${title}</h3>${extra?`<p class="detail-highlight">${esc(extra)}</p>`:''}<p>${esc(text)}</p>${sourceIds.length?`<div class="inline-sources">${sourceIds.map(id=>ref(id)).join(' · ')}</div>`:''}</section>`;
}

function monthBlock(id,title,text,sourceIds=[],extra='') {
  return `<section class="month-section" id="${id}"><h3>${title}</h3><p>${esc(text)}</p>${extra}${sourceIds.length?`<div class="inline-sources">依据：${sourceIds.map(key=>ref(key)).join(' · ')}</div>`:''}</section>`;
}
function monthArticle(m, full=false) {
  const g=m.growth;
  const table=`<div class="table-scroll"><table class="data-table"><thead><tr><th>男宝宝参考</th><th>${g.posture}中位数</th><th>体重中位数</th></tr></thead><tbody><tr><td>${g.standard}</td><td>${g.boy.height.toFixed(1)} cm</td><td>${g.boy.weight.toFixed(1)} kg</td></tr></tbody></table></div>`;
  return `<article class="card month-article"><header class="month-head"><span class="eyebrow">${esc(m.label)} · ${m.age}月龄${m.age===6?' · 家宝当前示例':''}</span><h2>${esc(m.title)}</h2><p>内容评审稿 · 不以家庭活动主题作为发育必须达标时间</p></header><div class="month-contents">${['疫苗','儿保','喂养','生长','发育','牙齿','睡眠','安全','准备','活动','关注'].map((title,i)=>`<a href="#month-${m.age}-${i}">${title}</a>`).join('')}</div>
  ${monthBlock('month-'+m.age+'-0','本月打什么疫苗',m.vaccination,m.citations.vaccination,`<p class="upcoming">${esc(m.upcoming)}</p><details class="optional-details"${full?' open':''}><summary>非免疫规划、流感与接种核对</summary><p>${esc(m.optional)}</p><div class="inline-sources">${m.citations.optional.map(key=>ref(key)).join(' · ')}</div><p>携带真实产品与接种日期，接种前说明健康状态、既往严重反应和近期治疗；到龄不是逾期，遗漏记录也不是未接种。早产宝宝通常按实际年龄接种，乙肝和卡介苗特殊情况由门诊评估。接种后遵循门诊留观与处理建议，严重反应立即求助。</p></details>`)}
  ${monthBlock('month-'+m.age+'-1','本月体检与儿保',m.check,m.citations.check)}
  ${monthBlock('month-'+m.age+'-2','怎么吃：本月具体行动',m.feeding,m.citations.feeding)}
  ${monthBlock('month-'+m.age+'-3','身长/身高与体重参考',g.standard+' · '+g.note,g.sources,table)}
  ${monthBlock('month-'+m.age+'-4','发育与交流：可以观察什么',m.development,m.citations.development,'<p class="editorial-note">此月行动为原创家庭安排，依据来源中的回应性照护/生活准备原则。具体医学评估使用适用年龄节点，未逐月编造达标指标。</p>')}
  ${monthBlock('month-'+m.age+'-5','长牙与口腔清洁',m.teeth,m.citations.teeth)}
  ${monthBlock('month-'+m.age+'-6','睡眠与休息',m.sleep,m.citations.sleep)}
  ${monthBlock('month-'+m.age+'-7','照护与安全：家里要调整什么',m.care)}
  ${monthBlock('month-'+m.age+'-8','本月准备清单',m.preparation)}
  ${monthBlock('month-'+m.age+'-9','一起玩：本月亲子活动',m.activity,[],'<p class="editorial-note">原创活动建议：按能力与兴趣调整，可跳过，不是训练任务。</p>')}
  ${monthBlock('month-'+m.age+'-10','哪些变化需要关注',m.concern,m.citations.urgent,`<details class="urgent-details"${full?' open':''}><summary>本年龄的就医与紧急提示</summary><p>${esc(m.urgent)}</p></details>`)}
  <footer class="month-footer">${guide.version} · 内容待家庭review及专业复核。照护、安全和用品段落为原创整理，关键医学结论按所列来源核验；未采集到小红书笔记正文，不标作其笔记引用。</footer></article>`;
}
function fullReview() {
  const preparation=[...guide.prenatal,...guide.neonatal].map(item=>`<details class="review-month"><summary>${esc(item.label)} · ${esc(item.title)}</summary><div class="card"><ul>${item.items.map(text=>`<li>${esc(text)}</li>`).join('')}</ul><div class="inline-sources">${['V3','D4','H5'].map(id=>ref(id)).join(' · ')}</div></div></details>`).join('');
  return `${heading('完整年龄内容', '待产、新生儿周段、0～83月龄与满7岁过渡', '<button class="btn secondary" data-expand-all="true">展开全部内容</button>')}<section class="card review-intro"><h2>按年龄查全部内容</h2><p>每个月包含疫苗、儿保、喂养、生长、发育、牙齿、睡眠、安全、准备和活动。国家免疫规划采用2026年版，流感采用2026—2027指南，生长参考使用WHO数据。</p><button class="text-btn" data-view="sources">查看所有原始来源</button></section><h2 class="review-group">待产与新生儿阶段</h2>${preparation}<h2 class="review-group">逐月内容 · 84个月</h2><div class="review-jump">${[0,12,24,36,48,60,72].map(n=>`<a class="age-btn" href="#review-${n}">${n===0?'出生～1岁':n/12+'～'+(n/12+1)+'岁'}</a>`).join('')}</div>${guide.months.map(m=>`<details class="review-month" id="review-${m.age}" ${m.age===6?'open':''}><summary><strong>${esc(m.label)}</strong> · ${esc(m.title)}<span>${m.vaccination.startsWith('本月没有')?'无新增规划节点':'有规划疫苗节点'}</span></summary>${monthArticle(m,true)}</details>`).join('')}<section class="card" style="margin-top:24px"><h2>满7岁与后续过渡</h2><p>保留过去全部记录；入学按所在地区与实际日期安排。WHO2007男宝宝参考：身高中位数121.7 cm、体重中位数22.9 kg；不是达标线。接续已安排的眼科、牙科、补种和学校适应支持。</p>${['G10','G11','G12','G13','P1'].map(id=>ref(id)).join('<br>')}</section>`;
}

const checklistItems = [
  ['独立、安全的睡眠空间','平整坚实的睡眠表面，睡眠区不放松散软物。','基础准备 · 睡眠'],
  ['少量新生儿纸尿裤与换洗物品','小尺码先少量准备，按洗换频率和季节调整。','基础准备 · 换洗'],
  ['出生与接种资料收纳','医院清单、出生手续、接种建档和社区联系方式。','基础准备 · 资料'],
  ['适龄安全座椅','乘车家庭提前选择并确认正确安装。','按出行方式准备'],
  ['辅食餐具与进食空间','先了解能力与使用条件，按阶段准备小勺与合适餐具。','后续准备 · 辅食'],
  ['家庭照护分工','喂养、换洗、夜间休息与出院接送，提前商量。','基础准备 · 家庭'],
  ['入园生活用品','按园所实际清单准备，备用衣物、物品标记和交接资料。','后续准备 · 入园']
];
function checklist() {
  return `${heading('准备刚刚好，就很好', '基础必需、按情况准备、以后再买；让清单跟着家庭需要走。')}<div class="age-strip"><button class="age-btn selected" data-check-stage="待产与出生">待产与出生</button><button class="age-btn" data-check-stage="辅食准备">辅食准备</button><button class="age-btn" data-check-stage="入园入学">入园入学</button></div><section class="card"><div class="card-heading"><h2 id="check-title">家庭准备清单</h2><span class="pill">可勾选的静态样稿</span></div><div class="check-progress"><strong id="check-count">${checked.size} / ${checklistItems.length} 已准备</strong><div class="progress-track"><div id="check-fill" class="progress-fill" style="width:${checked.size/checklistItems.length*100}%"></div></div></div>${checklistItems.map((item,i)=>`<label class="check-row ${checked.has(i)?'checked':''}"><input type="checkbox" data-check="${i}" ${checked.has(i)?'checked':''}><div><h3>${item[0]}</h3><p>${item[1]}</p></div><small>${item[2]}</small></label>`).join('')}<p class="bottom-note">采购数量和适用性会在完整页面里展开。此处用于比较清单布局；重新打开页面恢复虚构示例状态。</p></section><section class="card note-card" style="margin-top:20px"><h3>清单里的安全睡眠信息从哪里来</h3><p>安全睡眠专题拟引用 CDC/AAP；该候选网页当前自动读取受限，正文需复核后发布。</p>${ref('S1')}</section>`;
}

let checkGroup = 'birth';
const checkGroups = {
  birth: ['睡眠空间','床垫与床单','纸尿裤试用装','换洗垫','连体衣','纱布巾','洗浴用品','指甲护理','体温计','喂养用品','安全座椅','出院资料','出生手续','社区访视','照护分工','夜间轮班','紧急联系人','家中防烟与洗手','访客安排','医院待产包'],
  feeding: ['小勺与软头餐具','易清洁餐椅','围兜','防滑碗杯','吸管/开口杯','食物研磨工具','富铁食物清单','新食材观察记录','食物过敏信息','喂养时间安排','家庭共餐位置','配方冲调与清洁','窒息风险物品收纳','饮水练习','医生特殊喂养计划','外出辅食工具'],
  mobility: ['地面活动垫','家具固定','插座保护','楼梯门','尖锐柜角','小物件收纳','药品与清洁剂上锁','门窗安全','防滑地面','户外推车','乘车座椅','活动鞋袜','低位玩具收纳','水桶及时清空','宠物隔离与看护','活动区成人视线覆盖'],
  toilet: ['稳固便盆','脚凳','易脱衣物','备用裤','手洗用品','如厕图画提示','照护人统一方式','外出如厕用品','排便疼痛记录','白天与夜间分开安排'],
  preschool: ['园所官方清单','体检与接种材料','备用衣物','姓名标记','喝水杯','午睡物品','过敏与药物信息','接送人和联系方式','分离沟通计划','家园沟通记录'],
  school: ['当地入学材料','书包','水杯','文具','雨具','学校作息表','早餐安排','视力与口腔记录','换牙护理用品','交通与接送方案','紧急联系人','药物与过敏交接']
};
function checklistLive() {
  const data=JIABAO.load();
  const ids=checkGroups[checkGroup];
  const done=ids.filter((_,i)=>data.checks.includes(checkGroup+'-'+i)).length;
  const labels={birth:'待产与出生',feeding:'喂养与辅食',mobility:'爬走与居家安全',toilet:'如厕与自理',preschool:'入园准备',school:'小学入学'};
  return `${heading('准备清单', '清单会保存在当前设备，可随时回来继续。')}<div class="month-picker">${Object.entries(labels).map(([key,label])=>`<button class="age-btn ${checkGroup===key?'selected':''}" data-check-group="${key}">${label}</button>`).join('')}</div><section class="card checklist-card"><div class="card-heading"><div><h2>${labels[checkGroup]}</h2><p>已完成 ${done} / ${ids.length}</p></div><button class="btn secondary" onclick="window.print()">打印</button></div><div class="progress-track"><div class="progress-fill" style="width:${done/ids.length*100}%"></div></div><div class="check-grid">${ids.map((label,i)=>{const id=checkGroup+'-'+i;return `<label class="check-tile ${data.checks.includes(id)?'done':''}"><input type="checkbox" data-live-check="${id}" ${data.checks.includes(id)?'checked':''}><span class="check-art">${icon(i%4===0?'moon':i%4===1?'bottle':i%4===2?'list':'heart')}</span><b>${label}</b><small>${data.checks.includes(id)?'已准备':'待准备'}</small></label>`}).join('')}</div></section>`;
}

function growth() {
  return `${heading('看家宝自己的变化', '数字连同测量日期和方法一起保留，读趋势之前先看数据。','<button class="btn" data-record="测量">'+icon('plus')+'添加测量</button>')}<section class="card"><div class="card-heading"><div><h2>体重 · 版式示意</h2><p>虚构宝宝 · 实际年龄 6 个月 12 天</p></div><span class="pill">尚未实现百分位计算</span></div><div class="metric-tabs"><button class="age-btn selected" data-metric="体重">体重</button><button class="age-btn" data-metric="身长 / 身高">身长 / 身高</button><button class="age-btn" data-metric="头围">头围</button></div>${chart(true)}<p class="chart-label">深色：个人示例记录的呈现方式。浅色：参考线占位，非真实 WHO 数据。正式页面将使用核验后的标准表。</p></section><section class="card" style="margin-top:22px"><div class="card-heading"><h2>测量记录</h2><span class="pill">全部为虚构示例</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>测量日期</th><th>阶段</th><th>体重</th><th>身长</th><th>方式</th></tr></thead><tbody><tr><td>2026-05-14</td><td>出生</td><td>3.2 kg</td><td>50.0 cm</td><td>卧位</td></tr><tr><td>2026-07-14</td><td>2 月龄</td><td>5.0 kg</td><td>57.8 cm</td><td>卧位</td></tr><tr><td>2026-09-14</td><td>4 月龄</td><td>6.3 kg</td><td>63.0 cm</td><td>卧位</td></tr><tr><td>2026-11-24</td><td>6 月龄</td><td>7.2 kg</td><td>67.2 cm</td><td>卧位</td></tr></tbody></table></div></section><section class="card note-card" style="margin-top:22px"><h3>参考曲线的依据</h3><p>0～60 完成月龄拟采用 WHO 2006 标准，61 月龄起采用 WHO 2007 参考。标准切换会在页面明确说明；此样稿没有计算百分位。</p>${ref('G1')}<br>${ref('G2')}</section>`;
}

function growthChart(records) {
  if (!records.length) return `<div class="empty-visual">${recordArt()}<p>记录两次测量后，这里会出现家宝自己的成长曲线。</p></div>`;
  const width=760,height=300,pad=42,maxAge=24;
  const points=records.map(item=>{const a=JIABAO.ageOn(item.date);return {age:a.months,weight:item.weight,height:item.height};}).filter(p=>p.age<=maxAge);
  if(!points.length)return `<div class="empty-visual">${recordArt()}<p>24月龄以内记录会显示在这里。</p></div>`;
  const lowCurve=Array.from({length:25},(_,age)=>JIABAO.percentileAt(age,'weight',-1.881)).filter(Number.isFinite);
  const highCurve=Array.from({length:25},(_,age)=>JIABAO.percentileAt(age,'weight',1.881)).filter(Number.isFinite);
  const min=Math.min(...lowCurve,...points.map(p=>p.weight))-0.5,max=Math.max(...highCurve,...points.map(p=>p.weight))+0.5;
  const range=max-min;
  const x=age=>pad+(age/maxAge)*(width-pad*2), y=v=>height-pad-((v-min)/range)*(height-pad*2);
  const line=(metric,z)=>Array.from({length:25},(_,age)=>{const v=JIABAO.percentileAt(age,metric,z);return v==null?'':`${x(age).toFixed(1)},${y(v).toFixed(1)}`}).filter(Boolean).join(' ');
  const personal=points.map(p=>`${x(p.age).toFixed(1)},${y(p.weight).toFixed(1)}`).join(' ');
  return `<svg class="live-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="男宝宝年龄别体重个人曲线和WHO百分位参考"><g stroke="#ead9cc" stroke-width="1">${[0,1,2,3,4].map(i=>`<line x1="${pad}" y1="${pad+i*(height-pad*2)/4}" x2="${width-pad}" y2="${pad+i*(height-pad*2)/4}"/>`).join('')}</g><polyline points="${line('weight',-1.881)}" fill="none" stroke="#d7b49f" stroke-width="2"/><polyline points="${line('weight',0)}" fill="none" stroke="#c78a6e" stroke-width="2.5"/><polyline points="${line('weight',1.881)}" fill="none" stroke="#d7b49f" stroke-width="2"/><polyline points="${personal}" fill="none" stroke="#9f4f35" stroke-width="4"/><g fill="#9f4f35">${points.map(p=>`<circle cx="${x(p.age)}" cy="${y(p.weight)}" r="6"/>`).join('')}</g><g fill="#8b7467" font-size="12" font-family="sans-serif"><text x="${pad}" y="${height-15}">出生</text><text x="${x(6)-12}" y="${height-15}">6月</text><text x="${x(12)-12}" y="${height-15}">1岁</text><text x="${x(18)-12}" y="${height-15}">18月</text><text x="${x(24)-18}" y="${height-15}">2岁</text></g></svg><div class="chart-legend"><span>低参考线 P3</span><span class="median">中位线 P50</span><span>高参考线 P97</span><span class="personal">家宝体重</span></div>`;
}
function growthLive() {
  const data=JIABAO.load();
  const rows=data.measurements.slice().sort((a,b)=>b.date.localeCompare(a.date));
  const latest=rows[0];
  const result=latest?JIABAO.measure(latest):null;
  const cards=result&&!result.unavailable?`<div class="percentile-grid"><div class="percentile-card"><span>体重</span><strong>${result.weight.percentile.toFixed(0)}<small>%</small></strong><p>${result.weight.value.toFixed(1)} kg · 男宝宝</p></div><div class="percentile-card"><span>身长/身高</span><strong>${result.height.percentile.toFixed(0)}<small>%</small></strong><p>${result.height.value.toFixed(1)} cm</p></div><div class="percentile-card"><span>BMI</span><strong>${result.bmi.percentile.toFixed(0)}<small>%</small></strong><p>${result.bmi.value.toFixed(1)} kg/m²</p></div></div>`:`<div class="empty-visual">${recordArt()}<p>${JIABAO.PROFILE.name}还没有测量记录</p><button class="btn" data-record="测量">添加第一条测量</button></div>`;
  return `${heading('成长记录', `按出生日期 ${JIABAO.PROFILE.birthDate} · 男宝宝自动计算WHO百分位`, '<button class="btn" data-record="测量">'+icon('plus')+'添加测量</button>')}${cards}<section class="card chart-card"><div class="card-heading"><div><h2>体重曲线</h2><p>${latest?`最近测量 ${latest.date} · ${JIABAO.measure(latest).standard}`:'记录后自动显示'}</p></div><span class="pill">参考：WHO LMS</span></div>${growthChart(rows)}</section><section class="card record-list"><div class="card-heading"><h2>测量历史</h2><button class="text-btn" data-export="true">导出数据</button></div>${rows.length?rows.map(item=>{const r=JIABAO.measure(item);return `<div class="record-item"><div class="record-date">${item.date.slice(5).replace('-','/')}</div><div><b>${item.weight.toFixed(1)} kg · ${item.height.toFixed(1)} cm</b><small>体重 ${r.unavailable?'—':r.weight.percentile.toFixed(0)+'%'} · 身高 ${r.unavailable?'—':r.height.percentile.toFixed(0)+'%'} · ${item.posture}</small></div><button class="icon-btn" aria-label="删除记录" data-delete-measure="${item.id}">×</button></div>`}).join(''):'<p class="empty-text">暂无记录。测量数据只保存在当前浏览器。</p>'}</section><section class="card note-card"><h3>百分位怎么理解</h3><p>例如体重百分位为40%，表示在同龄、同性别参考儿童中约有40%低于该数值。它不是达标线，也不单独用于诊断。建议结合连续趋势、身长和医生评估。</p><button class="text-btn" data-view="sources">查看WHO原始参考</button></section>`;
}

function recordsView() {
  const data=JIABAO.load();
  const records=data.records.slice().sort((a,b)=>b.date.localeCompare(a.date));
  return `${heading('成长记录', '喂养、睡眠和成长瞬间保存在当前设备', '<button class="btn" data-record="成长">'+icon('plus')+'记一条</button>')}<div class="quick-record-grid"><button data-record="喂养"><span>${icon('bottle')}</span><b>喂养</b><small>奶量与辅食</small></button><button data-record="睡眠"><span>${icon('moon')}</span><b>睡眠</b><small>入睡与醒来</small></button><button data-record="测量"><span>${icon('chart')}</span><b>测量</b><small>身高体重</small></button><button data-record="成长"><span>${icon('heart')}</span><b>成长</b><small>新技能与瞬间</small></button></div><section class="card record-list"><div class="card-heading"><h2>最近记录</h2><button class="text-btn" data-export="true">导出全部</button></div>${records.length?records.map(item=>`<div class="record-item"><div class="record-date">${item.date.slice(5).replace('-','/')}</div><div><b>${esc(item.type)} · ${esc(item.value)}</b><small>${esc(item.note||'无备注')}</small></div><button class="icon-btn" aria-label="删除记录" data-delete-record="${item.id}">×</button></div>`).join(''):'<p class="empty-text">还没有生活记录，从今天的一顿饭或一次小进步开始。</p>'}</section>`;
}

function vaccineStatus(id) {
  const state=JIABAO.load();
  return state.vaccinations.find(item=>item.id===id)||{status:'待门诊确认',date:''};
}
function vaccineCard(age,item) {
  const saved=vaccineStatus(item.id);
  const due=addMonthsDate(age);
  const sourceIds=item.source||['V3'];
  return `<div class="vaccine-item"><div class="vaccine-badge ${item.kind==='必打'?'required':'optional'}">${item.kind}</div><div class="vaccine-copy"><h3>${esc(item.text.split('：')[0])}</h3><p>${esc(item.text.split('：').slice(1).join('：')||'按产品说明书与接种门诊确认')}</p><small>参考起始年龄 ${guide.label(age)} · ${due}</small><div class="inline-sources">${sourceIds.map(ref).join(' · ')}</div></div><div class="vaccine-state"><select data-vaccine-status="${item.id}" aria-label="${esc(item.text.split('：')[0])}状态"><option ${saved.status==='待门诊确认'?'selected':''}>待门诊确认</option><option ${saved.status==='已预约'?'selected':''}>已预约</option><option ${saved.status==='已接种'?'selected':''}>已接种</option><option ${saved.status==='不适用'?'selected':''}>不适用</option></select><input type="date" data-vaccine-date="${item.id}" value="${saved.date||''}" aria-label="接种或预约日期"></div></div>`;
}
function vaccineView() {
  const state=JIABAO.load();
  const next=nextVaccineStage(childAge.whole);
  const nextGroup=next===undefined?[]:vaccineGroupsAt(next);
  const completed=state.vaccinations.filter(item=>item.status==='已接种').length;
  const ages=Object.keys({...guide.vaccineNodes,...guide.optionalNodes}).map(Number).sort((a,b)=>a-b).filter(age=>vaccineGroupsAt(age).length);
  return `${heading('疫苗计划', `男宝宝 · ${childAge.label} · 必打、可选和替代路径分开展示`, '<button class="btn secondary" id="print-vaccines" onclick="window.print()">打印计划</button>')}
    <section class="vaccine-hero"><div><span class="eyebrow">${next===undefined?'持续核对':'下一阶段 · '+guide.label(next)}</span><h2>${next===undefined?'按门诊记录继续核对':next===12?'满1岁的两项常见可选疫苗':nextGroup.length+'项需要确认'}</h2><p>${next===undefined?'所有已选剂次完成后继续按当地免疫人员和产品说明核对。':nextGroup.map(item=>item.text.split('：')[0]).join(' · ')}</p></div><div class="vaccine-summary"><strong>${completed}</strong><span>已接种记录</span><small>只统计在本页面登记的项目</small></div></section>
    <section class="card vaccine-explain"><h2>怎么使用</h2><p><b>必打</b>指国家免疫规划对应剂次；<b>可选</b>是非免疫规划疫苗；<b>可选替代</b>表示已经选择某种联合或替代程序后，应核对对应剂次，避免重复。</p><p>价格、免费政策和城市项目会变化，本页不写固定价格。水痘、PCV13 等不同产品处方可能不同，预约和补种最终以接种门诊核对为准。</p></section>
    <section class="vaccine-upcoming"><div class="card-heading"><h2>${next===undefined?'后续核对':guide.label(next)+'待确认'}</h2><span class="pill">${next===12?'2 项可选':'共 '+nextGroup.length+' 项'}</span></div>${next===undefined?'<p>当前计划无后续固定节点。</p>':nextGroup.map(item=>vaccineCard(next,item)).join('')}</section>
    <section class="card vaccine-all"><div class="card-heading"><div><h2>完整疫苗计划</h2><p>国家规划与常见可选项目按年龄排列</p></div></div>${ages.map(age=>`<details class="vaccine-age" ${age===next?'open':''}><summary><b>${guide.label(age)}</b><span>${vaccineGroupsAt(age).filter(i=>i.kind==='必打').length} 项必打 · ${vaccineGroupsAt(age).filter(i=>i.kind!=='必打').length} 项可选</span></summary>${vaccineGroupsAt(age).map(item=>vaccineCard(age,item)).join('')}</details>`).join('')}</section>`;
}

function sourceView() {
  return `${heading('每一条重要信息，都能找到出处', '原始链接、机构、版本与核验状态分别保存。检索日期：2026-11-26。')}<p class="section-intro">已读取与尚待核验的资料分别标明。HTTP 403/412 表示本轮无法自动读取正文；列出链接不代表其全文已审核。正式健康内容在发布前逐条核对。</p><div class="source-grid">${sources.map(s=>`<article class="card source-card"><span class="pill">${s[0]} · ${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><p class="source-status">${s[4]}</p><a href="${s[5]}" target="_blank" rel="noopener noreferrer">打开原始资料</a></article>`).join('')}</div>`;
}

function family() {
  return `${heading('家宝的家，一起照顾', '档案、照护人、地区和提醒，都由家庭自己决定。')}<section class="card"><div class="card-heading"><h2>示例宝宝档案</h2><span class="pill">虚构资料</span></div><div class="table-scroll"><table class="data-table"><tbody><tr><th>昵称</th><td>家宝</td></tr><tr><th>出生日期</th><td>2026-05-14</td></tr><tr><th>当前年龄</th><td>6 个月 12 天</td></tr><tr><th>家庭所在地</th><td>待选择 · 默认展示中国大陆通用资料</td></tr><tr><th>共同照护</th><td>父母与其他照护人 · 权限将在正式应用实现</td></tr></tbody></table></div></section><section class="card note-card" style="margin-top:22px"><h3>重要资料的来处</h3><p>疫苗、生长、辅食和发育观察的外部资料都保留原始链接，读取受限的条目也会注明。</p><button class="text-btn" data-view="sources">查看全部来源</button></section>`;
}

function familyLive() {
  const data=JIABAO.load();
  return `${heading('宝宝档案', '当前按月龄自动匹配内容与男宝宝参考')}<section class="profile-card"><div class="profile-art logo-frame"><img src="assets/jiabao-logo.jpg" alt="家宝成长计划标识"></div><div><span class="pill">男宝宝</span><h2>${JIABAO.PROFILE.name}</h2><p>${JIABAO.PROFILE.birthDate} 出生</p><strong>${childAge.label}</strong></div></section><div class="settings-grid"><section class="card"><span class="setting-icon">${icon('chart')}</span><h3>${data.measurements.length}</h3><p>条测量记录</p></section><section class="card"><span class="setting-icon">${icon('heart')}</span><h3>${data.records.length}</h3><p>条成长记录</p></section><section class="card"><span class="setting-icon">${icon('check')}</span><h3>${data.checks.length}</h3><p>项清单已完成</p></section></div><section class="card note-card"><h3>数据保存在这里</h3><p>记录保存在当前浏览器的本地存储。清理浏览器数据会删除记录，建议定期导出备份。</p><button class="btn secondary" data-export="true">导出全部数据</button></section>`;
}

function render() {
  return renderV2();
  const labels={home:'今天',timeline:'成长',checklist:'清单',growth:'记录',sources:'资料来源',family:'我的',allmonths:'完整内容评审'};
  const views={home,timeline,checklist,growth,sources:sourceView,family,allmonths:fullReview};
  document.getElementById('app').innerHTML = `<div class="shell"><aside class="sidebar"><a class="brand" href="index.html"><span class="brand-mark">家</span>家宝成长计划</a><div class="brand-sub">陪伴每一段成长</div><p class="nav-caption">家庭成长手册</p>${navigation.map(([key,img,label])=>`<button class="nav-item ${currentView===key?'active':''}" data-view="${key}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}<p class="nav-caption">资料与设计</p><button class="nav-item ${currentView==='sources'?'active':''}" data-view="sources">${icon('book')}资料来源</button><div class="sidebar-bottom"><a href="index.html">比较三种页面风格</a><a href="${theme}.html#sources">设计样稿 · 虚构数据</a></div></aside><div class="main-shell"><header class="topbar"><span class="crumb">家宝成长计划 <span aria-hidden="true"> / </span> ${labels[currentView]}</span><div class="top-actions"><span class="pill">设计评审</span><select class="style-select" aria-label="选择 UI 风格" id="style-select">${Object.entries(themes).map(([key,t])=>`<option value="${key}" ${theme===key?'selected':''}>${t.label}</option>`).join('')}</select><span class="profile"><span class="avatar">家</span>家宝的家人</span></div></header><main class="content">${views[currentView]()}<footer class="bottom-note">家宝成长计划 · ${themes[theme].label} · 静态 UI 模型<br>宝宝资料、测量和家庭安排均为虚构示例；曲线仅展示版式。<button class="text-btn" data-view="sources">查看来源、版本与核验状态</button></footer></main></div></div><nav class="mobile-nav" aria-label="主要导航">${navigation.map(([key,img,label])=>`<button data-view="${key}" class="${currentView===key?'active':''}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}</nav><dialog id="detail-dialog" class="dialog"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="close-btn" aria-label="关闭" id="close-dialog">×</button></div><div id="dialog-body" class="dialog-body"></div></dialog><div id="toast" class="toast" role="status" hidden></div>`;
  if(['timeline','allmonths'].includes(currentView))document.querySelector('.content>footer').innerHTML=`家宝成长计划 · 逐月内容评审稿 · ${guide.version}<br>WHO整月龄参考与家庭示例记录分别呈现；具体疫苗产品、地方服务及医学专业复核仍需后续完善。<button class="text-btn" data-view="sources">查看原始资料、版本与取得状态</button>`;
  const brandMark=document.querySelector('.sidebar .brand-mark');
  brandMark.classList.add('logo-frame');
  brandMark.innerHTML='<img src="assets/jiabao-logo.jpg" alt="家宝成长计划标识：双手托住新芽">';
}

function renderV2() {
  const labels={home:'今天',timeline:'每月重点',checklist:'准备清单',growth:'成长曲线',records:'记录',vaccines:'疫苗计划',tips:'育儿小妙招',sources:'资料来源',family:'宝宝档案'};
  const views={home:conciseHome,timeline,checklist:checklistLive,growth:growthLive,records:recordsView,vaccines:vaccineView,tips:tipsView,sources:sourceView,family:familyLive,allmonths:fullReview};
  document.getElementById('app').innerHTML=`<div class="shell"><aside class="sidebar"><a class="brand" href="#home"><span class="brand-mark logo-frame"><img src="assets/jiabao-logo.jpg" alt="家宝成长计划标识"></span>家宝成长计划</a><div class="brand-sub">陪伴每一段成长</div><p class="nav-caption">成长计划</p>${navigation.map(([key,img,label])=>`<button class="nav-item ${currentView===key?'active':''}" data-view="${key}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}<p class="nav-caption">更多</p><button class="nav-item ${currentView==='vaccines'?'active':''}" data-view="vaccines">${icon('vaccine')}疫苗计划</button><button class="nav-item ${currentView==='tips'?'active':''}" data-view="tips">${icon('spoon')}育儿小妙招</button><button class="nav-item ${currentView==='growth'?'active':''}" data-view="growth">${icon('chart')}生长百分位</button><button class="nav-item ${currentView==='sources'?'active':''}" data-view="sources">${icon('book')}资料来源</button><div class="sidebar-bottom"><a href="#family">${JIABAO.PROFILE.name} · 男宝宝</a><a href="#family">${childAge.label}</a></div></aside><div class="main-shell"><header class="topbar"><span class="crumb">家宝成长计划 <span aria-hidden="true">/</span> ${labels[currentView]}</span><div class="top-actions"><span class="pill">${JIABAO.PROFILE.name} · ${childAge.label}</span><button class="avatar" data-view="family" aria-label="打开宝宝档案">家</button></div></header><main class="content">${views[currentView]()}<footer class="bottom-note">家宝成长计划 · ${JIABAO.PROFILE.name}的成长记录<br>记录与清单保存在当前浏览器。健康内容参考所附来源，具体诊疗以医生意见为准。<button class="text-btn" data-view="sources">查看资料来源</button></footer></main></div></div><nav class="mobile-nav" aria-label="主要导航">${navigation.map(([key,img,label])=>`<button data-view="${key}" class="${currentView===key?'active':''}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}</nav><dialog id="detail-dialog" class="dialog"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="close-btn" aria-label="关闭" id="close-dialog">×</button></div><div id="dialog-body" class="dialog-body"></div></dialog><div id="toast" class="toast" role="status" hidden></div>`;
}

function openDialog(title, body) {
  document.getElementById('dialog-title').textContent=title;
  document.getElementById('dialog-body').innerHTML=body;
  document.getElementById('detail-dialog').showModal();
}

const contents = {
  feeding:['开始探索辅食','<h3>这个阶段可以先了解什么</h3><p>WS/T 678—2020 面向健康足月婴幼儿，说明在满 6 月龄后、健康时添加辅食，并继续奶类喂养。富铁食物、质地和进餐安全会在完整专题里展开。</p><h3>页面将怎样呈现</h3><ul><li>本阶段的喂养原则与准备表现。</li><li>食材、适合能力的质地与观察记录。</li><li>家庭计划与医生给定方案分别保存。</li></ul>'+ref('N2')+'<p class="bottom-note">该标准原文已提取；后续仍需与 2025 营养喂养评估指南等当前资料核对。</p>'],
  development:['观察家宝的小本领','<h3>观察，而不是评分</h3><p>记录“还未观察、正在尝试、已观察到、有疑问”，用家里的真实互动理解变化。正式内容引用指定来源节点，不编造每个月的达标期限。</p><h3>需要支持的时候</h3><p>能力倒退、家长明显担心或来源中的关注项，会给出与儿保/儿科讨论的入口。</p>'+ref('D1')+'<p class="bottom-note">CDC 网页本轮返回 HTTP 403，具体条目待正文核验。此处只演示内容布局。</p>'],
  vaccines:['接种计划与实际记录','<h3>使用 2026 年国家免疫规划</h3><p>正式附件已提取程序表与一般原则。百白破常规节点为 2、4、6、18 月龄与 6 岁。实际接种计划结合既往记录和门诊安排。</p><h3>样稿展示的状态</h3><ul><li>到龄待确认、已预约、已接种。</li><li>延期、补种待门诊确认、记录待核对。</li><li>甲肝和乙脑不同程序分支分别展示。</li></ul><p>关闭提醒不会写成接种完成。特殊情况和精确补种计算尚未实现。</p>'+ref('V3')+'<br>'+ref('V2')],
  teeth:['牙齿与口腔，也慢慢记录','<h3>第一页准备展示什么</h3><p>第一颗牙的日期、乳牙示意图、口腔清洁与牙科检查。时间窗口和家宝实际记录分开呈现，不按月自动填满牙齿。</p><h3>入学前后的新阶段</h3><p>增加换牙、第一恒磨牙和日常护理专题。具体口腔用量、检查频次和治疗建议需核验对应来源。</p>'+ref('T1')+'<p class="bottom-note">候选资料入口已保留，具体口腔正文待复核。</p>']
};
function detail(age) {
  if(guide){selectedStage=age;currentView='timeline';history.replaceState(null,'','#timeline?month='+age);render();window.scrollTo(0,0);return;}
  const stage=stages.find(s=>s[0]===age) || stages[1];
  const ageSpecific=age===6?`<h3>吃与睡</h3><p>继续奶类喂养，结合健康状况与能力了解辅食。睡眠与安抚按家庭实际情况记录。</p><h3>观察与记录</h3><p>互动、手部探索与清醒活动；身长体重保留测量日期与方法。没有观察到不直接写成发育问题。</p><h3>接种与儿童保健</h3><p>结合接种历史与门诊安排核对本月节点。预约日期优先于自动参考日期。</p>${ref('N2')}<br>${ref('V3')}`:
    age>=36?`<h3>生活与情绪</h3><p>整理物品、表达需要、同伴相处与向可靠成人求助。活动与生活习惯比统一的识字任务更重要。</p><h3>准备与检查</h3><p>当地园校材料、作息、接送安全、视力与口腔安排。入园入学日期由家庭与当地要求确定。</p>${ref('E2')}<br>${ref('V3')}`:
    `<h3>本阶段关注</h3><p>${stage[3]}</p><h3>每个月都会保留的内容</h3><p>喂养与睡眠、生长记录、发育观察、牙齿、疫苗与儿保、家庭准备和亲子活动。</p><p class="bottom-note">具体正文与健康提示在内容阶段逐条核验，此处为页面结构样稿。</p>`;
  openDialog(stage[1]+' · '+stage[2],`<p>${age===6?'家宝当前示例阶段':'正在查看其他阶段 · 家宝当前示例为 6 个月 12 天'}</p>${ageSpecific}<button class="btn secondary" data-view="checklist">查看准备清单</button>`);
}

let toastTimer;
function toast(text) {
  const el=document.getElementById('toast');el.textContent=text;el.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true;},3500);
}

function measurementForm() {
  openDialog('添加测量', `<form id="measurement-form"><p class="form-hint">按实际测量日期计算家宝的年龄、WHO z 分数和百分位。</p><label for="measure-date">测量日期</label><input id="measure-date" name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required><div class="form-two"><div><label for="measure-weight">体重（kg）</label><input id="measure-weight" name="weight" type="number" min="1" max="40" step="0.1" inputmode="decimal" required></div><div><label for="measure-height">身长/身高（cm）</label><input id="measure-height" name="height" type="number" min="30" max="150" step="0.1" inputmode="decimal" required></div></div><label for="measure-head">头围（cm，可选）</label><input id="measure-head" name="head" type="number" min="20" max="60" step="0.1" inputmode="decimal"><label for="measure-posture">测量姿势</label><select id="measure-posture" name="posture"><option>卧位身长</option><option>站位身高</option></select><button class="btn full" data-save-measurement="true">保存并计算百分位</button></form>`);
}
function recordForm(type='成长') {
  const prompts={喂养:'例如：奶 180 ml / 午餐吃了粥和肉末',睡眠:'例如：午睡 13:20–14:35',成长:'例如：第一次主动挥手',测量:'请使用测量记录'};
  if(type==='测量'){measurementForm();return;}
  openDialog(`记录${type}`, `<form id="record-form"><label for="record-date">日期</label><input id="record-date" name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required><label for="record-type">类型</label><select id="record-type" name="type"><option>喂养</option><option>睡眠</option><option selected>成长</option></select><label for="record-value">记录内容</label><input id="record-value" name="value" placeholder="${prompts[type]||'写下一件小事'}" required><label for="record-note">备注（可选）</label><textarea id="record-note" name="note" rows="3" placeholder="地点、感受或其他细节"></textarea><button class="btn full" data-save-record="true">保存记录</button></form>`);
  document.getElementById('record-type').value=type;
}
function saveMeasurementForm() {
  const form=document.getElementById('measurement-form');
  const values=Object.fromEntries(new FormData(form));
  try {
    const saved=JIABAO.addMeasurement(values);
    const result=JIABAO.measure(saved);
    document.getElementById('detail-dialog').close();
    currentView='growth';history.replaceState(null,'','#growth');render();
    toast(`已保存 · 体重 ${result.weight.percentile.toFixed(0)}% · 身高 ${result.height.percentile.toFixed(0)}%`);
  } catch(error) {
    toast(error.message);
  }
}
function saveRecordForm() {
  const values=Object.fromEntries(new FormData(document.getElementById('record-form')));
  try {
    JIABAO.addRecord(values);
    document.getElementById('detail-dialog').close();
    render();
    toast('记录已保存');
  } catch(error) {
    toast(error.message);
  }
}
function exportBackup() {
  const blob=new Blob([JIABAO.exportData()],{type:'application/json'});
  const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`家宝成长计划-${new Date().toISOString().slice(0,10)}.json`;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);toast('已导出当前设备上的记录');
}

document.addEventListener('click',event=>{
  const sectionLink=event.target.closest('.month-contents a');
  if(sectionLink){event.preventDefault();document.getElementById(sectionLink.getAttribute('href').slice(1)).scrollIntoView({block:'start'});return;}
  const target=event.target.closest('button');if(!target)return;
  if(target.id==='close-dialog'){document.getElementById('detail-dialog').close();return;}
  if(target.dataset.view){currentView=target.dataset.view;history.replaceState(null,'','#'+currentView+(currentView==='timeline'?'?month='+selectedStage:''));render();window.scrollTo(0,0);return;}
  if(target.dataset.tip){const tip=JIABAO_TIPS.find(item=>item.id===target.dataset.tip);if(tip)openDialog(tip.title,`<p class="tip-dialog-summary">${esc(tip.summary)}</p>${tip.details.map(text=>`<p>${esc(text)}</p>`).join('')}<div class="inline-sources">${tip.sources.map(id=>ref(id)).join(' · ')}</div><button class="btn full" data-add-task="${esc(tip.action)}">+ ${esc(tip.action)}</button>`);return;}
  if(target.dataset.tipCategory){tipCategory=target.dataset.tipCategory;render();return;}
  if(target.dataset.addTask){JIABAO.addTask(target.dataset.addTask,target.dataset.taskDue||'');target.closest('dialog')?.close();render();toast('已加入待办');return;}
  if(target.dataset.detail){detail(Number(target.dataset.detail));return;}
  if(target.dataset.content){const content=contents[target.dataset.content];openDialog(content[0],content[1]);return;}
  if(target.dataset.selectStage){selectedStage=Number(target.dataset.selectStage);history.replaceState(null,'','#timeline?month='+selectedStage);render();return;}
  if(target.dataset.monthStep){selectedStage=Math.max(0,Math.min(83,selectedStage+Number(target.dataset.monthStep)));history.replaceState(null,'','#timeline?month='+selectedStage);render();return;}
  if(target.dataset.expandAll){const expanded=target.dataset.expandAll==='true';document.querySelectorAll('.review-month').forEach(item=>item.open=expanded);target.dataset.expandAll=String(!expanded);target.textContent=expanded?'收起全部内容':'展开全部内容';return;}
  if(target.dataset.checkStage){document.querySelectorAll('[data-check-stage]').forEach(el=>el.classList.toggle('selected',el===target));document.getElementById('check-title').textContent=target.dataset.checkStage+' · 清单版式';toast('这里演示阶段切换，完整阶段物品将在下一轮展开。');return;}
  if(target.dataset.metric){document.querySelectorAll('[data-metric]').forEach(el=>el.classList.toggle('selected',el===target));document.querySelector('.card-heading h2').textContent=target.dataset.metric+' · 版式示意';toast('指标切换为布局演示，图线尚未接入标准数据。');return;}
  if(target.dataset.record){recordForm(target.dataset.record);return;}
  if(target.dataset.demoSave){document.getElementById('detail-dialog').close();toast('表单演示完成，未创建真实记录。');}
  if(target.dataset.saveMeasurement){saveMeasurementForm();return;}
  if(target.dataset.saveRecord){saveRecordForm();return;}
  if(target.dataset.export){exportBackup();return;}
  if(target.dataset.checkGroup){checkGroup=target.dataset.checkGroup;render();return;}
  if(target.dataset.deleteMeasure){JIABAO.removeRecord(target.dataset.deleteMeasure,'measurement');render();toast('测量记录已删除');return;}
  if(target.dataset.deleteRecord){JIABAO.removeRecord(target.dataset.deleteRecord,'record');render();toast('记录已删除');return;}
});
document.addEventListener('change',event=>{
  const target=event.target;
  if(target.id==='style-select'){location.href=target.value+'.html#'+currentView;return;}
  if(target.dataset.check!==undefined){const key=Number(target.dataset.check);target.checked?checked.add(key):checked.delete(key);target.closest('.check-row').classList.toggle('checked',target.checked);document.getElementById('check-count').textContent=checked.size+' / '+checklistItems.length+' 已准备';document.getElementById('check-fill').style.width=checked.size/checklistItems.length*100+'%';}
  if(target.dataset.liveCheck){JIABAO.toggleCheck(target.dataset.liveCheck);render();return;}
  if(target.dataset.toggleTask){JIABAO.toggleTask(target.dataset.toggleTask);render();return;}
  if(target.dataset.vaccineStatus){const saved=vaccineStatus(target.dataset.vaccineStatus);JIABAO.setVaccination(target.dataset.vaccineStatus,target.value,saved.date);toast('接种状态已保存');return;}
  if(target.dataset.vaccineDate){const saved=vaccineStatus(target.dataset.vaccineDate);JIABAO.setVaccination(target.dataset.vaccineDate,saved.status,target.value);toast('日期已保存');return;}
});
document.addEventListener('input',event=>{
  if(event.target.id==='tip-search'){tipQuery=event.target.value.trim();render();const input=document.getElementById('tip-search');input?.focus();input?.setSelectionRange(tipQuery.length,tipQuery.length);}
});
window.addEventListener('who-ready',()=>{if(currentView==='growth')render();});
render();
