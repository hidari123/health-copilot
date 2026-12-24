/**
 * 健康报告本机导出（内部评审用）。
 *
 * 与两个官方交付通道（手机长图 / 车主 App PDF）并存：这里生成一份自包含 HTML，
 * 图表全部是内联 SVG 与纯 CSS，不依赖任何外部资源，双击即可在浏览器打开，
 * 也可用浏览器「打印 → 另存为 PDF」得到 PDF。
 *
 * 口径与页面完全一致：分数只作个人周期内的趋势参考，不构成临床诊断。
 */
import { DIM_WEIGHTS, buildDisplayScore, personalBand } from '../engine/watchScore';
import { CROSS_SOURCE_ROWS, fieldSource, unusedExports } from '../data/watchSources';
import type { WatchDimStatus, WatchGrade, WatchPersonReport } from '../types/watchReport';
import type { CoachVerdict } from '../engine/coachVerdict';
import type {
  DemoScenario,
  DualTrackScoreBreakdown,
  SignalQualityReport,
  StructuredAIReport,
} from '../types/health';

const esc = (s: string | number | null | undefined): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const num = (v: number | null | undefined, digits = 1): string =>
  v == null || Number.isNaN(v) ? '—' : v.toFixed(digits);

const STATUS_LABEL: Record<WatchDimStatus, string> = {
  ok: '在常见区间',
  attention: '关注',
  notice: '提示',
  not_judged: '不判定',
  insufficient: '数据不足',
  missing: '未接入',
};

const STATUS_COLOR: Record<WatchDimStatus, string> = {
  ok: 'var(--hc-data-1)',
  attention: '#C4314E',
  notice: '#E8963A',
  not_judged: 'var(--hc-ink-mute)',
  insufficient: 'var(--hc-ink-mute)',
  missing: '#E3E7EA',
};

const GRADE_LABEL: Record<WatchGrade, string> = {
  ok: '平稳',
  notice: '提示',
  attention: '关注',
  insufficient: '数据不足',
};

const GRADE_COLOR: Record<WatchGrade, string> = {
  ok: 'var(--hc-data-1)',
  notice: '#E8963A',
  attention: '#C4314E',
  insufficient: 'var(--hc-ink-mute)',
};

const BASE_STYLE = `
/* ══════════════════════════════════════════════════════════════════════
   ★ 独立导出 HTML 的 CSS 变量（第八阶段色板）
   ⚠️ **必须在这里定义** —— 导出的是一个**自包含 HTML 文件**，
   拿出去以后没有 index.css，没有 :root 变量，
   所有 var(--hc-*) 都会失效（body 背景变白、文字变黑、
   图形色退回浏览器默认）。
   实测：加之前导出的 PDF 是「白底 + 蓝条 + 橙色环」，
   和屏内的蓝完全不是一套。

   数值与 src/index.css 的 :root 保持一致（第八阶段换肤后的蓝色板）。
   ⚠️ 改 index.css 时这里也要同步改。
   ══════════════════════════════════════════════════════════════════════ */
:root{
  --hc-brand:#1D6EA5;
  --hc-brand-hover:#175A8A;
  --hc-brand-ink:#1A6089;
  --hc-brand-blue:#2568C1;
  --hc-brand-tint:#E3EEF7;
  --hc-data-1:#2568C1;
  --hc-data-2:#3B7DD8;
  --hc-data-3:#7B6FE8;
  --hc-canvas:#E9EFF6;
  --hc-sunken:#DDE7F2;
  --hc-card:#FFFFFF;
  --hc-line:#D3E0EE;
  --hc-ink:#1A1A1A;
  --hc-ink-soft:#5A5A5A;
  --hc-ink-mid:#555F66;
  --hc-ink-mute:#6E6E6E;
  --hc-vital:#1D6EA5;
  --hc-notice:#A85B05;
  --hc-risk:#C4314E;
}
*{box-sizing:border-box}
body{margin:0;padding:24px;background:var(--hc-sunken);color:var(--hc-ink);
  font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif;font-size:14px;line-height:1.6}
.sheet{max-width:920px;margin:0 auto;background:#fff;border:1px solid var(--hc-line);border-radius:16px;padding:28px 30px}
h1{font-size:22px;margin:0}
h2{font-size:16px;margin:0 0 10px;color:var(--hc-brand)}
h3{font-size:14px;margin:0 0 6px}
p{margin:6px 0}
.muted{color:var(--hc-ink-mute);font-size:13px}
.tag{display:inline-block;border:1px solid #D3E0EE;border-radius:999px;padding:1px 10px;font-size:12px;color:var(--hc-ink-soft);margin-right:6px}
.tag.warn{border-color:#E8963A;background:#FBF1E3;color:#A85B05}
.tag.ok{border-color:#2568C1;background:#E3EEF7;color:#1D6EA5}
header{border-bottom:1px solid var(--hc-line);padding-bottom:14px;margin-bottom:18px}
section{margin:18px 0;padding:16px 18px;border:1px solid var(--hc-line);border-radius:14px;break-inside:avoid}
.hero{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.hero .txt{flex:1;min-width:240px}
.headline{font-size:18px;font-weight:600;margin:8px 0}
.bar{height:10px;border-radius:999px;background:var(--hc-sunken);overflow:hidden}
.bar>i{display:block;height:100%;border-radius:999px}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--hc-sunken);vertical-align:top}
th{color:var(--hc-ink-mute);font-weight:600;white-space:nowrap}
.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.chart{border:1px solid var(--hc-sunken);border-radius:12px;padding:10px 12px}
.chart .cap{font-size:13px;font-weight:600;margin-bottom:4px}
ul{margin:6px 0;padding-left:18px}
li{margin:3px 0}
footer{margin-top:20px;padding-top:12px;border-top:1px solid var(--hc-line);color:var(--hc-ink-mute);font-size:12px}
@media print{body{background:#fff;padding:0}.sheet{border:none;border-radius:0;padding:0}}
`;

