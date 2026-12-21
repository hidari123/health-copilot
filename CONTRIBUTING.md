# 贡献指南

## 环境

```bash
# Node 版本见 xpeng-health-demo/.nvmrc
nvm use            # 或手动装对应版本

cd xpeng-health-demo
pnpm install       # 需要 pnpm 11+
```

> 包管理器是 **pnpm**。`package-lock.json` 已移除 —— 两个 lockfile 并存会让
> `npm ci` 和 `pnpm install` 装出不同的依赖树。

## 提交前必跑

```bash
pnpm run verify
```

等价于依次执行：

| 命令 | 检查什么 |
|---|---|
| `pnpm run typecheck` | TypeScript 严格模式，0 错误 |
| `pnpm run lint` | ESLint，0 错误（警告允许） |
| `pnpm run format:check` | Prettier 格式一致 |
| `pnpm run test` | Vitest 全部通过 |
| `pnpm run build` | 生产构建成功 |

CI（`.github/workflows/ci.yml`）跑的是同一套命令。

## 目录职责

```
xpeng-health-demo/src/
├── data/        剧本与生成数据。watchReports.ts / exampleCsvData.ts 是生成物，勿手改
├── engine/      纯逻辑：信号处理、评分、安全门控。不依赖 React
├── services/    外部适配：大模型、导出、语音
├── components/  界面
└── types/       类型定义
```

**`engine/` 不该引入 React 依赖** —— 它是要被单测覆盖的纯函数。

## 口径纪律

这份代码处理的是健康数据，改动前先读这些约束：

1. **没有数据就说没有数据。** 不给分数、不给颜色、不给排名。
   `watchScore.ts` 的 `not_judged` / `insufficient` / `missing` 三态就是为此存在的。

2. **没检查的不能显示成通过。** `safetyGuard.ts` 的 `unverified` 状态。
   缺上下文时如实报告「未验证」，不要退回 `passed`。

3. **不编造指标。** 任何显示在界面上的数字都必须可追溯到计算或数据。
   原先的 `f2FactualityScore` 是硬编码常量，已删除。

4. **在床时间 ≠ 睡眠时长。** 只算 `Asleep` 阶段，`InBed` 和 `Awake` 都不算。

5. **PRV 只作个人纵向对比**，不直接对标 5 分钟 ECG 常模。

6. **缺呼吸通道时不许由 HRV/PRV 反推呼吸率。**

数据侧的 11 项口径陷阱见 `1220/数据/README.md`。

## 改评分逻辑

`engine/watchScore.ts` 与 `engine/consistencyScorer.ts` 是评分核心，改动必须：

1. 先在 `*.test.ts` 里加用例，覆盖新行为
2. 确认 `pnpm run test` 通过
3. 在 CHANGELOG 里写明口径变化

维度权重（`DIM_WEIGHTS`）是公开写在页面上的，改动会影响所有受试者的分数。

## 改数据

原始数据不在版本库里（见 `1220/数据/README.md`）。重跑管线：

```bash
python _build/_ingest1.py <归一化输出目录>
python _build/_rules.py  <归一化输出目录>
python _build/_mkdata.py <归一化输出目录> xpeng-health-demo/src/data/watchReports.ts
```

`_mkdata.py` 会校验文案里每个数字都能在规则层输出里找到 —— 这个校验别去掉。

> ⚠️ `_build/` 里的脚本可能落后于 `src/`。`watchScore.ts` 的 8 维度不在
> `_rules.py` 里，说明 src 已演进但构建脚本没跟上。改数据前先确认脚本是否还适用。

## 已知技术债

见 CHANGELOG 的「已知问题」一节。
