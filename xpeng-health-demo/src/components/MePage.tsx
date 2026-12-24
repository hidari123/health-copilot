import { useMemo } from 'react';
import {
  ChevronRight,
  Database,
  Download,
  FileHeart,
  Printer,
  ShieldCheck,
  Users,
  Bell,
  FileWarning,
} from 'lucide-react';
import { CoverageBar, DemoOnly, InfoTip } from '../design';
import { DemoNote } from '../design/ReviewMode';
import type { ThemeMode, ViewportMode } from '../types/health';
import type { WatchPersonReport } from '../types/watchReport';
import { buildDisplayScore } from '../engine/watchScore';
import type { WatchWindow } from '../engine/watchScore';
import { PDF_ARCHIVE_COMPARE, PDF_DIM_COVERAGE, WATCH_BATCH_INFO } from '../data/watchReportsV2';

/**
 * 「我」页（第八阶段重做）。
 *
 * ## 这一页现在是「这份报告的数据从哪来」
 *
 * 之前这页只有几个入口（导出/打印/家庭成员），看不出结论怎么来的。
 * 第八阶段接入了 7 份真实档案 + 《个人健康分析总报告》PDF，
 * 最有价值的三类信息原来**完全没有出口**：
 *
 *   ① 数据来源 —— 结论用了哪几个文件（7 人里 E 有 10 个文件、F 有 3 个）
 *   ② 未纳入 —— 哪些数据存在但没参与计算，为什么
 *   ③ 口径 —— 这个人的数据有哪些特殊处理（静息心率零值、文件名年份与时间戳不符…）
 *
 * 这三块是「可追溯」的落点 —— 没有它们，报告只是一堆数字。
 */
interface MePageProps {
  /** 统计窗口（整周期 / 近 14 天 / 近 7 天）—— 外侧产品栏切换 */
  watchWindow?: WatchWindow;
  person: WatchPersonReport;
  theme: ThemeMode;
  viewport: ViewportMode;
  /** 最近一次数据同步时间（下拉刷新后更新）。 */
  lastSyncAt?: Date | null;
  onOpenReport: () => void;
  onOpenExport: () => void;
  onOpenPrint: () => void;
}

/**
 * 《个人健康分析总报告》里的 9 条通用口径。
 *
 * ⚠️ 这 9 条是**整批 7 份档案共用**的（睡眠怎么归集、单位怎么换算、
 * 缺测怎么处理…），和 person.notes（这个人特有的处理）是两回事。
 * 设计稿 §3.5 要求两者都展示，但分开标注。
 *
 * 数据来源：《个人健康分析总报告》PDF 的「口径说明」章节。
 */
const PDF_CALIBERS = [
  '步数按来源分别求和后取最大值，避免手表与手机重复计数',
  '时间戳统一至 UTC+8，日汇总保留原日期',
  '睡眠按夜归集：18:00 后归当日、12:00 前归前一夜，12–18 点单列为小睡',
  '缺失日不按零计入，不参与均值与趋势计算',
  '该导出只提供 SDNN，没有 RMSSD；报告统一使用 SDNN 口径',
  '锻炼时长与运动时长按导出字段原值统计，不做归一化',
  '静息心率零值按缺测处理',
  '文件名标注的年份与时间戳年份不一致时，以时间戳为准',
  '平台日聚合表与明细表并存时，优先用平台聚合值，明细表只作校验',
];