/** 总分环（内联 SVG） */
function ringSvg(value: number | null, label: string, sub: string, color: string): string {
  const size = 116;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = value == null ? 0 : Math.max(0, Math.min(100, value));
  const dash = (c * pct) / 100;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)} ${esc(sub)}">
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--hc-sunken)" stroke-width="${stroke}"/>
  ${
    value == null
      ? ''
      : `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`
  }
  <text x="50%" y="46%" text-anchor="middle" dominant-baseline="middle" font-size="32" font-weight="700" fill="var(--hc-ink)">${esc(label)}</text>
  <text x="50%" y="70%" text-anchor="middle" dominant-baseline="middle" font-size="13" fill="var(--hc-ink-mute)">${esc(sub)}</text>
</svg>`;
}

/** 折线图（内联 SVG）：折线 + 个人周期参考带（P25–P75）+ 中位数虚线 */
function lineSvg(values: number[], labels: string[], opt: { unit: string; color: string }): string {
  if (values.length < 2) return '';
  const w = 320;
  const h = 150;
  const padL = 40;
  const padR = 10;
  const padT = 14;
  const padB = 24;
  const band = personalBand(values);
  const min = Math.min(...values, band ? band.p25 : Infinity);
  const max = Math.max(...values, band ? band.p75 : -Infinity);
  const span = max - min || 1;
  const x = (i: number) => padL + (i / (values.length - 1)) * (w - padL - padR);
  const y = (v: number) => h - padB - ((v - min) / span) * (h - padT - padB);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${h - padB} ${pts} ${x(values.length - 1).toFixed(1)},${h - padB}`;
  const ticks = [min, (min + max) / 2, max];
  const first = labels[0] ?? '';
  const last = labels[labels.length - 1] ?? '';

  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="趋势折线图，单位 ${esc(opt.unit)}">
  ${ticks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${w - padR}" y2="${y(t).toFixed(1)}" stroke="var(--hc-sunken)" stroke-width="1"/>
  <text x="${padL - 6}" y="${y(t).toFixed(1)}" text-anchor="end" dominant-baseline="middle" font-size="10" fill="var(--hc-ink-mute)">${t.toFixed(t >= 100 ? 0 : 1)}</text>`,
    )
    .join('\n  ')}
  ${
    band
      ? `<rect x="${padL}" y="${y(band.p75).toFixed(1)}" width="${w - padL - padR}" height="${Math.max(1, y(band.p25) - y(band.p75)).toFixed(1)}" fill="#208EB6" opacity="0.14"/>
  <line x1="${padL}" y1="${y(band.median).toFixed(1)}" x2="${w - padR}" y2="${y(band.median).toFixed(1)}" stroke="#208EB6" stroke-width="1" stroke-dasharray="4 3"/>`
      : ''
  }
  <polygon points="${area}" fill="${opt.color}" opacity="0.10"/>
  <polyline points="${pts}" fill="none" stroke="${opt.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="${padL}" y="${h - 8}" font-size="10" fill="var(--hc-ink-mute)">${esc(first)}</text>
  <text x="${w - padR}" y="${h - 8}" text-anchor="end" font-size="10" fill="var(--hc-ink-mute)">${esc(last)}</text>
</svg>`;
}

