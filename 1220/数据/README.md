# 原始健康数据（不进版本库）

本目录存放 4 位受试者的穿戴设备原始导出，**已被 `.gitignore` 排除**。

## 为什么不入库

原始导出含直接个人标识：

| 来源 | 标识字段 | 示例 |
|---|---|---|
| 小米 MiFitness | `Uid` / `XiaomiId` | `1480162102` |
| 小米 MiFitness | `Birth` / `Sex` / `Height` / `Weight` | `1999-07-16` / `male` / `169` / `65` |
| WATCH4PRO | `ssoid` | `994052844` |
| Apple Health | 设备 `creation date`、内存地址 | — |

健康数据 + 个人标识不应进入版本库历史（即使删除，历史里仍可取回）。

## 目录结构

```
1220/数据/
├── README.md                    ← 本文件
├── 健康服务方案需求与设计.pdf      ← 需求文档（可入库）
├── 周五会议.docx                 ← 会议记录
└── 健康数据分析/                 ← 原始导出（不入库）
    ├── mg-2025-04/extract_2025-04/     Apple Health，31 个 CSV
    ├── zzh-2026-09/extract_2026-09/    Apple Health，33 个 CSV
    ├── tm-2026-09/tm-2026-09/          WATCH4PRO，22 个 CSV
    └── zlc-2026-09/MiFitness_c3_data/  小米，37 个 CSV
```

## 受试者与内部代号

| 内部代号 | 目录 | 设备 | 周期 |
|---|---|---|---|
| 受试者 A | `mg-2025-04` | Apple Watch 5 + iPhone 15 Pro | 2025-04-01 ~ 04-30 |
| 受试者 B | `zzh-2026-09` | Apple Watch 6 + iPhone 17 Pro | 2026-09-01 ~ 09-30 |
| 受试者 C | `tm-2026-09` | WATCH4PRO | 2026-09-01 ~ 09-30 |
| 受试者 D | `zlc-2026-09` | 小米手环 | 2025-09-01 ~ 09-30 |

> ⚠️ 受试者 D 的目录名写 `2026-09`，但数据时间戳实际是 **2025-09**（`1756684800` = 2025-09-01）。
> 报告周期必须从时间戳算，不能从目录名取。

## 怎么放数据

1. 把导出放在 `1220/数据/健康数据分析/<受试者目录>/` 下，保持上表结构
2. 管线脚本从命令行参数拿路径，不硬编码：

```bash
python _build/_ingest1.py <归一化输出目录>
python _build/_rules.py  <归一化输出目录>
python _build/_mkdata.py <归一化输出目录> xpeng-health-demo/src/data/watchReports.ts
```

3. `src/data/watchReports.ts` 是**生成物**，不要手改

## 不放数据会怎样

前端不依赖原始数据——`watchReports.ts` 已经固化了脱敏后的周期聚合结果。
**没有原始数据时前端照常运行**，只是无法重跑管线。

## 已知的口径陷阱

管线已处理，但改代码时要留意：

| 陷阱 | 说明 |
|---|---|
| Apple 血氧是比例 | `0.96` 不是 `96%` |
| Apple 步行速度单位是 `km/hr` | 不是 `m/s` |
| `walking_double_support` 标 `%` 但值是比例 | `0.264` → `26.4%` |
| `time_in_daylight` 单条上限 5 分钟 | 分段记录，要累加 |
| tm 的 `DBStressDataStatTable.average_hr` | **是压力值不是心率**（33–47） |
| tm 的 `total_sleep_time` 15–36 | **是分钟不是小时**，标记异常 |
| tm 呼吸率 130–145 | 疑似单位放大 10 倍，未采用 |
| mg 的 `six_min_walk` 5 天全是 500 | 常数占位，丢弃 |
| mg 睡眠 29 夜中 27 夜只有 `InBed` | **在床时间 ≠ 睡眠时长** |
| zlc 的 `abnormal_hr_count` 30 天全 0 | 字段未工作，不能当「无异常」 |
| zlc 深睡比例 30.2% | 高于文献 15–23%，设备口径不同 |
