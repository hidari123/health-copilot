/**
 * 把「周期健康评分站点源码包」里的 people.json + 固化分析，转成本项目的
 * WatchPersonReport 数据文件。
 *
 * 用法：
 *   node scripts/build-watch-reports.mjs
 *
 * 输入（源码包内）：
 *   subjects-viz/src/data/people.json
 *   subjects-viz/src/defaultVerdicts.ts
 *
 * 输出：
 *   src/data/watchReportsV2.ts
 *
 * 说明：
 * - people.json 的 dims[].status 是**判定状态**，不含分数；分数来自固化分析
 *   （defaultVerdicts.ts 的模型分）。两者分开存，UI 层按分数区间着色，
 *   按 status 决定徽标。
 * - PDF《个人健康分析总报告》里的 9 条统计口径作为全局口径追加到每个人的 notes。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

/** 源码包位置：优先用环境变量，否则按默认路径找 */
const SRC_CANDIDATES = [
  process.env.WATCH_SRC_DIR,
  'C:/work/newsite/交付_周期健康评分站点源码/subjects-viz/src',
].filter(Boolean);

function findSrcDir() {
  for (const c of SRC_CANDIDATES) {
    if (fs.existsSync(path.join(c, 'data', 'people.json'))) return c;
  }
  throw new Error(
    `找不到 people.json。 tried:\n  ${SRC_CANDIDATES.join('\n  ')}\n` +
      `请设置环境变量 WATCH_SRC_DIR 指向 subjects-viz/src 目录。`,
  );
}

const srcDir = findSrcDir();
const people = JSON.parse(fs.readFileSync(path.join(srcDir, 'data', 'people.json'), 'utf8'));