function stats(values: number[]): string {
  if (values.length === 0) return '无有效数据';
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  return `均值 ${mean.toFixed(1)} · 最低 ${Math.min(...values).toFixed(1)} · 最高 ${Math.max(...values).toFixed(1)} · 有效 ${values.length} 天`;
}

const WATCH_CHART_FIELDS: {
  field: keyof WatchPersonReport['daily'][number];
  label: string;
  unit: string;
}[] = [
  { field: 'rhr', label: '静息心率', unit: 'bpm' },
  { field: 'hrAvg', label: '日均心率', unit: 'bpm' },
  { field: 'steps', label: '日步数', unit: '步' },
  { field: 'sleepMin', label: '睡眠时长', unit: '分钟' },
  { field: 'spo2Avg', label: '平均血氧', unit: '%' },
  { field: 'spo2Min', label: '最低血氧', unit: '%' },
  { field: 'respRate', label: '呼吸率', unit: '次/分' },
  { field: 'sdnn', label: 'SDNN', unit: 'ms' },
  { field: 'exerciseMin', label: '锻炼时长', unit: '分钟' },
];

function pageShell(title: string, body: string): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${esc(title)}</title>
<style>${BASE_STYLE}</style>
</head>
<body>
<div class="sheet">
${body}
</div>
</body>
</html>`;
}

/** 受试者（可穿戴周期数据）健康报告 → 自包含 HTML */
export function buildWatchReportHtml(person: WatchPersonReport): string {
  /* ⚠️ **必须和屏内走同一个函数**。
     源码包自己踩过这个坑：实时页走模型分（79），下载版走规则分（88），
     用户导出后看到分数变了。这里统一用 buildDisplayScore —— 模型分优先，
     规则分兜底，屏内导出必然一致。 */
  const score = buildDisplayScore(person, 'whole');
  const rule = score.rule;
  /* ⚠️ 分数环的颜色跟着**分数**走，不跟评级走。
     7 位受试者在 people.json 里评级都是「attention」，
     但 A 的总分 79 属于「提示」档 ——
     用评级色会出现「环是红的（差）、旁边 79 分（提示）」的自相矛盾。
     屏内（SubjectOverviewPage 的 ScoreRingMini）也是按分数着色的。 */
  const scoreColor =
    score.total == null
      ? GRADE_COLOR.insufficient
      : score.total >= 90
        ? '#1D6EA5'
        : score.total >= 70
          ? '#E8963A'
          : '#C4314E';
  const reportNo = `HR-${person.code}-${person.period.end.replace(/-/g, '')}`;

  const dimRows = score.dims
    .map((d) => {
      const color = STATUS_COLOR[d.status];
      const pct = d.score != null ? d.score : 0;
      /* 依据用模型理由（origin=model）或维度自带的判定说明 */
      const basis = d.reason ?? rule.dims.find((x) => x.key === d.key)?.skipReason ?? '未参与计算';
      const evidence =
        d.evidence && d.evidence.length
          ? `<br/><span class="muted">${d.evidence.map((e) => esc(e)).join('；')}</span>`
          : '';
      return `<tr>
  <td>${esc(d.title)}<span class="muted"> · 权重 ${Math.round((DIM_WEIGHTS[d.key] ?? 0) * 100)}%</span></td>
  <td style="width:34%"><div class="bar"><i style="width:${pct}%;background:${color}"></i></div></td>
  <td style="white-space:nowrap">${d.score != null ? `${d.score} 分` : '—'}</td>
  <td><span class="tag" style="border-color:${color};color:${color}">${esc(STATUS_LABEL[d.status])}</span></td>
  <td class="muted">${esc(basis)}${evidence}</td>
</tr>`;
    })
    .join('\n');

  const factorRows =
    rule.factors.length === 0
      ? '<p class="muted">本周期没有达到扣分阈值的因子。</p>'
      : `<table>
<thead><tr><th>因子</th><th>影响</th><th>依据</th></tr></thead>
<tbody>
${rule.factors
  .map(
    (f) => `<tr>
  <td>${esc(f.label)}<span class="muted"> · ${esc(f.dimTitle)}</span></td>
  <td style="white-space:nowrap">${f.kind === 'watch' ? '观察 · 不扣分' : `−${f.impact} 分`}</td>
  <td class="muted">${esc(f.basis)}</td>
</tr>`,
  )
  .join('\n')}
