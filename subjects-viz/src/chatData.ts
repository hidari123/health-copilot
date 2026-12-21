/**
 * 生成内嵌对话数据：把每位受试者的报告事实整理成结构化 JSON，供右侧助手使用。
 * 只读复用主应用的数据与评分口径；这里不做任何新的判定。
 */
import { WATCH_PERSON_REPORTS } from '../../xpeng-health-demo/src/data/watchReports';
import { buildPersonScore } from '../../xpeng-health-demo/src/engine/watchScore';
import { UNUSED_EXPORTS } from '../../xpeng-health-demo/src/data/watchSources';
import { DIM_STATUS_LABEL } from '../../xpeng-health-demo/src/components/ReportVisuals';
import { LLM_PROVIDER_PRESETS } from '../../xpeng-health-demo/src/services/llmService';
import type { LLMProviderPreset } from '../../xpeng-health-demo/src/types/health';
import { buildIndicatorScores } from './indicatorScore';
import { GRADE_META } from './meta';
import type { ChatData, ChatPerson } from './chatTypes';

function buildSuggestions(person: (typeof WATCH_PERSON_REPORTS)[number], total: number | null): string[] {
  const out: string[] = [];
  out.push(total != null ? `为什么总分是 ${total} 分？` : '为什么本周期不给总分？');
  const first = person.copy.advice[0];
  if (first) out.push(`「${first.title}」具体怎么做？`);
  out.push('这份报告不能说明什么？');
  return out;
}

function buildPerson(person: (typeof WATCH_PERSON_REPORTS)[number]): ChatPerson {
  const score = buildPersonScore(person);
  const indicators = buildIndicatorScores(person, score);

  return {
    code: person.code,
    label: person.label,
    formatLabel: person.formatLabel,
    grade: person.grade,
    gradeLabel: GRADE_META[person.grade].label,
    period: { ...person.period },
    total: score.total,
    totalReason: score.totalReason,
    coveragePct: score.coveragePct,
    countedDims: score.countedDims,
    dimCount: score.dimCount,
    headline: person.copy.headline,
    summary: [...person.copy.summary],
    advice: person.copy.advice.map((a) => ({ title: a.title, text: a.text, basis: a.basis })),
    boundary: [...person.copy.boundary],
    sourceNote: person.copy.sourceNote,
    dims: score.dims.map((d) => {
      const src = person.dims.find((x) => x.key === d.key);
      return {
        key: d.key,
        title: d.title,
        status: d.status,
        statusLabel: DIM_STATUS_LABEL[d.status],
        score: d.counted ? d.score : null,
        weightPct: Math.round(d.weight * 100),
        counted: d.counted,
        skipReason: d.skipReason,
        rows: (src?.rows ?? []).map((r) => ({
          label: r.label,
          value: r.value,
          days: r.days,
          note: r.note,
        })),
        factors: d.factors.map((f) => ({
          label: f.label,
          impact: f.impact,
          basis: f.basis,
          kind: f.kind,
        })),
        trends: (src?.trends ?? []).map((t) => ({
          label: t.label,
          first: t.first,
          second: t.second,
          diffPct: t.diffPct,
          firstRange: t.firstRange,
          secondRange: t.secondRange,
        })),
      };
    }),
    indicators: indicators.map((i) => ({
      field: i.field,
      label: i.label,
      dimTitle: i.dimTitle,
      value: i.value,
      days: i.days,
      score: i.score,
      judged: i.judged,
      basis: [...i.basis],
    })),
    quality: score.quality.map((q) => ({ label: q.label, detail: q.detail })),
    unused: (UNUSED_EXPORTS[person.code] ?? []).map((u) => ({ ...u })),
    suggestions: buildSuggestions(person, score.total),
  };
}

export function buildChatData(): ChatData {
  return {
    persons: WATCH_PERSON_REPORTS.map(buildPerson),
    presets: (Object.keys(LLM_PROVIDER_PRESETS) as LLMProviderPreset[]).map((key) => ({
      key,
      label: LLM_PROVIDER_PRESETS[key].label,
      baseUrl: LLM_PROVIDER_PRESETS[key].baseUrl,
      defaultModel: LLM_PROVIDER_PRESETS[key].defaultModel,
      hint: LLM_PROVIDER_PRESETS[key].hint,
    })),
  };
}