export function MePage({
  person,
  watchWindow = 'whole',
  theme,
  viewport,
  lastSyncAt,
  onOpenReport,
  onOpenExport,
  onOpenPrint,
}: MePageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const score = useMemo(() => buildDisplayScore(person, watchWindow), [person, watchWindow]);

  const card = isDark
    ? 'border-hc-d-line bg-hc-d-card text-slate-100'
    : 'border-hc-line bg-white text-hc-ink dark:text-hc-d-ink shadow-card';

  /* ── 数据来源：按文件去重（同一文件里的多个指标只算一个来源）──
     ⚠️ `person.sources` 是 **Map**（键=字段名），不是数组 ——
     直接 `for...of` 会抛「person.sources is not iterable」。 */
  const sourceEntries = useMemo(() => Object.values(person.sources ?? {}), [person.sources]);

  const sources = useMemo(() => {
    /* ⚠️ 标签也要去重 —— hrAvg/hrMin/hrMax 三个字段的 label 都是
       「平台心率日聚合表」，不去重会显示成
       「平台心率日聚合表 · 平台心率日聚合表 · 平台心率日聚合表」。 */
    const byFile = new Map<string, { file: string; labels: string[]; fields: number }>();
    for (const s of sourceEntries) {
      const key = s.file || s.label;
      const cur = byFile.get(key);
      if (cur) {
        cur.fields += 1;
        if (!cur.labels.includes(s.label)) cur.labels.push(s.label);
      } else {
        byFile.set(key, { file: s.file, labels: [s.label], fields: 1 });
      }
    }
    return [...byFile.values()].sort((a, b) => a.file.localeCompare(b.file));
  }, [sourceEntries]);

  /* ── 口径说明 ── */
  const notes = person.notes ?? [];

  /* ── 换口径复核（PDF 表 1）──
     ⚠️ 第八阶段末：这两个洞察区块已从**报告页**移除（用户要求），
     数据挪到这里 —— 「我」页本来就是数据溯源页，
     口径复核属于口径，不属于报告结论。 */
  const archiveCompare = PDF_ARCHIVE_COMPARE[person.code];

  /* ── 11 个健康维度里能算几个（PDF 表 12）── */
  const cov = useMemo(() => {
    const e = Object.entries(PDF_DIM_COVERAGE);
    return {
      ok: e.filter(([, v]) => v.tier === 'ok').length,
      warn: e.filter(([, v]) => v.tier === 'warn').length,
      none: e.filter(([, v]) => v.tier === 'none').length,
      total: e.length,
    };
  }, []);

  const rows: {
    key: string;
    icon: typeof Database;
    label: string;
    value?: string;
    onClick?: () => void;
    tip?: string;
  }[] = [
    {
      key: 'family',
      icon: Users,
      label: '家庭成员',
      value: '2 人',
      onClick: onOpenReport,
    },
    {
      key: 'focus',
      icon: Bell,
      label: '我的关注',
      value: score.factors.length > 0 ? `${score.factors.length} 项` : '暂无',
      onClick: onOpenReport,
    },
    {
      key: 'source',
      icon: Database,
      label: '数据来源与授权',
      value: lastSyncAt
        ? `${person.formatLabel} · ${lastSyncAt.toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })} 同步`
        : person.formatLabel,
      onClick: onOpenReport,
      tip: '可穿戴设备的导出数据。断开授权后不再接收新记录，已有数据仍保留在端侧。手机端下拉可重新读取本地数据源。',
    },
    {
      key: 'export',
      icon: Download,
      label: '导出健康报告',
      onClick: onOpenExport,
    },
    {
      key: 'print',
      icon: Printer,
      label: '打印 / 存为 PDF',
      onClick: onOpenPrint,
    },
  ];

  return (
    <div className={`space-y-3.5 ${isMobile ? 'pb-2' : ''}`}>
      {/* ══ who 卡 ══ */}
      <section className={`rounded-[20px] border p-4 ${card}`}>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-semibold ${
              isDark ? 'bg-hc-d-line text-slate-200' : 'bg-hc-brand/12 text-hc-brand-ink'
            }`}
          >
            {person.label.slice(-1)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-title font-bold">{person.label}</div>
            <div className="mt-0.5 text-meta text-ink-muted">
              <span className="block truncate">
                {person.period.start} ~ {person.period.end}
              </span>
              <span className="block truncate">{person.formatLabel}</span>
            </div>
          </div>
          {score.total != null && (
            <div className="shrink-0 text-right">
              <div className="text-number font-bold leading-none tabular-nums text-ink dark:text-hc-d-ink">
                {score.total}
              </div>
              <div className="mt-0.5 text-meta text-ink-muted">总分</div>
            </div>
          )}
        </div>

        <div className="mt-3">
          <CoverageBar
            pct={score.coveragePct}
            covered={person.period.validDays}
            total={person.period.days}
            note={`${score.judged}/${score.dimCount} 个维度可判定`}
          />
        </div>
      </section>

      {/* ══ ① 数据来源 ══ */}
      <section className={`rounded-[20px] border p-4 ${card}`}>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-body font-bold text-ink dark:text-hc-d-ink">这份报告用了哪些数据</h3>
          <span className="shrink-0 text-meta text-ink-muted">
            {sources.length} 个文件 · {sourceEntries.length} 个字段
          </span>
        </div>

        {sources.length === 0 ? (
          /* ⚠️ A/B/D 的 sources 是空的（people.json 没给逐字段来源）——
             设计稿 §3.5 规定回退到 copy.sourceNote，
             不能显示成「没有来源」—— 那会让用户以为数据没有出处。 */
          <p className="mt-2 text-meta leading-relaxed text-ink-soft dark:text-hc-d-ink-soft">
            {person.copy?.sourceNote ?? '该档案没有逐字段来源清单 —— 导出文件本身即单一来源。'}
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {sources.map((s) => (
              <li key={s.file} className="flex items-baseline gap-2">
                <code
                  className="shrink-0 truncate rounded bg-hc-brand/10 px-1.5 py-0.5 font-mono text-meta text-hc-brand-ink"
                  title={s.file}
                >
                  {s.file}
                </code>
                <span className="min-w-0 flex-1 truncate text-meta text-ink-muted">
                  {s.labels.join(' · ')}
                  {s.fields > s.labels.length && `（${s.fields} 个指标）`}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* 本批规模 —— 这批数据一共多大 */}
        <div className="mt-2.5 border-t border-hc-brand/15 pt-2 text-meta text-ink-muted dark:text-hc-d-ink-mute">
          本批规模　{WATCH_BATCH_INFO.files} 个文件（{WATCH_BATCH_INFO.filesWithData} 含数据）·
          {WATCH_BATCH_INFO.rows.toLocaleString('en-US')} 行
        </div>

        {/* 平台专有字段（E/F 才有）*/}
        {(person.extras?.length ?? 0) > 0 && (
          <div className="mt-2.5 border-t border-hc-brand/15 pt-2">
            <div className="text-meta font-semibold text-ink-soft dark:text-hc-d-ink-soft">
              平台专有字段（不参与维度计分）
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {person.extras!.map((e) => (
                <span
                  key={e.label}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-hc-brand/10 px-2.5 py-1 text-meta text-ink-soft dark:text-hc-d-ink-soft"
                  title={e.note}
                >
                  {e.label}
                  <b className="font-bold tabular-nums text-ink dark:text-hc-d-ink">
                    {e.value}
                    {e.unit}
                  </b>
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ══ ② 未纳入 ══ */}
      {(person.unused?.length ?? 0) > 0 && (
        <section className={`rounded-[20px] border p-4 ${card}`}>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="flex items-center gap-2 text-body font-bold text-ink dark:text-hc-d-ink">
              <FileWarning className="h-4 w-4 shrink-0 text-hc-notice" aria-hidden="true" />
              哪些数据没算进去
            </h3>
            <span className="shrink-0 text-meta text-ink-muted">{person.unused!.length} 项</span>
          </div>
          {/* ⚠️ 手机竖屏（386px）三列（名称 | 原因 | 文件）放不下 ——
              原因文字被挤成 4 行竖排（实测「最大摄氧量 VO2max 仅 4 条记 / 录，不足以 / 形成个人对 / 照与本周期」）。
              手机上改成两层：名称 + 文件一行，原因独占一行。 */}
          <ul className="mt-2 space-y-2">
            {person.unused!.map((u) => (
              <li key={u.label} className="text-meta leading-relaxed">
                <div className="flex items-baseline gap-2">
                  <span className="min-w-0 flex-1 font-medium text-ink-soft dark:text-hc-d-ink-soft">
                    {u.label}
                  </span>
                  <code
                    className="shrink-0 truncate font-mono text-meta text-ink-muted"
                    title={u.file}
                  >
                    {u.file}
                  </code>
                </div>
                <div className="mt-0.5 text-ink-muted">{u.why}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ══ ③ 口径 ══
          设计稿 §3.5：口径说明 = `notes[]` + PDF 的 9 条口径。
          9 条是**整批通用**的（睡眠怎么归集、单位怎么换算…），
          notes 是**这个人特有**的（文件名年份与时间戳不符…）。
          两者分开标注，不能混成一坨。 */}
      {(notes.length > 0 || PDF_CALIBERS.length > 0) && (
        <section className={`rounded-[20px] border p-4 ${card}`}>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-body font-bold text-ink dark:text-hc-d-ink">口径说明</h3>
            <span className="shrink-0 text-meta text-ink-muted">
              {notes.length} 条本人口径 + {PDF_CALIBERS.length} 条通用口径
            </span>
          </div>

          {/* 换口径复核 —— 来源：《个人健康分析总报告》表 1。
              每个结论都附一次敏感性复核：换一种统计口径后，结论变不变。 */}
          {archiveCompare && (
            <div className="mt-2.5 rounded-[14px] border border-hc-brand/20 bg-hc-brand/5 p-3">
              <div className="text-meta font-bold text-hc-brand-ink">
                这个结论换个口径还成立吗
                <span className="ml-1 font-normal text-ink-muted">来源：表 1</span>
              </div>
              <div className="mt-2 grid gap-2">
                <div>
                  <div className="text-meta font-semibold text-ink-soft">观察结果</div>
                  <p className="mt-0.5 text-meta leading-relaxed text-ink-muted">
                    {archiveCompare.a}
                  </p>
                </div>
                <div>
                  <div className="text-meta font-semibold text-hc-notice">换口径后</div>
                  <p className="mt-0.5 text-meta leading-relaxed text-ink-muted">
                    {archiveCompare.b}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-meta leading-relaxed text-ink-muted">
                两栏结论相反，说明该结论依赖口径，不应当作稳定判定。
              </p>
            </div>
          )}

          {notes.length > 0 && (
            <>
              <div className="mt-1.5 text-meta font-semibold text-ink-soft dark:text-hc-d-ink-soft">
                这个人的特殊处理
              </div>
              <ul className="mt-1 space-y-1.5">
                {notes.map((n) => (
                  <li
                    key={n}
                    className="flex gap-2 text-meta leading-relaxed text-ink-soft dark:text-hc-d-ink-soft"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hc-brand"
                    />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-1.5 text-meta font-semibold text-ink-soft dark:text-hc-d-ink-soft">
            这批数据统一的口径
          </div>
          <ul className="mt-1 space-y-1.5">
            {PDF_CALIBERS.map((c) => (
              <li
                key={c}
                className="flex gap-2 text-meta leading-relaxed text-ink-muted dark:text-hc-d-ink-mute"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50"
                />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ══ 入口列表 ══ */}
      <section className={`rounded-[20px] border p-2 ${card}`}>
        {rows.map((r, i) => {
          const Icon = r.icon;
          return (
            <button
              key={r.key}
              type="button"
              onClick={r.onClick}
              className={`hc-focus flex w-full items-start gap-3 rounded-[10px] px-3 py-3 text-left transition hover:bg-hc-sunken ${
                i > 0 ? 'border-t border-hc-line' : ''
              }`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-body font-medium text-ink">{r.label}</span>
                {r.value && (
                  <span className="mt-0.5 block text-meta text-ink-muted">{r.value}</span>
                )}
              </span>
              {r.tip && <InfoTip text={r.tip} align="right" />}
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            </button>
          );
        })}
      </section>

      {/* ══ 维度覆盖（PDF 表 12）══ */}
      <section className={`rounded-[20px] border p-4 ${card}`}>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-body font-bold text-ink dark:text-hc-d-ink">
            11 个健康维度里，我们能算几个
          </h3>
          <span className="shrink-0 text-meta text-ink-muted">
            完整 {cov.ok} · 有限 {cov.warn} · 无 {cov.none}
          </span>
        </div>
        <p className="mt-1.5 text-meta leading-relaxed text-ink-muted">
          {cov.none} 个维度没有专项评估数据（不是「没问题」，是「没数据」）。
        </p>
      </section>

      {/* ══ 口径与版本 ══ */}
      <section className={`rounded-[20px] border p-4 ${card}`}>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-hc-brand" aria-hidden="true" />
          <span className="text-body font-semibold">关于与口径版本</span>
        </div>
        <p className="mt-2 text-meta leading-[1.7] text-ink-soft">
          本结果仅作健康趋势参考，不构成临床诊断。分数是个人纵向相对分，不是健康评级；
          缺测不按零计入，未参与计算的维度显示「不判定」。
        </p>
        <div className="mt-2 flex items-center gap-2 text-meta text-ink-muted">
          <FileHeart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>HC-W3.0 · D · {person.period.end}</span>
          <DemoNote as="span" className="ml-auto">
            非车端实测
          </DemoNote>
          <DemoOnly>
            <span>演示环境</span>
          </DemoOnly>
        </div>
      </section>
    </div>
  );
}