</tbody></table>`;

  const charts = WATCH_CHART_FIELDS.map((m) => {
    const pts = person.daily.filter((d) => d[m.field] != null);
    if (pts.length < 2) return '';
    const values = pts.map((d) => d[m.field] as number);
    const labels = pts.map((d) => d.date.slice(5));
    const src = fieldSource(person.code, m.field as string, person.sources);
    return `<div class="chart">
  <div class="cap">${esc(m.label)}（${esc(m.unit)}）</div>
  ${lineSvg(values, labels, { unit: m.unit, color: scoreColor })}
  <div class="muted">${esc(stats(values))}</div>
  <div class="muted">${src ? `来源：${esc(src.label)}（${esc(src.file)}）` : ''}</div>
</div>`;
  })
    .filter(Boolean)
    .join('\n');

  const advice = person.copy.advice
    .map(
      (a) => `<li><strong>${esc(a.title)}</strong>：${esc(a.text)}
  <div class="muted">依据：${esc(a.basis)}</div></li>`,
    )
    .join('\n');

  const unused = unusedExports(person.code, person.unused);
  const crossRows = CROSS_SOURCE_ROWS.map((row) => {
    const avail = row.available(person.code);
    return `<tr>
  <td>${esc(row.dim)}</td>
  <td>${esc(avail)}</td>
  <td class="muted">${esc(row.verdict)}</td>
</tr>`;
  }).join('\n');

  const body = `<header>
  <h1>${esc(person.label)} · 健康报告</h1>
  <p>
    <span class="tag warn">内部评审用导出</span>
    <span class="tag">${esc(GRADE_LABEL[person.grade])}</span>
    <span class="tag">报告编号 ${esc(reportNo)}</span>
  </p>
  <p class="muted">周期 ${esc(person.period.start)} ~ ${esc(person.period.end)}（${person.period.days} 天，有效 ${person.period.validDays} 天）· 数据源：可穿戴（${esc(person.formatLabel)}）；车端行程、体检报告未接入</p>
</header>

<section>
  <h2>本周期结论</h2>
  <div class="hero">
    ${ringSvg(
      score.total != null ? score.total : score.coveragePct,
      score.total != null ? String(score.total) : `${score.coveragePct}%`,
      score.total != null ? '总分' : '维度覆盖',
      scoreColor,
    )}
    <div class="txt">
      <div class="headline">${esc(person.copy.headline)}</div>
      <p class="muted">${esc(score.totalReason)}。分数只反映偏离幅度，不反映严重程度，仅作个人周期内的趋势参考。</p>
      <p class="muted">可判定维度 ${rule.countedDims}/${rule.dimCount} · 覆盖 ${rule.coveragePct}% · 需关注 ${rule.factors.length} 项</p>
    </div>
  </div>
  <ul>
    ${person.copy.summary.map((s) => `<li>${esc(s)}</li>`).join('\n    ')}
  </ul>
</section>

<section>
  <h2>分维得分与状态</h2>
  <table>
    <thead><tr><th>维度</th><th>得分</th><th>分值</th><th>状态</th><th>说明</th></tr></thead>
    <tbody>
${dimRows}
    </tbody>
  </table>
  <p class="muted">只有可判定的维度参与计算；不判定、数据不足、未接入的维度既不加分也不扣分。</p>
</section>

<section>
  <h2>需要关注（${score.factors.length}）</h2>
  ${factorRows}
</section>

<section>
  <h2>逐日趋势</h2>
  <p class="muted">蓝色带为个人周期参考带（P25–P75），虚线为中位数；不是临床参考区间。缺项表示该指标本次未接入或有效天数不足。</p>
  <div class="charts">
${charts || '<p class="muted">本次导出没有可用于绘图的逐日数据。</p>'}
  </div>
</section>

<section>
  <h2>建议与行动</h2>
  <ul>
${advice}
  </ul>
</section>

<section>
  <h2>同一维度，不同数据源</h2>
  <table>
    <thead><tr><th>维度</th><th>本对象手表侧</th><th>结论</th></tr></thead>
    <tbody>
${crossRows}
    </tbody>
  </table>
  ${
    unused.length > 0
      ? `<h3 style="margin-top:12px">导出中存在但本版未纳入结论的数据</h3>
  <ul>
    ${unused.map((u) => `<li>${esc(u.label)}（${esc(u.file)}）：${esc(u.why)}</li>`).join('\n    ')}
  </ul>`
      : ''
  }
</section>