/* ── 固化分析：defaultVerdicts.ts → JSON ────────────────────────────── */
function parseVerdicts() {
  const file = path.join(srcDir, 'defaultVerdicts.ts');
  if (!fs.existsSync(file)) return {};
  const text = fs.readFileSync(file, 'utf8');
  const start = text.indexOf('DEFAULT_VERDICTS');
  if (start < 0) return {};
  const body = text.slice(text.indexOf('{', start));

  /* 逐条抠出 "KEY": { ... } —— 用括号配平，不靠正则猜嵌套 */
  const out = {};
  const re = /"([A-G](?:@d\d+)?)"\s*:\s*\{/g;
  let m;
  while ((m = re.exec(body))) {
    const key = m[1];
    let i = re.lastIndex;
    let depth = 1;
    while (i < body.length && depth > 0) {
      const ch = body[i];
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      i++;
    }
    /* 抠出来的是「{ ... }」里面的内容，要补回外层大括号才是合法 JSON */
    const raw = body.slice(re.lastIndex, i - 1);
    try {
      out[key] = JSON.parse('{' + raw + '}');
    } catch (e) {
      console.warn(`  ! ${key} 解析失败：${e.message}`);
    }
  }
  return out;
}
const verdicts = parseVerdicts();

/* ── PDF《个人健康分析总报告》的 9 条统计口径 ────────────────────────── */
const PDF_METHODS = [
  '时间戳统一至 UTC+8，日汇总保留原日期。Apple 睡眠按起点加 12 小时归档。',
  '保留零分钟锻炼记录，缺失日不补零。',
  'B 的静息心率零值按缺测处理。',
  '档案内比较：周差等于后周中位数减前周中位数。',
  '按星期几配对时，仅纳入两周同一星期几均有有效记录的日期。',
  '差值按原始精度计算后四舍五入。',
  '逐晚剔除分析每次只排除一晚，分组时刻保持不变。',
  'C 的文件名标注 2026 年，时间戳对应 2025 年。该档案仅按月、日及时刻分析。',
  'E 的步数明细比平台日汇总高 60.1%，平台合并规则未知，重复计数所占比例无法确定。',
];

/** 只对相关档案生效的口径（其余档案写进去是误导） */
const PDF_METHOD_SCOPE = {
  B: [PDF_METHODS[2]],
  C: [PDF_METHODS[7]],
  E: [PDF_METHODS[8]],
};

/** 本批数据的整体规模，写进每个人的「我」页 */
const BATCH_INFO = {
  files: 194,
  filesWithData: 161,
  rows: 349519,
  batch: '2026 年 12 月 21 日',
  report: '2026 年 12 月 23 日',
  version: '2.2',
};

/* ── 逐日数据：补齐所有可选字段（null 缺省） ──────────────────────── */
const DAILY_FIELDS = [
  'rhr', 'hrAvg', 'steps', 'sleepMin', 'spo2Avg', 'spo2Min', 'respRate', 'sdnn', 'exerciseMin',
  'hrMin', 'hrMax', 'deepMin', 'remMin', 'lightMin', 'awakeMin', 'inBedMin', 'napMin',
  'activeKcal', 'standHours', 'workoutCount', 'workoutMin', 'stressAvg', 'wearSamples',
  'hrvMs', 'skinTemp', 'wristTemp', 'recovery', 'strain',
  'sleepDebtMin', 'sleepPerf', 'sleepEff', 'sleepConsist', 'daylightMin', 'vitality',
];

function normDaily(raw) {
  const p = { date: raw.date };
  for (const f of DAILY_FIELDS) p[f] = raw[f] ?? null;
  return p;
}

/* ── 数据指纹：判断固化分析是否过期 ──────────────────────────────────
 *
 * ⚠️ 源码包的 `fingerprint` 是 `hash(提示词版本 | 模型名 | 完整提示词文本)` ——
 *    哈希的是**提示词**，不是数据。那串哈希我们复现不出来。
 *
 * 所以本项目用**自己的口径**：
 *   - 构建时（这里）算一遍数据指纹，存进 `dataFingerprint`
 *   - 运行时算同样的指纹，和 `dataFingerprint` 比
 *   - 不一致 → 数据变了但分析没重新生成 → 标「已过期」
 *
 * 源码包的 `fingerprint` 原样保留（`srcFingerprint`），用于追溯这份分析
 * 是哪次提示词跑出来的。 */
function fnv1a(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

function dataFingerprint(s) {
  const parts = [s.code, s.period.start, s.period.end, String((s.daily || []).length)];
  for (const d of s.dims) {
    for (const r of d.rows || []) {
      parts.push(`${r.field}:${r.value ?? 'null'}:${r.days ?? '-'}`);
    }
  }
  return fnv1a(parts.join('|'));
}

/* ── 每个受试者 ──────────────────────────────────────────────────────── */
function buildPerson(s) {
  const dims = s.dims.map((d) => ({
    key: d.key,
    title: d.title,
    status: d.status,
    reason: d.reason || undefined,
    rows: d.rows.map((r) => ({
      field: r.field,
      label: r.label,
      value: r.value ?? null,
      days: r.days ?? undefined,
      min: r.min ?? undefined,
      max: r.max ?? undefined,
      note: r.note || undefined,
    })),
    trends: (d.trends || []).map((t) => ({
      field: t.field,
      label: t.label,
      first: t.first,
      second: t.second,
      diffPct: t.diffPct,
      direction: t.direction,
      firstRange: t.firstRange,
      secondRange: t.secondRange,
    })),
  }));

  const sources = {};
  for (const [field, v] of Object.entries(s.sources || {})) {
    sources[field] = { label: v.label, file: v.file, note: v.note || undefined };
  }

  const extras = (s.extras || []).map((e) => ({
    label: e.label,
    value: e.value,
    unit: e.unit,
    note: e.note || undefined,
    source: e.source || undefined,
    days: e.days ?? undefined,
  }));

  const unused = (s.unused || []).map((u) => ({
    label: u.label,
    file: u.file,
    why: u.why,
  }));

  /* 口径 = 该人自己的 notes + PDF 里与该档案相关的口径 */
  const scoped = PDF_METHOD_SCOPE[s.code] || [];
  const notes = [...(s.notes || []), ...scoped];

  const fp = dataFingerprint(s);
  const personVerdicts = {};
  for (const key of [s.code, `${s.code}@d14`, `${s.code}@d7`]) {
    const v = verdicts[key];
    if (!v) continue;
    personVerdicts[key] = {
      fingerprint: v.fingerprint,
      dataFingerprint: fp,
      model: v.model,
      createdAt: v.createdAt,
      warnings: v.warnings || [],
      overall: v.verdict.overall,
      analysis: v.verdict.analysis,
      dims: v.verdict.dims.map((d) => ({
        key: d.key,
        title: d.title,
        status: d.status,
        score: d.score ?? null,
        reason: d.reason || undefined,
        evidence: d.evidence || [],
      })),
    };
  }

  return {
    code: s.code,
    label: s.label,
    formatLabel: s.formatLabel,
    grade: s.grade,
    period: s.period,
    dims,
    anomalies: s.anomalies || [],
    excluded: s.excluded || [],
    notes,
    daily: (s.daily || []).map(normDaily),
    copy: s.copy,
    sources,
    unused,
    extras,
    longDaily: (s.longDaily || []).map(normDaily),
    spanDays: s.span?.days ?? 0,
    verdicts: personVerdicts,
  };
}

const reports = people.map(buildPerson);

/* ── 输出 TS ─────────────────────────────────────────────────────────── */
function ts(v, indent = 0) {
  return JSON.stringify(v, null, 2)
    .split('\n')
    .map((line, i) => (i === 0 ? line : ' '.repeat(indent) + line))
    .join('\n');
}

const banner = `/**
 * 本文件由 scripts/build-watch-reports.mjs 自动生成，请勿手改。
 *
 * 数据来源：
 *   - 周期健康评分站点源码包 / subjects-viz/src/data/people.json（7 位受试者）
 *   - 周期健康评分站点源码包 / subjects-viz/src/defaultVerdicts.ts（21 份固化分析）
 *   - 小鹏健康管家《个人健康分析总报告》PDF（9 条统计口径，按档案作用域附加）
 *
 * 重新生成：node scripts/build-watch-reports.mjs
 */
import type { WatchPersonReport } from '../types/watchReport';

/** 本批数据的整体规模（来源：PDF 第 2 页） */
export const WATCH_BATCH_INFO = ${ts(BATCH_INFO)} as const;

/** PDF《个人健康分析总报告》表 1：七份档案的观察结果与对照分析 */
export const PDF_ARCHIVE_COMPARE: Record<string, { a: string; b: string }> = ${ts(
  {
    A: {
      a: '4 月 7–13 日与 14–20 日，每日锻炼时长中位数从 35 分钟降至 13 分钟。',
      b: '按相同星期几配对，共 5 对日期有手表步数。锻炼时长中位数从 30 降至 17 分钟，降幅缩小 9 分钟。',
    },
    B: {
      a: '9 月 17–23 日与 24–30 日，日均心率中位数分别为 72 和 86 次/分。',
      b: '限定为两周均有静息读数的 5 对日期，日均心率中位数从 71 升至 74 次/分，差值从 14 缩至 3。',
    },
    C: {
      a: '以 02:28 分组，较早组 13 晚、较晚组 14 晚，睡眠时长中位数分别为 449 和 314.5 分钟。',
      b: '逐次剔除一晚后，27 次复算中较晚组的睡眠时长中位数均较短，差值为 111 至 158 分钟。',
    },
    D: {
      a: '9 月两周各有 6 晚记录。睡眠起点极差从 74.2 缩至 46.0 分钟。',
      b: '中间一半记录的跨度（四分位距）从 16.1 增至 22.6 分钟，与极差的变化方向相反。',
    },
    E: {
      a: '11 月步数明细合计 365,512 步，平台日汇总合计 228,353 步。',
      b: '两种汇总相差 137,159 步，明细合计高出 60.1%。30 天中有 27 天的明细包含两个来源标识。',
    },
    F: {
      a: '11 月 30 日起的两周，主要睡眠时长中位数增加 94 分钟，设备恢复分中位数下降 24 个百分点。',
      b: '比较起点后移两天，主要睡眠时长的增幅仍为 94 分钟，恢复分中位数转为上升 24 个百分点。',
    },
    G: {
      a: '10 月有 30 天活动汇总，6 天达到设备设定的每日 15 分钟锻炼目标。',
      b: '819 条跑速和 752 条跑步功率记录均来自 10 月 17 日。剔除该日后，锻炼时长中位数从 8.5 降至 8 分钟。',
    },
  },
  2,
)};

/**
 * PDF《个人健康分析总报告》表 12：11 个健康维度的记录范围与分析结果。
 * tier：ok = 有专项评估可量化；warn = 仅有间接指标；none = 无专项评估数据。
 */
export interface PdfDimCoverage {
  tier: 'ok' | 'warn' | 'none';
  scope: string;
  finding: string;
}

export const PDF_DIM_COVERAGE: Record<string, PdfDimCoverage> = ${ts(
  {
    心血管: {
      tier: 'ok',
      scope: 'B 有 30 天日均心率，24 天有有效静息心率',
      finding: '全月日均心率中位数 74 次/分，静息心率中位数 53 次/分。缺少可核验的血压记录。',
    },
    呼吸系统: {
      tier: 'ok',
      scope: 'D 有呼吸频率及血氧记录，F 有周期汇总',
      finding: 'D 配对后两周呼吸频率中位数均为 17.50 次/分，F 两周均为 13.8 次/分。',
    },
    睡眠健康: {
      tier: 'ok',
      scope: 'C 有 27 晚睡眠，D 有 16 晚明确分期，E 有 38 段睡眠',
      finding: 'C 的睡眠时长中位数为 370 分钟。E 有 6 天仅记录未分期片段，未纳入分期睡眠统计。',
    },
    运动健康: {
      tier: 'ok',
      scope: 'A 与 G 分别有 26 天和 30 天活动汇总',
      finding: 'A 有 12 天达到 30 分钟目标，G 有 6 天达到 15 分钟目标。两份档案采用不同设备目标。',
    },
    疲劳与恢复: {
      tier: 'ok',
      scope: 'F 有 138 个已结束且含主要睡眠的周期',
      finding:
        '设备恢复分的周差随观察期变化。本批数据没有同步的主观疲劳评价或驾驶状态记录。',
    },
    心理健康: {
      tier: 'warn',
      scope: 'E 有 27 天设备压力日值，中位数为 25',
      finding: '资料未给出压力值量表定义，也没有独立心理测评结果。',
    },
    中医辨析: { tier: 'none', scope: '现有导出缺少与该维度相匹配的专项评估', finding: '未计算相应评分。' },
    女性健康: { tier: 'none', scope: '现有导出缺少与该维度相匹配的专项评估', finding: '未计算相应评分。' },
    代谢系统: { tier: 'none', scope: '现有导出缺少与该维度相匹配的专项评估', finding: '未计算相应评分。' },
    消化系统: { tier: 'none', scope: '现有导出缺少与该维度相匹配的专项评估', finding: '未计算相应评分。' },
    血液健康: { tier: 'none', scope: '现有导出缺少与该维度相匹配的专项评估', finding: '未计算相应评分。' },
  },
  2,
)};

/** 7 位受试者（数据来自脱敏后的穿戴周期报告） */
export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ${ts(reports, 2)};
`;

const outFile = path.join(repoRoot, 'src', 'data', 'watchReportsV2.ts');
fs.writeFileSync(outFile, banner, 'utf8');

const kv = Object.keys(reports.reduce((a, r) => ({ ...a, ...r.verdicts }), {}));
console.log(`✓ 写出 ${path.relative(repoRoot, outFile)}`);
console.log(`  受试者 ${reports.length} 人：${reports.map((r) => `${r.code}(${r.label})`).join(' ')}`);
console.log(`  固化分析 ${kv.length} 份：${kv.join(' ')}`);
console.log(
  `  口径总数 ${reports.reduce((a, r) => a + r.notes.length, 0)} 条　` +
    `数据来源字段 ${reports.reduce((a, r) => a + Object.keys(r.sources).length, 0)} 项　` +
    `未纳入 ${reports.reduce((a, r) => a + r.unused.length, 0)} 项　` +
    `平台专有 ${reports.reduce((a, r) => a + r.extras.length, 0)} 项`,
);
