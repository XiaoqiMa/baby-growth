'use strict';

// Static design models. All child, measurement and household data below are fictional.
const theme = document.body.dataset.theme || 'guide';
const themes = {
  guide: {label: 'A · 成长手册', title: '慢慢探索，一起长大。', subtitle: '从今天的小小变化，到下一阶段的准备。把关心的事放在一起，陪家宝走好每一步。'},
  journal: {label: 'B · 家庭日记', title: '今天，也有小小的进步。', subtitle: '第一次尝试新食物，第一次伸手拥抱。重要的日子和细微的成长，都值得好好记下。'},
  health: {label: 'C · 健康管理', title: '把重要的事，安排清楚。', subtitle: '接种、儿保、喂养与生长记录。按年龄整理下一步，也随时回看家宝自己的变化。'}
};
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
let currentView = ['home','timeline','checklist','growth','sources','family','allmonths'].includes(routeParts[0]) ? routeParts[0] : document.body.dataset.review==='all'?'allmonths':'home';
const initialMonth=new URLSearchParams(routeParts[1]||'').get('month');
let selectedStage = initialMonth!==null&&Number.isInteger(Number(initialMonth))&&Number(initialMonth)>=0&&Number(initialMonth)<84?Number(initialMonth):6;
const checked = new Set([0,2]);
const navigation = [['home','home','今天'],['timeline','sprout','成长'],['checklist','list','清单'],['growth','chart','记录'],['family','user','我的']];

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
  return `<div class="page-heading"><div><p class="eyebrow">${themes[theme].label} · ${['timeline','allmonths'].includes(currentView)?'逐月内容评审稿':'设计预览'}</p><h1>${title}</h1><p>${description}</p></div>${action}</div>`;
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
  return `${heading('每个月，都有具体的成长计划', '待产至7岁 · 完整逐月内容评审稿', '<a class="btn secondary" href="content-review.html">完整内容评审</a>')}<p class="section-intro">选择年份和月份，直接查看疫苗、体检、喂养、生长、牙齿、照护与亲子活动。当前覆盖0～83月龄；资料中的年龄节点与家庭活动建议分别说明。宝宝档案仍为虚构示例。</p><div class="age-strip">${[0,12,24,36,48,60,72].map(n=>`<button class="age-btn ${group===n?'selected':''}" data-select-stage="${n}">${n===0?'出生～1岁':n/12+'～'+(n/12+1)+'岁'}</button>`).join('')}</div><div class="month-picker" aria-label="逐月选择">${guide.months.filter(m=>m.age>=group&&m.age<group+12).map(m=>`<button class="age-btn ${selectedStage===m.age?'selected':''}" data-select-stage="${m.age}">${m.age===0?'出生':m.age+'月'}${m.age===6?' · 当前':''}</button>`).join('')}</div>${monthArticle(guide.months[selectedStage])}`;
}