<section>
  <h2>数据边界</h2>
  <ul>
    ${person.copy.boundary.map((b) => `<li>${esc(b)}</li>`).join('\n    ')}
  </ul>
  ${person.notes.length > 0 ? `<h3 style="margin-top:12px">口径与数据质量</h3><ul>\n    ${person.notes.map((n) => `<li>${esc(n)}</li>`).join('\n    ')}\n  </ul>` : ''}
  ${person.excluded.length > 0 ? `<h3 style="margin-top:12px">未接入项</h3><ul>\n    ${person.excluded.map((e) => `<li>${esc(e.field)}：${esc(e.reason)}</li>`).join('\n    ')}\n  </ul>` : ''}
</section>

<footer>
  ${esc(person.copy.sourceNote)}
  <p>本文件由演示系统生成，仅作健康趋势参考，不构成临床诊断或治疗依据。导出内容为内部评审用，交付通道仍以手机长图与车主 App PDF 为准。</p>
</footer>`;

  return pageShell(`${person.label} · 健康报告`, body);
}

/** 主驾（车端演示数据）健康报告 → 自包含 HTML */
export function buildDriverReportHtml(args: {
  scenario: DemoScenario;
  score: DualTrackScoreBreakdown;
  verdict: CoachVerdict;
  activeReport: StructuredAIReport;
  signalReport: SignalQualityReport;
}): string {
  const { scenario, score, verdict, activeReport, signalReport } = args;
  const reportNo = `HR-DRIVER-${scenario.tripDate.replace(/-/g, '')}`;
  const hrPoints = scenario.signals.filter((s) => s.hr != null);
  const hrValues = hrPoints.map((s) => s.hr as number);
  const hrLabels = hrPoints.map((s) => s.timestamp);

  const body = `<header>
  <h1>主驾 · 健康报告（车端演示数据）</h1>
  <p>
    <span class="tag warn">内部评审用导出</span>
    <span class="tag">报告编号 ${esc(reportNo)}</span>
  </p>
  <p class="muted">行程 ${esc(scenario.tripDate)} ${esc(scenario.tripTimeRange)}（${scenario.tripDurationMin} 分钟）· 数据源：车端行程${
    scenario.user.watchConnected ? ' + 可穿戴' : ''
  }${scenario.user.medicalHistory.length > 0 ? ' + 体检报告' : ''}</p>
</header>

<section>
  <h2>本次结论</h2>
  <div class="hero">
    ${ringSvg(
      score.isColdStartBuilding ? null : score.finalScore,
      score.isColdStartBuilding ? '建档中' : String(score.finalScore ?? '—'),
      score.isColdStartBuilding ? '暂不打分' : '综合评分',
      'var(--hc-brand)',
    )}
    <div class="txt">
      <div class="headline">${esc(verdict.headline)}</div>
      <p class="muted">心率有效覆盖率 ${signalReport.hrCoveragePct}% · 有效心率均值 ${num(signalReport.meanHrValid, 0)} bpm · ${esc(score.coverageText)}</p>
      <p class="muted">${verdict.evidence.map((e) => `${esc(e.label)}：${esc(e.value)}`).join(' · ')}</p>
    </div>
  </div>
</section>

<section>
  <h2>行程心率序列</h2>
  ${
    hrValues.length >= 2
      ? `<div class="chart">${lineSvg(hrValues, hrLabels, { unit: 'bpm', color: 'var(--hc-brand)' })}<div class="muted">${esc(stats(hrValues))}</div></div>`
      : '<p class="muted">本次行程没有可用于绘图的心率序列。</p>'
  }
  <p class="muted">行程数据为车端能力演示数据，不对应任何真实受试者。</p>
</section>

<section>
  <h2>数据客观事实</h2>
  <p>${esc(activeReport.facts)}</p>
</section>

<section>
  <h2>建议与行动</h2>
  <ul>
    ${activeReport.actionableAdvice.map((a) => `<li>${esc(a.text)}${a.citation ? `<div class="muted">依据：${esc(a.citation)}</div>` : ''}</li>`).join('\n    ')}
  </ul>
</section>

<footer>
  <p>${esc(activeReport.medicalBoundary)}</p>
  <p>本文件由演示系统生成，仅作健康趋势参考，不构成临床诊断或治疗依据。导出内容为内部评审用。</p>
</footer>`;

  return pageShell('主驾 · 健康报告（车端演示数据）', body);
}

/** 触发浏览器下载 */
export function downloadHtmlFile(filename: string, html: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** 受试者报告文件名：健康报告_受试者A_20250430.html */
export function watchReportFileName(person: WatchPersonReport): string {
  return `健康报告_${person.label.replace(/\s+/g, '')}_${person.period.end.replace(/-/g, '')}.html`;
}

export function driverReportFileName(scenario: DemoScenario): string {
  return `健康报告_主驾车端演示_${scenario.tripDate.replace(/-/g, '')}.html`;
}
