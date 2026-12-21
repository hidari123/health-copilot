import { useState } from 'react';
import { ChevronDown, ChevronUp, GitBranch, ListChecks, ShieldAlert } from 'lucide-react';
import type { TripReportData } from '../engine/tripReportBuilder';
import type { ThemeMode, ViewportMode } from '../types/health';

interface ReportModulesSectionProps {
  data: TripReportData;
  theme: ThemeMode;
  viewport: ViewportMode;
}

function gradeChip(grade: string | undefined): string {
  if (!grade) return 'bg-slate-200/70 text-ink-soft dark:bg-slate-700 dark:text-ink-muted';
  if (grade === '需就医') return 'bg-red-500/15 text-red-700 dark:text-red-300';
  if (grade === '关注') return 'bg-amber-500/15 text-amber-800 dark:text-amber-300';
  if (grade === '本次不出方向')
    return 'bg-slate-200/70 text-ink-soft dark:bg-slate-700 dark:text-ink-muted';
  return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
}

/** 报告正文：模块明细 / 需就医条件 / 三层建议 / 数据与边界 / 生成链路与规则命中 / 三条底线 */
export function ReportModulesSection({ data, theme, viewport }: ReportModulesSectionProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const [showRules, setShowRules] = useState(false);

  const cardSurface = isDark
    ? 'border-[#24324B] bg-[#162033] text-slate-100'
    : 'border-[#E6E3DC] bg-white text-slate-900 shadow-sm';
  const subSurface = isDark ? 'bg-slate-900/60' : 'bg-slate-50/90';
  const muted = 'text-ink-soft dark:text-ink-muted';

  return (
    <div className="space-y-4">
      {/* 模块明细 */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <div className="mb-3">
          <h3 className="text-sm font-bold text-[#073A78] dark:text-white">报告正文 · 模块明细</h3>
          <p className={`text-[11px] ${muted}`}>
            每个模块只写有依据的条目；数据不足时标「无法判定」，不写「正常」
          </p>
        </div>

        <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {data.modules.map((m) => (
            <div key={m.id} className={`rounded-xl p-3.5 ${subSurface}`}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#073A78] px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {m.index}
                </span>
                <span className="text-xs font-bold text-[#073A78] dark:text-sky-300">
                  {m.title}
                </span>
                {m.grade && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${gradeChip(m.grade)}`}
                  >
                    {m.grade}
                  </span>
                )}
              </div>
              <dl className="space-y-1">
                {m.rows.map((r) => (
                  <div
                    key={r.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-[11px]"
                  >
                    <dt className={muted}>{r.label}</dt>
                    <dd className="text-right font-medium text-slate-700 dark:text-slate-200">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {(m.notes ?? []).map((n, i) => (
                <p
                  key={i}
                  className="mt-2 border-l-2 border-[#0D9488] pl-2 text-[10px] leading-relaxed text-ink-muted"
                >
                  {n}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 需就医三条条件逐条状态 */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <div className="mb-2.5 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-600" />
          <h3 className="text-sm font-bold text-[#073A78] dark:text-white">
            需就医三条条件逐条状态
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] text-ink-muted dark:border-[#24324B]">
                <th className="py-1.5 pr-2 font-semibold">条件</th>
                <th className="px-2 py-1.5 font-semibold">状态</th>
                <th className="py-1.5 pl-2 font-semibold">判定依据</th>
              </tr>
            </thead>
            <tbody>
              {data.conditions.map((c) => (
                <tr key={c.name} className="border-b border-slate-100 dark:border-[#24324B]/60">
                  <td className="py-2 pr-2">{c.name}</td>
                  <td className="px-2 py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        c.state === 'hit'
                          ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                          : c.state === 'na'
                            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {c.state === 'hit' ? '命中' : c.state === 'na' ? '无法判定' : '未命中'}
                    </span>
                  </td>
                  <td className={`py-2 pl-2 text-[11px] ${muted}`}>{c.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-ink-muted">
          报告级档位取各模块最高档；「未命中」不等于「正常」，数据时长或通道不足的条件仍为无法判定。
        </p>
      </div>

      {/* 原因与三层建议 */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <div className="mb-2.5">
          <h3 className="text-sm font-bold text-[#073A78] dark:text-white">原因与三层建议</h3>
          <p className={`text-[11px] ${muted}`}>
            行为级先做、自测级连续观察、就医级只描述生理情形不点名疾病
          </p>
        </div>
        <div className="space-y-2.5">
          {data.advice.map((a, i) => (
            <div key={i} className={`flex items-start gap-2.5 rounded-xl p-3 ${subSurface}`}>
              <span
                className={`mt-0.5 shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold text-white ${
                  a.level === '就医级'
                    ? 'bg-red-600'
                    : a.level === '自测级'
                      ? 'bg-[#0D9488]'
                      : 'bg-[#073A78]'
                }`}
              >
                {a.level}
              </span>
              <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {a.text}
                {a.source && (
                  <div className="mt-1 text-[10px] text-ink-muted">指南出处：{a.source}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 数据与边界声明 */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <div className="mb-2.5">
          <h3 className="text-sm font-bold text-[#073A78] dark:text-white">数据与边界声明</h3>
          <p className={`text-[11px] ${muted}`}>全局口径，不依赖任何单一模块</p>
        </div>
        <dl className="space-y-1.5">
          {data.dataBoundary.map((r) => (
            <div key={r.label} className="flex flex-wrap items-baseline gap-2 text-xs">
              <dt className="w-32 shrink-0 text-[11px] text-ink-muted">{r.label}</dt>
              <dd className="flex-1 text-slate-700 dark:text-slate-200">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-[11px] text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <strong>免责声明：</strong>
          {data.disclaimer}
        </div>
      </div>

      {/* 生成链路与规则命中明细（默认折叠） */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-[#0D9488]" />
            <h3 className="text-sm font-bold text-[#073A78] dark:text-white">
              生成链路与规则命中明细
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowRules((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              isDark
                ? 'border-[#24324B] bg-[#0E1525] text-sky-300 hover:bg-slate-800'
                : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#073A78] hover:bg-slate-100'
            }`}
          >
            <span>{showRules ? '收起明细' : '展开规则明细'}</span>
            {showRules ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <div className={`mt-3 grid gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-5'}`}>
          {data.pipeline.map((p) => (
            <div
              key={p.step}
              className={`rounded-xl border p-2.5 text-[11px] ${
                p.hit
                  ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/30'
                  : isDark
                    ? 'border-slate-700/80 bg-slate-900/40'
                    : 'border-slate-200/80 bg-slate-50/70'
              }`}
            >
              <div className="font-mono text-[10px] text-ink-muted">{p.step}</div>
              <div className="font-semibold text-[#073A78] dark:text-sky-300">{p.title}</div>
              <div className={`mt-0.5 ${muted}`}>{p.detail}</div>
            </div>
          ))}
        </div>

        {showRules && (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 text-[11px] text-ink-muted dark:border-[#24324B]">
                  <th className="py-1.5 pr-2 font-semibold">规则</th>
                  <th className="px-2 py-1.5 font-semibold">结果</th>
                  <th className="py-1.5 pl-2 font-semibold">说明</th>
                </tr>
              </thead>
              <tbody>
                {data.rules.map((r) => (
                  <tr key={r.rule} className="border-b border-slate-100 dark:border-[#24324B]/60">
                    <td className="py-2 pr-2">{r.rule}</td>
                    <td className="px-2 py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          r.result === '命中'
                            ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                            : r.result === '无法判定'
                              ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {r.result}
                      </span>
                    </td>
                    <td className={`py-2 pl-2 text-[11px] ${muted}`}>{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] text-ink-muted">
              <ListChecks className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                大模型的位置：只负责把既定结论转成可读文案与非病理诱因表述，不参与数值计算与方向判定，不得新增、修改、删除任何方向。
              </span>
            </p>
          </div>
        )}
      </div>

      {/* 三条底线 */}
      <div className={`rounded-2xl border p-4 ${cardSurface}`}>
        <h3 className="mb-2.5 text-sm font-bold text-[#073A78] dark:text-white">三条底线</h3>
        <div className={`grid gap-2.5 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {data.bottomLines.map((b) => (
            <div key={b.title} className={`rounded-xl p-3 ${subSurface}`}>
              <div className="mb-1 text-xs font-bold text-[#073A78] dark:text-sky-300">
                {b.title}
              </div>
              <p className={`text-[11px] leading-relaxed ${muted}`}>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
