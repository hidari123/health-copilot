import { describe, expect, it } from 'vitest';
import { buildWatchReportHtml } from '../services/healthReportExport';
import { buildDisplayScore } from '../engine/watchScore';
import { WATCH_PERSON_REPORTS } from '../data/watchReportsV2';

/**
 * ★ 屏内分数 ≡ 导出分数（第八阶段 P10 的核心约束）
 *
 * 源码包自己踩过这个坑：**实时页显示 79，下载下来的 PDF 显示 88**。
 * 原因是实时页走模型分、导出走规则分，两条路径算出来的不是一个东西。
 *
 * 用户拿健康报告 PDF 去找医生看，屏内和纸上对不上是不能接受的。
 * 这个测试锁住：**7 份档案，每一份的导出 HTML 里的总分都必须等于屏内分数。**
 */
describe('屏内分数 ≡ 导出分数', () => {
  for (const person of WATCH_PERSON_REPORTS) {
    it(`${person.code} / ${person.label}：导出 HTML 里的总分 = 屏内总分`, () => {
      const screen = buildDisplayScore(person, 'whole');
      const html = buildWatchReportHtml(person);

      /* 导出 HTML 的总分环是内联 SVG：
         <text ... font-size="32" font-weight="700" ...>79</text> */
      const m = html.match(/font-size="32" font-weight="700"[^>]*>(\d+)</);
      expect(m, `导出 HTML 里没找到总分环数字`).not.toBeNull();

      const exportScore = Number(m![1]);
      expect(exportScore).toBe(screen.total);
    });
  }

  it('7 份档案全部有屏内分数（没有「不给总分」的档案）', () => {
    for (const person of WATCH_PERSON_REPORTS) {
      const s = buildDisplayScore(person, 'whole');
      expect(s.total, `${person.code} ${person.label} 没有总分`).not.toBeNull();
    }
  });

  it('导出 HTML 里写的是**模型口径**的说明，不是规则口径', () => {
    const person = WATCH_PERSON_REPORTS[0];
    const html = buildWatchReportHtml(person);
    /* 规则分口径的 totalReason 是「由 N 个可判定维度按权重加权得到（规则维度分按权重加权）…」
       模型口径是「由 N 个有数据的维度按本次权重加权（模型维度分按权重加权）：…」 */
    expect(html).toContain('模型维度分按权重加权');
    /* ⚠️ 不能断言「不含规则维度分按权重加权」——
       导出里还有「扣分因子清单」，那是**规则口径的依据**，本来就该在。
       这里只确认**总分那一行**用的是模型口径。 */
    const reasonLine = html.split('\n').find((l) => l.includes('按本次权重加权')) ?? '';
    expect(reasonLine, '导出里找不到总分口径说明').toContain('模型维度分按权重加权');
  });
});
