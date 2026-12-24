import { useMemo, useState } from 'react';
import { Lightbulb, Volume2, VolumeX } from 'lucide-react';
import {
  HcHeroCard,
  HcMetricCard,
  HcStatusPill,
  HcTrendPill,
  fmtSleepDuration,
} from '../design/components/hcUi';
import { HcWindowSwitch } from '../design/components/HcWindowSwitch';
import { DemoNote } from '../design/ReviewMode';
import type { HcStatus } from '../design';
import { buildDisplayScore, scoreTone } from '../engine/watchScore';
import type { WatchWindow } from '../engine/watchScore';
import type { WatchPersonReport } from '../types/watchReport';
import type { ThemeMode, ViewportMode } from '../types/health';

/**
 * 受试者总览（第八阶段重做）。
 *
 * ## 首屏只放 3 件事
 *
 * 车机内容区只有 **976×483** 逻辑 px（实测），又宽又矮，只能放 2 行内容。
 * 之前的版本把「完整度体检 + 问候 + 8 个维度卡 + 需要关注 + 今日贴士 + 口径」
 * 全塞进一个长页 —— 首屏只能看到一句 headline 和一个分数环，
 * **8 个维度一个都看不到**。
 *
 * 现在首屏只有：
 *   ① 今天最需要知道的 **1 件事**（状态最差的维度）
 *   ② **4 个关键数字**
 *   ③ 上次行程摘要
 *
 * ## 零按钮
 *
 * 屏内不放任何按钮 —— 打印 / 导出 / 切人 / 切周期全归外侧产品栏。
 * （用户要求：「不要删功能，可以挪动到外侧产品栏但是先不要删掉」）
 */

interface SubjectOverviewPageProps {
  /** 统计窗口（整周期 / 近 14 天 / 近 7 天）—— **屏内**总分旁切换 */
  watchWindow?: WatchWindow;
  /** 切换统计窗口 */
  onChangeWatchWindow?: (w: WatchWindow) => void;
  person: WatchPersonReport;
  viewport: ViewportMode;
  theme: ThemeMode;
  onOpenReport: () => void;
  speechSupported?: boolean;
  speaking?: boolean;
  onSpeak?: () => void;
  onStopSpeak?: () => void;
}

/**
 * 维度 → 一句话问题（hero 标题用）。
 *
 * ⚠️ 不是维度名，是「问题」——
 * 「睡眠」只说了部位，「睡眠不足」才说了结论。
 */
/**
 * 把文字里的「N 分钟」换算成「N 小时」（只换**显示**，不改数据）。
 *
 * ⚠️ 只换**睡眠时长**那类分钟数 —— 别的「分钟」（如「32 分钟」行程时长）
 *    不是小时量纲，换了会错。
 *    判据：数字 > 60 才换算；≤60 不到 1 小时，保持分钟更好读。
 */
function minutesToHoursInText(text: string): string {
  return text.replace(/(\d+(?:\.\d+)?)\s*分钟/g, (full, numStr: string) => {
    const n = parseFloat(numStr);
    if (!Number.isFinite(n) || n < 60) return full;
    return `${(n / 60).toFixed(1)} 小时`;
  });
}

const PROBLEM: Record<string, Record<string, string>> = {
  cardio: { attention: '心率偏高', notice: '心率需留意', ok: '心率平稳' },
  sleep: { attention: '睡眠不足', notice: '睡眠需留意', ok: '睡眠平稳' },
  activity: { attention: '活动量不足', notice: '活动量需留意', ok: '活动量平稳' },
  hrv: { attention: '心率变异性偏低', notice: '心率变异性需留意', ok: '心率变异性平稳' },
  respiration: { attention: '呼吸率异常', notice: '呼吸率需留意', ok: '呼吸平稳' },
  spo2: { attention: '血氧偏低', notice: '血氧需留意', ok: '血氧平稳' },
  temp: { attention: '体温异常', notice: '体温需留意', ok: '体温平稳' },
  stress: { attention: '压力偏高', notice: '压力需留意', ok: '压力平稳' },
};

