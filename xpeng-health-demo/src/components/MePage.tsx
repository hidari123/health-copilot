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
} from 'lucide-react';
import { CoverageBar, DemoOnly, InfoTip } from '../design';
import type { ThemeMode, ViewportMode } from '../types/health';
import type { WatchPersonReport } from '../types/watchReport';
import { buildPersonScore } from '../engine/watchScore';

interface MePageProps {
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
 * 「我」页。
 *
 * 手机底部 tab 之一 —— 数据完整度、家庭成员、我的关注、数据来源与授权、
 * 导出/打印都该有个归宿，不能塞在别处。
 */
export function MePage({
  person,
  theme,
  viewport,
  lastSyncAt,
  onOpenReport,
  onOpenExport,
  onOpenPrint,
}: MePageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const score = useMemo(() => buildPersonScore(person), [person]);

  const card = isDark
    ? 'border-hc-d-line bg-hc-d-card text-slate-100'
    : 'border-hc-line bg-white text-hc-ink dark:text-hc-d-ink shadow-card';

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
      {/* 档案卡 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-semibold ${
              isDark
                ? 'bg-hc-d-line text-slate-200'
                : 'bg-hc-line text-hc-ink-soft dark:text-hc-d-ink-soft'
            }`}
          >
            {person.label.slice(-1)}
          </div>
          <div className="min-w-0">
            <div className="text-title font-bold">{person.label}</div>
            <div className="mt-0.5 truncate text-note text-ink-muted">
              {person.period.start} ~ {person.period.end}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <CoverageBar
            pct={score.coveragePct}
            covered={person.period.validDays}
            total={person.period.days}
            note={score.totalReason}
          />
        </div>
      </section>

      {/* 入口列表 */}
      <section className={`rounded-card border p-2 ${card}`}>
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
              {/* 第五阶段：原来 label 和 value 在同一行挤 —— 手机框里
                 「数据来源与授权」被压到 56px 宽（需 136px），竖排 6 行。
                 现在窄屏时 value 换到第二行，label 给足宽度。 */}
              <span className="min-w-0 flex-1">
                <span className="block text-body font-medium text-ink">{r.label}</span>
                {r.value && (
                  <span className="mt-0.5 block text-note text-ink-muted">{r.value}</span>
                )}
              </span>
              {r.tip && <InfoTip text={r.tip} align="right" />}
              <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            </button>
          );
        })}
      </section>

      {/* 口径与版本 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-hc-brand" aria-hidden="true" />
          {/* ⚠️ 第六阶段：标题 text-body（20px）与下面的说明 text-note（22px）
              几乎同档 —— 说明文字反而比标题大。
              改：标题 text-verdict（30px），说明 20px，版本号 20px 灰。 */}
          <span className="text-verdict font-semibold">关于与口径版本</span>
        </div>
        <p className="mt-2 text-body leading-[1.7] text-ink-soft">
          本结果仅作健康趋势参考，不构成临床诊断。分数是个人纵向相对分，不是健康评级；
          缺测不按零计入，未参与计算的维度显示「不判定」。
        </p>
        <div className="mt-2 flex items-center gap-2 text-meta text-ink-muted">
          <FileHeart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>HC-W3.0 · D · {person.period.end}</span>
          <DemoOnly>
            <span className="ml-auto">演示环境</span>
          </DemoOnly>
        </div>
      </section>
    </div>
  );
}
