# 变更日志

本项目此前没有版本历史（交付的是文件快照，无 git 仓库）。
以下记录从建立版本库起的改动。

## [未发布]

### 新增 — 工程基础设施

- **ESLint 9** flat config（typescript-eslint + react-hooks + react-refresh）
- **Prettier** 3，统一代码风格；排除生成物 `watchReports.ts` / `exampleCsvData.ts`
- **Vitest** 3 + jsdom + testing-library，66 条测试
- **GitHub Actions CI**：typecheck / lint / format:check / test / build
- `.nvmrc`（Node 22）、`CONTRIBUTING.md`、`CHANGELOG.md`
- `pnpm-workspace.yaml` 声明 esbuild 构建许可（pnpm 11 要求）

包管理器从 npm 换成 **pnpm**，`package-lock.json` 已移除。

### 修复 — 安全门控做实

原先六道门控里 **4 道硬编码 `status: 'passed'`**，不检查任何东西：

| 门控 | 原状 | 现在 |
|---|---|---|
| 输入门控 | 真检查 | 真检查 |
| 约束生成 | 硬编码 passed | 检查四段式小节是否齐全 |
| 输出校验 | 真检查 | 真检查 |
| 状态留痕 | 硬编码 passed | 检查 `auditEventsWritten`，0 条则拦截 |
| 降级隔离 | 硬编码 passed | 检查是否由 HRV/PRV 反推呼吸率 |
| 人在回路 | 硬编码 passed | 检查输出是否保留就医/非诊断边界 |

新增 `SafetyGateStatus` 的第三态 **`unverified`** —— 没有上下文就无法检查时
如实报告「未验证」，不再假装通过。`allGatesPassed()` 遇到 `unverified` 返回 false。

### 修复 — F2 假分数移除

`f2FactualityScore` / `f2FaithfulnessScore` 是**硬编码常量**（97/98/99），
不测量任何东西，却显示在界面上：「F2 自查 99%」。

- 删除全库 15 处硬编码 + 6 处引用
- 换成可测量的**数字可追溯率**：输出里的数值有多少能在上下文数值里找到
  （`checkNumberTraceability`，容忍 ±0.1 四舍五入）
- 没给上下文数值时返回 `null`，**不编造分数**
- 静态演示数据用 `staticDemoAudit()` 如实标记全部未验证
- 界面改为显示「门控未验证（N 道）」

### 修复 — 无用赋值

5 处初始化值被完整的 if/else 覆盖（`consistencyScorer.ts` ×2、
`signalProcessor.ts`、`watchScore.ts`、`respirationSynth.ts`）。
改为类型注解，由 TypeScript 控制流分析保证安全。

### 整理 — 版本库

- 排除 `node_modules/`（166.7 MB）、`dist/`、`_tools/`（打包的 Node.js 146.9 MB）、
  `_local_run/`（其他供应商 demo）、`subjects-viz/_build/`（打包产物）
- **排除 `1220/数据/` 原始健康数据** —— 含个人标识（小米 Uid `1480162102`、
  出生日期、性别、身高体重；WATCH4PRO `ssoid 994052844`）。
  健康数据 + 个人标识不应进入版本库历史。新增 `1220/数据/README.md`
  说明数据结构与 11 项口径陷阱。
- 跟踪文件从 11,356 降到 132，体积从 388 MB 降到 3.4 MB

## 已知问题

### 评分口径

- **没有个人基线维度。** `watchScore.ts` 用绝对参考区间判状态
  （静息心率 60–100、睡眠 420–540 分钟…）。在区间内即满分，
  因此「比上周改善」不会体现在分数上。真实案例：受试者 D 的静息心率
  四周 70 → 59 bpm，按现行口径四个维度都是 100 分。
- **没有 MCID。** 趋势判定用固定阈值 `TREND_THRESHOLD_PCT = 10`，
  对低波动指标（如血氧）偏严、对高波动指标（如步数，CV 66%）偏松。
- **没有维度内权重折算。** 维度只要有一个可判定指标就拿满权重，
  缺指标时权重被放大。
- **没有置信区间。** 总分是单点值。
- **覆盖率阈值 40%** 偏宽松。

### 工程

- **无测试覆盖 UI 组件。** 66 条测试集中在 `engine/`，组件与 services 未覆盖。
- **`_build/` 脚本可能落后于 `src/`。** `watchScore.ts` 的 8 维度不在
  `_rules.py` 里，说明 src 已演进但构建脚本没跟上。
- **4 条 React Compiler 规则降级为警告**（`set-state-in-effect` ×4、
  `preserve-manual-memoization` ×1）。标记的是「弹窗打开时重置 state」这类
  常见写法，正确改法需逐个弹窗做应用级验证。
- **`no-irregular-whitespace` 全局关闭。** U+3000 全角空格是中文排版的正当用法，
  但这会让真正的隐形字符错误失去保护。
- **没有 LICENSE。** 需由项目方决定授权方式。
- **`example.csv` 的来源未验证。** README 称是小鹏车端实测 rPPG（181 行 / 3 分钟），
  格式合理但来源未见文档。
- **参考区间 `REF` 的文献来源未核对。** `_rules.py` 里的区间是常引用值，
  实施前需请医学顾问确认。

### 演示数据

- 行程数据（S2/S3/S4 波形与历史行程）是 `deterministicWave()` 生成的合成数据，
  代码与界面都已标注「合成数据，非实测」。
- 周期报告数据（`watchReports.ts`）来自 4 位真实受试者，
  与 `_build/census.txt` 的清点一致。
