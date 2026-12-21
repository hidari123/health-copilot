import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ChevronRight,
  Droplets,
  FileDown,
  Footprints,
  HeartPulse,
  MoonStar,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { CompletenessGrid, type CompletenessRow } from './ReportVisuals';
import { MetricOverviewCard } from './MetricOverviewCard';
import { fieldSource } from '../data/watchSources';
import { DIM_WEIGHTS, buildPersonScore } from '../engine/watchScore';
import type { WatchGrade, WatchPersonReport } from '../types/watchReport';
import type { ThemeMode, ViewportMode } from '../types/health';

interface SubjectOverviewPageProps {
  person: WatchPersonReport;
  viewport: ViewportMode;
  theme: ThemeMode;
  onOpenReport: () => void;
  onOpenExport: () => void;
  speechSupported?: boolean;
  speaking?: boolean;
  onSpeak?: () => void;
  onStopSpeak?: () => void;
}

const GRADE_META: Record<WatchGrade, { label: string; chip: string }> = {
  ok: { label: '平稳', chip: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  notice: { label: '提示', chip: 'bg-sky-50 text-sky-700 border-sky-200' },
  attention: { label: '关注', chip: 'bg-amber-50 text-amber-700 border-amber-200' },
  insufficient: { label: '数据不足', chip: 'bg-slate-100 text-slate-600 border-slate-200' },
};

interface CardSpec {
  field: keyof WatchPersonReport['daily'][number];
  dimKey: string;
  label: string;
  unit: string;
  digits: number;
  icon: LucideIcon;
  color: string;
  /** 展示换算：睡眠按小时 */
  scale?: number;
}

/** 概览卡优先级：按此顺序取前 5 个有逐日数据的指标。 */
const CARD_SPECS: CardSpec[] = [
  {
    field: 'rhr',
    dimKey: 'cardio',
    label: '静息心率',
    unit: 'bpm',
    digits: 0,
    icon: HeartPulse,
    color: '#E11D48',
  },
  {
    field: 'sleepMin',
    dimKey: 'sleep',
    label: '睡眠时长',
    unit: '小时',
    digits: 1,
    icon: MoonStar,
    color: '#6366F1',
    scale: 1 / 60,
  },
  {
    field: 'steps',
    dimKey: 'activity',
    label: '日步数',
    unit: '步',
    digits: 0,
    icon: Footprints,
    color: '#0D9488',
  },
  {
    field: 'spo2Avg',
    dimKey: 'spo2',
    label: '平均血氧',
    unit: '%',
    digits: 1,
    icon: Droplets,
    color: '#0EA5E9',
  },
  {
    field: 'sdnn',
    dimKey: 'hrv',
    label: 'SDNN',
    unit: 'ms',
    digits: 1,
    icon: Activity,
    color: '#8B5CF6',
  },
  {
    field: 'respRate',
    dimKey: 'respiration',
    label: '呼吸率',
    unit: '次/分',
    digits: 1,
    icon: Wind,
    color: '#14B8A6',
  },
  {
    field: 'hrAvg',
    dimKey: 'cardio',
    label: '日均心率',
    unit: 'bpm',
    digits: 0,
    icon: HeartPulse,
    color: '#F43F5E',
  },
  {
    field: 'exerciseMin',
    dimKey: 'activity',
    label: '锻炼时长',
    unit: '分钟',
    digits: 0,
    icon: Timer,
    color: '#F59E0B',
  },
  {
    field: 'spo2Min',
    dimKey: 'spo2',
    label: '最低血氧',
    unit: '%',
    digits: 1,
    icon: Droplets,
    color: '#0284C7',
  },
];

const COMPLETENESS_ROWS: CompletenessRow[] = [
  { field: 'rhr', label: '静息心率' },
  { field: 'hrAvg', label: '日均心率' },
  { field: 'steps', label: '步数' },
  { field: 'sleepMin', label: '睡眠时长' },
  { field: 'spo2Avg', label: '平均血氧' },
  { field: 'spo2Min', label: '最低血氧' },
  { field: 'respRate', label: '呼吸率' },
  { field: 'sdnn', label: 'SDNN' },
  { field: 'exerciseMin', label: '锻炼时长' },
];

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
  viewport,
  theme,
  onOpenReport,
  onOpenExport,
  speechSupported = false,
  speaking = false,
  onSpeak,
  onStopSpeak,
}: SubjectOverviewPageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const [showDetail, setShowDetail] = useState(false);

  const score = useMemo(() => buildPersonScore(person), [person]);
  const grade = GRADE_META[person.grade];

  const card = isDark
    ? 'border-[#2B3A55] bg-[#162033] text-slate-100'
    : 'border-[#E6E3DC] bg-white text-slate-900 shadow-sm';
  const subText = 'text-ink-muted';
  const bandColor = isDark ? '#38BDF8' : '#0EA5E9';

  // 健康概览：按优先级取前 5 个有逐日数据的指标
  const cards = useMemo(() => {
    return CARD_SPECS.map((spec) => {
      const values = person.daily
        .map((p) => p[spec.field] as number | null)
        .filter((v): v is number => v != null);
      if (values.length < 2) return null;
      const dim = person.dims.find((d) => d.key === spec.dimKey);
      const counted = !!dim && ['ok', 'notice', 'attention'].includes(dim.status);
      const mean = values.reduce((s, v) => s + v, 0) / values.length;
      const shown = spec.scale ? mean * spec.scale : mean;
      const src = fieldSource(person.code, spec.field as string);
      return {
        key: spec.field as string,
        spec,
        values,
        valueText: shown.toFixed(spec.digits),
        footer: `${src ? src.label : '可穿戴导出'} · ${values.length} 天${counted ? '' : ' · 不判定'}`,
      };
    })
      .filter((c): c is NonNullable<typeof c> => c != null)
      .slice(0, 5);
  }, [person]);

  const topFactors = score.factors.slice(0, 3);

  return (
    <div className="space-y-3.5">
      {/* 状态条：数据源 / 周期 / 覆盖 */}
      <div className="flex flex-wrap items-center gap-2 text-tag">
        <span className="inline-flex items-center gap-1.5 rounded-pill bg-[#0D9488]/12 px-2.5 py-1 font-semibold text-[#0D9488]">
          <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
          可穿戴数据 · {person.formatLabel} · 非车端实测
        </span>
        <span
          className={`rounded-pill border px-2.5 py-1 ${isDark ? 'border-[#2B3A55]' : 'border-[#E6E3DC]'}`}
        >
          周期 {person.period.start} ~ {person.period.end}
        </span>
        <span
          className={`rounded-pill border px-2.5 py-1 ${isDark ? 'border-[#2B3A55]' : 'border-[#E6E3DC]'}`}
        >
          可判定 {score.countedDims}/{score.dimCount} 维度 · 覆盖 {score.coveragePct}%
        </span>
      </div>

      {/* 问候 + 一句话结论 + 两个动作 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-[240px] flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold leading-tight">
                {greetingOf()}，{person.label}
              </h2>
              <span
                className={`rounded-pill border px-2 py-0.5 text-tag font-semibold ${grade.chip}`}
              >
                {grade.label}
              </span>
              <span className={`text-tag ${subText}`}>
                {score.total != null ? `${score.total} 分` : `覆盖 ${score.coveragePct}%`}
              </span>
            </div>

            <div className="mt-1.5 flex items-start gap-2">
              <p className="text-verdict font-semibold leading-snug">{person.copy.headline}</p>
              {onSpeak && (
                <button
                  type="button"
                  onClick={speaking ? onStopSpeak : onSpeak}
                  disabled={!speechSupported}
                  aria-label={speaking ? '停止播报' : '语音播报结论'}
                  className="mt-0.5 shrink-0 rounded-btn p-1 text-ink-muted transition hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"
                >
                  {speaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              )}
            </div>

            <p className={`mt-1 text-tag ${subText}`}>{score.totalReason}。</p>
          </div>
        </div>

        <div className={`mt-3 flex flex-wrap gap-2 ${isMobile ? 'flex-col' : 'items-center'}`}>
          <button
            type="button"
            onClick={onOpenReport}
            className={`inline-flex h-10 items-center justify-center rounded-pill bg-[#073A78] px-4 text-body font-semibold text-white transition hover:bg-[#0E4F9E] ${
              isMobile ? 'w-full' : ''
            }`}
          >
            查看健康报告
          </button>
          <button
            type="button"
            onClick={onOpenExport}
            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-pill border border-[#0D9488] px-4 text-body font-semibold text-[#0D9488] transition hover:bg-[#0D9488]/10 ${
              isMobile ? 'w-full' : ''
            }`}
          >
            <FileDown className="h-3.5 w-3.5" />
            生成健康报告文件
          </button>
        </div>
      </section>

      {/* 健康概览：5 张指标卡 */}
      <section>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-title font-bold">健康概览</h3>
            <span className={`text-tag ${subText}`}>
              周期均值 · 有效 {person.period.validDays}/{person.period.days} 天
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex items-center gap-0.5 text-tag font-semibold text-[#073A78] transition hover:underline dark:text-sky-300"
          >
            全部指标
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {cards.map((c) => (
            <MetricOverviewCard
              key={c.key}
              icon={c.spec.icon}
              iconColor={c.spec.color}
              label={c.spec.label}
              value={c.valueText}
              unit={c.spec.unit}
              series={c.values}
              trendColor={c.spec.color}
              bandColor={bandColor}
              footer={c.footer}
              isDark={isDark}
              onClick={onOpenReport}
            />
          ))}
        </div>
        <p className={`mt-1.5 text-tag ${subText}`}>
          卡片下方为逐日趋势，底色带是个人周期参考带（P25–P75），不是临床参考区间；标「不判定」的指标本周期不参与结论。
        </p>
      </section>

      {/* 需要关注：最多 3 条 */}
      {topFactors.length > 0 && (
        <section>
          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h3 className="text-title font-bold">需要你关注（{score.factors.length}）</h3>
          </div>
          <div className="space-y-2">
            {topFactors.map((f) => (
              <div
                key={f.key}
                className={`flex items-start justify-between gap-3 rounded-card border px-3 py-2.5 ${card}`}
              >
                <div className="min-w-0">
                  <div className="text-body font-semibold">{f.label}</div>
                  <div className={`mt-0.5 truncate text-tag ${subText}`}>依据：{f.basis}</div>
                </div>
                <span
                  className={`shrink-0 rounded-pill border px-2 py-0.5 text-tag font-semibold ${
                    f.kind === 'watch'
                      ? 'border-slate-300 bg-slate-100 text-slate-600'
                      : 'border-amber-300 bg-amber-50 text-amber-700'
                  }`}
                >
                  {f.kind === 'watch' ? '观察' : `−${f.impact} 分`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 今日贴士：1 条 */}
      {person.copy.advice.length > 0 && (
        <section className={`rounded-card border p-3.5 ${card}`}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <h3 className="text-body font-bold">今日贴士</h3>
          </div>
          <p className="mt-1.5 text-body font-semibold">{person.copy.advice[0].title}</p>
          <p className={`mt-0.5 text-note leading-relaxed ${subText}`}>
            {person.copy.advice[0].text}
          </p>
          <p className={`mt-1 text-tag ${subText}`}>依据：{person.copy.advice[0].basis}</p>
        </section>
      )}

      {/* 数据边界与口径：默认收起 */}
      <section className={`rounded-card border p-3.5 ${card}`}>
        <button
          type="button"
          onClick={() => setShowDetail((v) => !v)}
          className="flex w-full items-center justify-between gap-2 text-left"
        >
          <span className="text-body font-bold">
            数据边界与口径
            <span className={`ml-2 text-tag font-normal ${subText}`}>
              未接入 {person.excluded.length} 项 · 口径说明 {person.notes.length} 条
            </span>
          </span>
          <ChevronRight
            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${showDetail ? 'rotate-90' : ''}`}
          />
        </button>

        {showDetail && (
          <div className="mt-3 space-y-3">
            <div>
              <div className="text-body font-semibold">逐日数据完整度</div>
              <p className={`mt-0.5 text-tag ${subText}`}>一格一天；整行浅灰表示该指标本次未接入</p>
              <div className="mt-2">
                <CompletenessGrid daily={person.daily} rows={COMPLETENESS_ROWS} isDark={isDark} />
              </div>
            </div>

            <ul className={`space-y-1 text-tag leading-relaxed ${subText}`}>
              {person.copy.boundary.map((b) => (
                <li key={b}>· {b}</li>
              ))}
            </ul>

            {person.excluded.length > 0 && (
              <div>
                <div className="text-body font-semibold">未接入项</div>
                <ul className={`mt-1 space-y-1 text-tag leading-relaxed ${subText}`}>
                  {person.excluded.map((e) => (
                    <li key={e.field}>
                      · {e.field}：{e.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {person.notes.length > 0 && (
              <div>
                <div className="text-body font-semibold">口径说明</div>
                <ul className={`mt-1 space-y-1 text-tag leading-relaxed ${subText}`}>
                  {person.notes.map((n) => (
                    <li key={n}>· {n}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className={`text-tag ${subText}`}>
              维度权重：
              {Object.entries(DIM_WEIGHTS)
                .map(
                  ([k, w]) =>
                    `${person.dims.find((d) => d.key === k)?.title ?? k} ${Math.round(w * 100)}%`,
                )
                .join(' · ')}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