function monthBlock(id,title,text,sourceIds=[],extra='') {
  return `<section class="month-section" id="${id}"><h3>${title}</h3><p>${esc(text)}</p>${extra}${sourceIds.length?`<div class="inline-sources">依据：${sourceIds.map(key=>ref(key)).join(' · ')}</div>`:''}</section>`;
}
function monthArticle(m, full=false) {
  const g=m.growth;
  const table=`<div class="table-scroll"><table class="data-table"><thead><tr><th>参考</th><th>${g.posture}中位数</th><th>体重中位数</th></tr></thead><tbody><tr><td>女孩</td><td>${g.girl.height.toFixed(1)} cm</td><td>${g.girl.weight.toFixed(1)} kg</td></tr><tr><td>男孩</td><td>${g.boy.height.toFixed(1)} cm</td><td>${g.boy.weight.toFixed(1)} kg</td></tr></tbody></table></div>`;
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
  return `${heading('家宝成长计划 · 完整内容评审稿', '待产、新生儿周段、0～83月龄与满7岁过渡 · 2026-11-26', '<button class="btn secondary" data-expand-all="true">展开全部内容</button>')}<section class="card review-intro"><h2>怎么 review</h2><p>逐月展开阅读，建议反馈“月龄 + 内容块 + 想改的地方”。每个月都已写入疫苗、儿保、喂养、生长、发育、牙齿、睡眠、安全、准备、活动和需要关注的变化。医疗适用条件保留在正文，家庭建议可以按你的习惯调整。</p><p>国家免疫规划采用2026年版；流感采用2026—2027指南。WHO整月龄中位数已读取，个人曲线计算尚未实现。小红书检索要求登录，未取得笔记正文，来源记录如实保留。</p><button class="text-btn" data-view="sources">查看所有原始来源</button></section><h2 class="review-group">待产与新生儿细分</h2>${preparation}<h2 class="review-group">逐月正文 · 84个月</h2><div class="review-jump">${[0,12,24,36,48,60,72].map(n=>`<a class="age-btn" href="#review-${n}">${n===0?'出生～1岁':n/12+'～'+(n/12+1)+'岁'}</a>`).join('')}</div>${guide.months.map(m=>`<details class="review-month" id="review-${m.age}" ${m.age===6?'open':''}><summary><strong>${esc(m.label)}</strong> · ${esc(m.title)}<span>${m.vaccination.startsWith('本月没有')?'无新增规划节点':'有规划疫苗节点'}</span></summary>${monthArticle(m,true)}</details>`).join('')}<section class="card" style="margin-top:24px"><h2>满7岁与后续过渡</h2><p>保留过去全部记录；入学按所在地区与实际日期安排。生长参考：女孩身高中位数120.8 cm、体重22.4 kg，男孩121.7 cm、22.9 kg（WHO2007，满84月龄）；不是达标线。接续已安排的眼科、牙科、补种和学校适应支持。</p>${['G10','G11','G12','G13','P1'].map(id=>ref(id)).join('<br>')}</section>`;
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

function growth() {
  return `${heading('看家宝自己的变化', '数字连同测量日期和方法一起保留，读趋势之前先看数据。','<button class="btn" data-record="测量">'+icon('plus')+'添加测量</button>')}<section class="card"><div class="card-heading"><div><h2>体重 · 版式示意</h2><p>虚构宝宝 · 实际年龄 6 个月 12 天</p></div><span class="pill">尚未实现百分位计算</span></div><div class="metric-tabs"><button class="age-btn selected" data-metric="体重">体重</button><button class="age-btn" data-metric="身长 / 身高">身长 / 身高</button><button class="age-btn" data-metric="头围">头围</button></div>${chart(true)}<p class="chart-label">深色：个人示例记录的呈现方式。浅色：参考线占位，非真实 WHO 数据。正式页面将使用核验后的标准表。</p></section><section class="card" style="margin-top:22px"><div class="card-heading"><h2>测量记录</h2><span class="pill">全部为虚构示例</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>测量日期</th><th>阶段</th><th>体重</th><th>身长</th><th>方式</th></tr></thead><tbody><tr><td>2026-05-14</td><td>出生</td><td>3.2 kg</td><td>50.0 cm</td><td>卧位</td></tr><tr><td>2026-07-14</td><td>2 月龄</td><td>5.0 kg</td><td>57.8 cm</td><td>卧位</td></tr><tr><td>2026-09-14</td><td>4 月龄</td><td>6.3 kg</td><td>63.0 cm</td><td>卧位</td></tr><tr><td>2026-11-24</td><td>6 月龄</td><td>7.2 kg</td><td>67.2 cm</td><td>卧位</td></tr></tbody></table></div></section><section class="card note-card" style="margin-top:22px"><h3>参考曲线的依据</h3><p>0～60 完成月龄拟采用 WHO 2006 标准，61 月龄起采用 WHO 2007 参考。标准切换会在页面明确说明；此样稿没有计算百分位。</p>${ref('G1')}<br>${ref('G2')}</section>`;
}

function sourceView() {
  return `${heading('每一条重要信息，都能找到出处', '原始链接、机构、版本与核验状态分别保存。检索日期：2026-11-26。')}<p class="section-intro">已读取与尚待核验的资料分别标明。HTTP 403/412 表示本轮无法自动读取正文；列出链接不代表其全文已审核。正式健康内容在发布前逐条核对。</p><div class="source-grid">${sources.map(s=>`<article class="card source-card"><span class="pill">${s[0]} · ${s[1]}</span><h3>${s[2]}</h3><p>${s[3]}</p><p class="source-status">${s[4]}</p><a href="${s[5]}" target="_blank" rel="noopener noreferrer">打开原始资料</a></article>`).join('')}</div>`;
}

function family() {
  return `${heading('家宝的家，一起照顾', '档案、照护人、地区和提醒，都由家庭自己决定。')}<section class="card"><div class="card-heading"><h2>示例宝宝档案</h2><span class="pill">虚构资料</span></div><div class="table-scroll"><table class="data-table"><tbody><tr><th>昵称</th><td>家宝</td></tr><tr><th>出生日期</th><td>2026-05-14</td></tr><tr><th>当前年龄</th><td>6 个月 12 天</td></tr><tr><th>家庭所在地</th><td>待选择 · 默认展示中国大陆通用资料</td></tr><tr><th>共同照护</th><td>父母与其他照护人 · 权限将在正式应用实现</td></tr></tbody></table></div></section><section class="card note-card" style="margin-top:22px"><h3>重要资料的来处</h3><p>疫苗、生长、辅食和发育观察的外部资料都保留原始链接，读取受限的条目也会注明。</p><button class="text-btn" data-view="sources">查看全部来源</button></section>`;
}

function render() {
  const labels={home:'今天',timeline:'成长',checklist:'清单',growth:'记录',sources:'资料来源',family:'我的',allmonths:'完整内容评审'};
  const views={home,timeline,checklist,growth,sources:sourceView,family,allmonths:fullReview};
  document.getElementById('app').innerHTML = `<div class="shell"><aside class="sidebar"><a class="brand" href="index.html"><span class="brand-mark">家</span>家宝成长计划</a><div class="brand-sub">陪伴每一段成长</div><p class="nav-caption">家庭成长手册</p>${navigation.map(([key,img,label])=>`<button class="nav-item ${currentView===key?'active':''}" data-view="${key}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}<p class="nav-caption">资料与设计</p><button class="nav-item ${currentView==='sources'?'active':''}" data-view="sources">${icon('book')}资料来源</button><div class="sidebar-bottom"><a href="index.html">比较三种页面风格</a><a href="${theme}.html#sources">设计样稿 · 虚构数据</a></div></aside><div class="main-shell"><header class="topbar"><span class="crumb">家宝成长计划 <span aria-hidden="true"> / </span> ${labels[currentView]}</span><div class="top-actions"><span class="pill">设计评审</span><select class="style-select" aria-label="选择 UI 风格" id="style-select">${Object.entries(themes).map(([key,t])=>`<option value="${key}" ${theme===key?'selected':''}>${t.label}</option>`).join('')}</select><span class="profile"><span class="avatar">家</span>家宝的家人</span></div></header><main class="content">${views[currentView]()}<footer class="bottom-note">家宝成长计划 · ${themes[theme].label} · 静态 UI 模型<br>宝宝资料、测量和家庭安排均为虚构示例；曲线仅展示版式。<button class="text-btn" data-view="sources">查看来源、版本与核验状态</button></footer></main></div></div><nav class="mobile-nav" aria-label="主要导航">${navigation.map(([key,img,label])=>`<button data-view="${key}" class="${currentView===key?'active':''}" ${currentView===key?'aria-current="page"':''}>${icon(img)}${label}</button>`).join('')}</nav><dialog id="detail-dialog" class="dialog"><div class="dialog-head"><h2 id="dialog-title"></h2><button class="close-btn" aria-label="关闭" id="close-dialog">×</button></div><div id="dialog-body" class="dialog-body"></div></dialog><div id="toast" class="toast" role="status" hidden></div>`;
  if(['timeline','allmonths'].includes(currentView))document.querySelector('.content>footer').innerHTML=`家宝成长计划 · 逐月内容评审稿 · ${guide.version}<br>WHO整月龄参考与家庭示例记录分别呈现；具体疫苗产品、地方服务及医学专业复核仍需后续完善。<button class="text-btn" data-view="sources">查看原始资料、版本与取得状态</button>`;
  const brandMark=document.querySelector('.sidebar .brand-mark');
  brandMark.classList.add('logo-frame');
  brandMark.innerHTML='<img src="assets/jiabao-logo.jpg" alt="家宝成长计划标识：双手托住新芽">';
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

document.addEventListener('click',event=>{
  const sectionLink=event.target.closest('.month-contents a');
  if(sectionLink){event.preventDefault();document.getElementById(sectionLink.getAttribute('href').slice(1)).scrollIntoView({block:'start'});return;}
  const target=event.target.closest('button');if(!target)return;
  if(target.id==='close-dialog'){document.getElementById('detail-dialog').close();return;}
  if(target.dataset.view){currentView=target.dataset.view;history.replaceState(null,'','#'+currentView+(currentView==='timeline'?'?month='+selectedStage:''));render();window.scrollTo(0,0);return;}
  if(target.dataset.detail){detail(Number(target.dataset.detail));return;}
  if(target.dataset.content){const content=contents[target.dataset.content];openDialog(content[0],content[1]);return;}
  if(target.dataset.selectStage){selectedStage=Number(target.dataset.selectStage);history.replaceState(null,'','#timeline?month='+selectedStage);render();return;}
  if(target.dataset.expandAll){const expanded=target.dataset.expandAll==='true';document.querySelectorAll('.review-month').forEach(item=>item.open=expanded);target.dataset.expandAll=String(!expanded);target.textContent=expanded?'收起全部内容':'展开全部内容';return;}
  if(target.dataset.checkStage){document.querySelectorAll('[data-check-stage]').forEach(el=>el.classList.toggle('selected',el===target));document.getElementById('check-title').textContent=target.dataset.checkStage+' · 清单版式';toast('这里演示阶段切换，完整阶段物品将在下一轮展开。');return;}
  if(target.dataset.metric){document.querySelectorAll('[data-metric]').forEach(el=>el.classList.toggle('selected',el===target));document.querySelector('.card-heading h2').textContent=target.dataset.metric+' · 版式示意';toast('指标切换为布局演示，图线尚未接入标准数据。');return;}
  if(target.dataset.record){const type=target.dataset.record;openDialog('记录'+type+' · 样稿',`<p>先看看表单的使用方式。这里不创建真实宝宝记录。</p><label for="demo-date">记录日期</label><input id="demo-date" type="date" value="2026-11-26"><label for="demo-note">这次想记下什么</label><textarea id="demo-note" rows="3" placeholder="写下观察或备注"></textarea><button class="btn" data-demo-save="true">完成演示</button><p class="bottom-note">正式应用会按记录类型提供合适字段，并在服务器保存。</p>`);return;}
  if(target.dataset.demoSave){document.getElementById('detail-dialog').close();toast('表单演示完成，未创建真实记录。');}
});
document.addEventListener('change',event=>{
  const target=event.target;
  if(target.id==='style-select'){location.href=target.value+'.html#'+currentView;return;}
  if(target.dataset.check!==undefined){const key=Number(target.dataset.check);target.checked?checked.add(key):checked.delete(key);target.closest('.check-row').classList.toggle('checked',target.checked);document.getElementById('check-count').textContent=checked.size+' / '+checklistItems.length+' 已准备';document.getElementById('check-fill').style.width=checked.size/checklistItems.length*100+'%';}
});
render();