/** 主角 = 状态最差的维度（不是分数最低的 —— 状态已经编码了严重度） */
const STATUS_RANK: Record<HcStatus, number> = {
  attention: 0,
  notice: 1,
  ok: 2,
  not_judged: 3,
  insufficient: 4,
  missing: 5,
};

/** 首屏展示的 4 个关键指标（有数据就上，没有就跳过） */
const KEY_FIELDS = ['rhr', 'sdnn', 'steps', 'respRate'] as const;

const greetingOf = (): string => {
  const h = new Date().getHours();
  if (h < 6) return '凌晨好';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
};

export function SubjectOverviewPage({
  person,
  watchWindow = 'whole',
  onChangeWatchWindow,
  viewport,
  theme,
  onOpenReport,
  speechSupported = false,
  speaking = false,
  onSpeak,
  onStopSpeak,
}: SubjectOverviewPageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  /* 建议卡的「加入待办」反馈 —— 演示态 */
  const [adviceToast, setAdviceToast] = useState<string | null>(null);

  /* 屏内展示用分数 —— 模型分优先，规则分兜底 */
  const score = useMemo(() => buildDisplayScore(person, watchWindow), [person, watchWindow]);

  /* 主角：状态最差的维度 */
  const hero = useMemo(() => {
    const candidates = score.dims.filter((d) => d.score != null);
    if (!candidates.length) return null;
    return [...candidates].sort((a, b) => {
      const ra = STATUS_RANK[a.status] ?? 9;
      const rb = STATUS_RANK[b.status] ?? 9;
      if (ra !== rb) return ra - rb;
      return (a.score ?? 100) - (b.score ?? 100);
    })[0];
  }, [score.dims]);

  /* 主角的主指标行（第一个有值的） */
  const heroRow = useMemo(() => {
    if (!hero) return null;
    const dim = person.dims.find((d) => d.key === hero.key);
    return dim?.rows.find((r) => r.value != null) ?? null;
  }, [hero, person.dims]);

  /* 主角的趋势 */
  const heroTrend = useMemo(() => {
    if (!hero) return undefined;
    const dim = person.dims.find((d) => d.key === hero.key);
    const t = dim?.trends?.[0];
    if (!t) return undefined;
    return { dir: t.direction, pct: t.diffPct, suffix: '后半段' };
  }, [hero, person.dims]);

  /* 4 个关键指标 */
  /* 首屏的 1 条今日建议 —— 取 advice[0]。
     ⚠️ 只有一条，不是三条 —— 首屏的规矩是「3 件事」：
     主角卡（结论）+ 4 个关键数字 + 1 条建议。
     三条建议会把「上次行程」挤出 483px 折线。 */
  const heroAdvice = person.copy?.advice?.[0] ?? null;

  const keyMetrics = useMemo(() => {
    const out: {
      field: string;
      label: string;
      value: number | null;
      unit: string;
      days?: number;
      trend?: { dir: 'up' | 'down' | 'flat'; pct?: number; suffix?: string };
      note?: string;
    }[] = [];
    for (const f of KEY_FIELDS) {
      for (const dim of person.dims) {
        const row = dim.rows.find((r) => r.field === f);
        if (!row || row.value == null) continue;
        const tr = dim.trends?.find((t) => t.field === f);
        out.push({
          field: f,
          label: row.label,
          value: row.value,
          unit: '',
          days: row.days,
          trend: tr ? { dir: tr.direction, pct: tr.diffPct, suffix: '后半段' } : undefined,
          note: row.note,
        });
        break;
      }
      if (out.length >= 4) break;
    }
    return out;
  }, [person.dims]);

  const tone = scoreTone(score.total);
  const status = (hero?.status ?? 'ok') as HcStatus;

  return (
    <div className="space-y-2">
      {/* 问候行 —— 日期在右 */}
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-title font-bold leading-tight text-ink dark:text-hc-d-ink">
          {greetingOf()}，{person.label}
        </h2>
        <span className="shrink-0 text-tag text-ink-muted dark:text-hc-d-ink-mute">
          {person.period.end}
        </span>
      </div>

      {/* ① 主角卡：今天最需要知道的 1 件事 */}
      {hero && heroRow && (
        <HcHeroCard className="px-5 py-3">
          <div className={`flex items-start gap-4 ${isMobile ? 'flex-col' : ''}`}>
            <div className="min-w-0 flex-1">
              {/* ⚠️ 四行压成两行：
                  [状态药丸] + [标题]      → 同一行
                  [指标值]   + [趋势胶囊]  → 同一行
                  原来竖排 4 行，主角卡 247px，把「上次行程」挤出首屏 58px。 */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <HcStatusPill status={status} />
                <h3 className="text-emph font-bold leading-tight text-ink dark:text-hc-d-ink">
                  {(PROBLEM[hero.key] ?? {})[status] ?? hero.title}
                </h3>
                {onSpeak && (
                  <button
                    type="button"
                    onClick={speaking ? onStopSpeak : onSpeak}
                    disabled={!speechSupported}
                    aria-label={speaking ? '停止播报' : '语音播报结论'}
                    data-hc-icon
                    className="shrink-0 rounded-btn p-1 text-ink-muted transition hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
                  >
                    {speaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                )}
              </div>
              {/* ⚠️ 四行压成两行：
                  [状态药丸] + [标题]      → 同一行
                  [指标值]   + [趋势胶囊]  → 同一行
                  原来竖排 4 行，主角卡 247px，把「上次行程」挤出首屏 58px。 */}
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-body text-ink-soft dark:text-hc-d-ink-soft">
                  {heroRow.label.replace(/\s*\(.*?\)/, '')}
                </span>
                {/* ⚠️ 睡眠时长按**小时**显示（用户要求「把多长分钟换算成小时」）。
                    只换**屏幕上这个数字和单位** ——
                    依据文字、参考区间（420–540 分钟）仍是分钟口径，
                    换了那些句子会读不通（「4.7 小时低于 420–540 分钟」）。 */}
                {heroRow.field === 'sleepMin' ? (
                  <>
                    <span className="text-emph font-bold tabular-nums tracking-[-0.02em] text-ink dark:text-hc-d-ink">
                      {fmtSleepDuration(heroRow.value).value}
                    </span>
                    <span className="text-meta text-ink-muted dark:text-hc-d-ink-mute">
                      {fmtSleepDuration(heroRow.value).unit}
                      {heroRow.days != null && ` · ${heroRow.days} 天`}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-emph font-bold tabular-nums tracking-[-0.02em] text-ink dark:text-hc-d-ink">
                      {heroRow.value?.toFixed(
                        ['rhr', 'hrAvg', 'sdnn', 'respRate', 'spo2Avg', 'spo2Min'].includes(
                          heroRow.field,
                        )
                          ? 1
                          : 0,
                      )}
                    </span>
                    <span className="text-meta text-ink-muted dark:text-hc-d-ink-mute">
                      {(heroRow.label.match(/\((.*?)\)/) ?? ['', ''])[1]}
                      {heroRow.days != null && ` · ${heroRow.days} 天`}
                    </span>
                  </>
                )}
                {heroTrend && (
                  <HcTrendPill dir={heroTrend.dir} pct={heroTrend.pct} suffix={heroTrend.suffix} />
                )}
              </div>
            </div>

            {/* 分数环 */}
            <div className={`flex shrink-0 items-center gap-3 ${isMobile ? 'w-full' : ''}`}>
              <ScoreRingMini total={score.total} tone={tone} size={112} />
              <div className="min-w-0">
                <div className="text-tag text-ink-muted dark:text-hc-d-ink-mute">
                  {score.total == null ? '本期不给总分' : '总分'}
                </div>
                {score.total != null && (
                  <div className="text-meta text-ink-muted dark:text-hc-d-ink-mute">
                    {score.judged}/{score.dimCount} 维度可判定
                  </div>
                )}
                {/* ⚠️ 第八阶段末：统计窗口切换器**放进屏内**（总分下面）——
                    用户明确说「整周期 14天 7天的这种放在首页总分那里
                    放车机/手机里面 这个是属于用户自己切换的」。
                    之前按「产品侧外移」放外侧栏 —— 那条规则针对的是
                    导出/打印这类**产品功能入口**，统计窗口是**内容筛选**。 */}
                {onChangeWatchWindow && (
                  <HcWindowSwitch
                    value={watchWindow}
                    onChange={onChangeWatchWindow}
                    size="sm"
                    className="mt-1"
                  />
                )}
              </div>
            </div>
          </div>

          {/* 数据来源行 —— 放在卡内最底部，和主体之间用一条细线隔开。
              单独占一行会占 34px，把「上次行程」挤出首屏（实测超出 34px）。 */}
          {/* ⚠️ 手机竖屏（386px）放不下整行 ——
              「逐条记录型导出 · 2025-03-31 ~ 2025-04-30 · 有效 31/31 天」在 20px 下要 ~430px，
              truncate 后变成「2025-04-3…」，日期看不全。
              手机上只显示「格式 · 起止」，有效天数移到别处（首屏本来也看不到）。 */}
          <div className="mt-1.5 flex items-center gap-2 border-t border-hc-brand/15 pt-1.5 text-meta leading-tight text-ink-muted dark:border-hc-d-line dark:text-hc-d-ink-mute">
            <span className="min-w-0 truncate">
              {person.formatLabel} · {person.period.start} ~ {person.period.end}
            </span>
            {!isMobile && (
              <span className="shrink-0 whitespace-nowrap">
                · 有效 {person.period.validDays}/{person.period.days} 天
              </span>
            )}
            <DemoNote as="span" className="shrink-0 whitespace-nowrap">
              · 非车端实测
            </DemoNote>
          </div>
        </HcHeroCard>
      )}

      {/* ══ ② 今日建议（1 条）═══════════════════════════════════════════
          《健康服务方案需求与设计》PDF 第 5 节「对 XP 健康报告的启发」：
          屏序第 6 屏是「建议与行动：3 条以内个性化建议，每条挂动作按钮」，
          路线 A 核心体验链第 3 步是「**给一条今日可执行的建议（不是科普）**」。

          首屏只放 **1 条** —— 首屏的规矩是「3 件事」：
          主角卡（结论） + 4 个关键数字 + 1 条建议。多放就挤掉「上次行程」。

          ⚠️ 4 张指标卡因此**下移**（用户要求）——
          建议卡 ~76px，指标卡整体往下挪这么多。 */}
      {heroAdvice && (
        /* ⚠️ 首屏空间很紧 —— 这张卡必须**矮**。
           原来把 advice.text 整段放进来，在 800px 宽的内容区里折成 2 行，
           整张卡 223px，把 4 张指标卡和「上次行程」全挤出 483px 折线（实测）。
           现在只留「标题 + 依据（1 行截断）+ 动作按钮」，
           advice.text 的完整版在报告页「建议与行动」里。 */
        /* ⚠️ 第八阶段末：底色从 `bg-hc-brand/8`（8% 蓝，几乎是白）改成**实底蓝**。
           用户反馈「这张卡片不明显 建议的这个模块需要突出 吸引眼球」——
           8% 的底色跟白卡几乎分不出来，等于没有强调。
           建议是首屏唯一「要你做点什么」的东西，用品牌实底 + 白字最抓眼。 */
        <section className="rounded-[20px] bg-hc-brand px-4 py-2.5 shadow-card dark:bg-hc-d-brand-ink">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-4 w-4 shrink-0 text-white/85" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2 leading-tight">
                <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-meta font-semibold leading-tight text-white">
                  今日建议
                </span>
                <span className="truncate text-body font-bold leading-tight text-white">
                  {heroAdvice.title}
                </span>
              </div>
              {/* ⚠️ text-meta 的 lineHeight 是 1.7（20×1.7=34px/行）——
                  首屏空间紧张，这里收紧到 1.35（27px），两行省 14px。
                  ⚠️ 依据里的「284.3 分钟」也换成小时（用户要求「这里分钟也改成小时」）。 */}
              <div className="truncate text-meta leading-[1.35] text-white/80">
                依据：{minutesToHoursInText(heroAdvice.basis)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAdviceToast(`已加入待办：${heroAdvice.title}（演示）`)}
              className="shrink-0 rounded-btn border border-white/70 bg-white/15 px-2.5 py-1 text-meta font-medium text-white transition hover:bg-white/25"
            >
              {heroAdvice.actionLabel}
            </button>
          </div>
          {adviceToast && (
            <p className="mt-1.5 truncate rounded-btn bg-white/20 px-2.5 py-1 text-meta text-white">
              {adviceToast}
            </p>
          )}
        </section>
      )}

      {/* ③ 4 个关键数字 */}
      {keyMetrics.length > 0 && (
        <div className={`hc-grid-wrap`}>
          <div className={`hc-grid-auto ${isMobile ? 'hc-cols-2' : 'hc-cols-4'} gap-2.5`}>
            {keyMetrics.map((m) => (
              <HcMetricCard
                key={m.field}
                field={m.field}
                label={m.label}
                value={m.value}
                unit={m.unit}
                days={m.days}
                trend={m.trend}
                note={m.note}
                /* 点指标卡 → 跳报告页看这个维度的明细。
                   ⚠️ 第八阶段回归修复：旧版 MetricOverviewCard 带 onClick={onOpenReport}，
                   重做成 HcMetricCard 时漏了，用户反馈「卡片点不动」。 */
                onClick={onOpenReport}
              />
            ))}
          </div>
        </div>
      )}

      {/* ④ 上次行程摘要 */}
      <div className="flex items-center gap-3 rounded-[20px] bg-hc-brand/10 px-4 py-3 dark:bg-hc-d-sunken">
        <span className="shrink-0 text-meta font-medium text-ink-muted dark:text-hc-d-ink-mute">
          上次行程
        </span>
        <span className="min-w-0 truncate text-body font-semibold text-ink dark:text-hc-d-ink">
          32 分钟 · 心率负荷偏高
        </span>
        <span className="ml-auto shrink-0 text-meta text-ink-muted dark:text-hc-d-ink-mute">
          今天 08:12
        </span>
      </div>

      {isDark && <div className="h-1" />}
    </div>
  );
}

/** 迷你分数环 —— 124px，按分数区间着色 */
function ScoreRingMini({
  total,
  tone,
  size = 124,
}: {
  total: number | null;
  tone: { color: string };
  size?: number;
}) {
  const R = 52;
  const C = 2 * Math.PI * R;
  const ratio = total == null ? 0 : Math.max(0, Math.min(1, total / 100));
  const offset = C * (1 - ratio);

  if (total == null) {
    return (
      <div
        className="grid shrink-0 place-items-center rounded-full border border-hc-d-line text-center"
        style={{ height: size, width: size }}
      >
        <div className="px-2 text-meta font-semibold leading-tight text-ink-muted">不给总分</div>
      </div>
    );
  }

  return (
    <div
      className="relative shrink-0"
      style={{ height: size, width: size }}
      role="img"
      aria-label={`总分 ${total}`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(120,180,190,.24)" strokeWidth={9} />
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke={tone.color}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-number font-bold leading-none tabular-nums tracking-[-0.02em] text-ink dark:text-hc-d-ink">
          {total}
        </div>
      </div>
    </div>
  );
}
