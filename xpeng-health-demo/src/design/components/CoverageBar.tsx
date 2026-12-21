import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import type { CoverageBarProps } from '../types';
import type { HcStatus } from '../types';

const STATUS_ICON: Record<HcStatus, typeof CheckCircle2> = {
  normal: CheckCircle2,
  partial: AlertCircle,
  empty: HelpCircle,
  'not-judged': HelpCircle,
  missing: HelpCircle,
  loading: HelpCircle,
  error: AlertCircle,
};

const STATUS_TEXT: Record<HcStatus, string> = {
  normal: '可评估',
  partial: '部分数据',
  empty: '当前数据不支持',
  'not-judged': '不判定',
  missing: '缺测',
  loading: '读取中',
  error: '读取失败',
};

const STATUS_COLOR: Record<HcStatus, string> = {
  normal: 'text-hc-brand',
  partial: 'text-hc-notice',
  empty: 'text-ink-muted',
  'not-judged': 'text-ink-muted',
  missing: 'text-ink-muted',
  loading: 'text-ink-muted',
  error: 'text-hc-risk',
};

/**
 * 覆盖率条。
 *
 * 存在的理由：4 位受试者里只有 1 位能出总分。
 * 先说「你的数据够不够」，比先给一个误导性的低分更有用。
 */
export function CoverageBar({
  pct,
  covered,
  total,
  items,
  note,
  actions,
  expanded = true,
  onToggle,
}: CoverageBarProps) {
  const short = covered != null && total != null ? total - covered : 0;

  return (
    <div>
      <div className="mb-2 flex items-baseline gap-2">
        <span className="text-[1.0625rem] font-semibold text-ink">数据完整度</span>
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="hc-focus ml-1 text-[0.8125rem] font-medium text-hc-brand hover:underline"
          >
            {expanded ? '收起明细' : '看明细'}
          </button>
        )}
        <span className="ml-auto font-mono text-[1.375rem] font-semibold text-ink">{pct}%</span>
      </div>

      <div
        className="h-3 overflow-hidden rounded-full bg-hc-sunken"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`可判定维度权重覆盖率 ${pct}%`}
      >
        <div
          className="h-full rounded-full bg-hc-brand transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      {covered != null && total != null && (
        <div className="mt-1.5 flex items-baseline gap-2 text-[0.8125rem] text-ink-muted">
          <span className="font-mono">
            {covered}/{total}
          </span>
          <span>{short > 0 ? `天，缺 ${short} 天记录` : '天，本期每天均有记录'}</span>
        </div>
      )}

      {expanded && items && items.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {items.map((it) => {
            const Icon = STATUS_ICON[it.status];
            const color = STATUS_COLOR[it.status];
            const isEmpty = it.status === 'empty' || it.status === 'not-judged';
            return (
              <li
                key={it.label}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[0.875rem] ${
                  isEmpty ? 'hc-stripe' : ''
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
                <span className="font-medium text-ink">{it.label}</span>
                <span className="font-mono text-[0.8125rem] text-ink-muted">
                  {it.total > 0 ? `${it.covered}/${it.total}` : '—'}
                </span>
                <span className={`ml-auto text-[0.8125rem] ${color}`}>
                  {STATUS_TEXT[it.status]}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {note && <p className="mt-3 text-[0.8125rem] leading-[1.6] text-ink-muted">{note}</p>}

      {actions && actions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className="hc-focus text-[0.8125rem] font-medium text-hc-brand hover:underline"
            >
              {a.label} →
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
