// 本文件由 _build/_mkdata.py 自动生成，请勿手改。
// 数据为脱敏后的周期聚合结果；文案为离线生成并固化，数字均来自规则层输出。
import type { WatchPersonReport } from '../types/watchReport';

export const WATCH_PERSON_REPORTS: WatchPersonReport[] = 
[
 {
  "code": "A",
  "label": "受试者 A",
  "formatLabel": "逐条记录型导出",
  "grade": "notice",
  "period": {
   "start": "2025-03-31",
   "end": "2025-04-30",
   "days": 31,
   "validDays": 31
  },
  "dims": [
   {
    "key": "cardio",
    "title": "心血管与心率",
    "status": "ok",
    "rows": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "value": 63.2,
      "days": 20,
      "min": 50.0,
      "max": 72.0,
      "note": "在成人静息心率常见区间内（60–100 bpm）"
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "value": 85.3,
      "days": 23,
      "min": 56.6,
      "max": 101.7
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "value": 55.3,
      "days": 23,
      "min": 43.0,
      "max": 89.0
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "value": 129.8,
      "days": 23,
      "min": 73.0,
      "max": 198.0
     }
    ],
    "trends": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "first": 59.7,
      "second": 66.7,
      "diffPct": 11.7,
      "direction": "up",
      "firstRange": [
       "2025-04-01",
       "2025-04-13"
      ],
      "secondRange": [
       "2025-04-14",
       "2025-04-29"
      ]
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "first": 81.4,
      "second": 88.9,
      "diffPct": 9.3,
      "direction": "up",
      "firstRange": [
       "2025-04-01",
       "2025-04-13"
      ],
      "secondRange": [
       "2025-04-14",
       "2025-04-29"
      ]
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "first": 56.3,
      "second": 54.3,
      "diffPct": -3.4,
      "direction": "flat",
      "firstRange": [
       "2025-04-01",
       "2025-04-13"
      ],
      "secondRange": [
       "2025-04-14",
       "2025-04-29"
      ]
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "first": 131.5,
      "second": 128.2,
      "diffPct": -2.6,
      "direction": "flat",
      "firstRange": [
       "2025-04-01",
       "2025-04-13"
      ],
      "secondRange": [
       "2025-04-14",
       "2025-04-29"
      ]
     }
    ]
   },
   {
    "key": "sleep",
    "title": "睡眠",
    "status": "not_judged",
    "rows": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "value": 284.3,
      "days": 31,
      "min": 192.3,
      "max": 540.5
     }
    ],
    "trends": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "first": 311.2,
      "second": 259.1,
      "diffPct": -16.7,
      "direction": "down",
      "firstRange": [
       "2025-03-31",
       "2025-04-14"
      ],
      "secondRange": [
       "2025-04-15",
       "2025-04-30"
      ]
     }
    ],
    "reason": "睡眠时长来自手机在床段（29 夜），手表分期仅 2 夜；在床时长不等于睡眠时长，均值偏低更可能是记录不全，本维度不判定"
   },
   {
    "key": "spo2",
    "title": "血氧",
    "status": "missing",
    "rows": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "value": null
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "activity",
    "title": "活动与运动",
    "status": "ok",
    "rows": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "value": 8647.4,
      "days": 30,
      "min": 3172.0,
      "max": 19754.0,
      "note": "在常见日活动量参考内（6000–100000 步）"
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "value": 30.3,
      "days": 26,
      "min": 0.0,
      "max": 112.0
     },
     {
      "field": "workoutMin",
      "label": "运动时长 (分钟)",
      "value": 63.9,
      "days": 6,
      "min": 30.8,
      "max": 120.4
     }
    ],
    "trends": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "first": 8333.3,
      "second": 8961.5,
      "diffPct": 7.5,
      "direction": "up",
      "firstRange": [
       "2025-04-01",
       "2025-04-15"
      ],
      "secondRange": [
       "2025-04-16",
       "2025-04-30"
      ]
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "first": 35.1,
      "second": 25.6,
      "diffPct": -27.0,
      "direction": "down",
      "firstRange": [
       "2025-04-01",
       "2025-04-14"
      ],
      "secondRange": [
       "2025-04-15",
       "2025-04-29"
      ]
     }
    ]
   },
   {
    "key": "hrv",
    "title": "心率变异性",
    "status": "ok",
    "rows": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "value": 50.7,
      "days": 21,
      "min": 25.7,
      "max": 73.7
     }
    ],
    "trends": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "first": 53.6,
      "second": 48.1,
      "diffPct": -10.4,
      "direction": "down",
      "firstRange": [
       "2025-04-01",
       "2025-04-13"
      ],
      "secondRange": [
       "2025-04-14",
       "2025-04-29"
      ]
     }
    ],
    "reason": "只做个人纵向比较，不给绝对参考区间"
   },
   {
    "key": "respiration",
    "title": "呼吸",
    "status": "insufficient",
    "rows": [],
    "trends": []
   },
   {
    "key": "temp",
    "title": "体温",
    "status": "missing",
    "rows": [
     {
      "field": "wristTempMin",
      "label": "腕温下限 (℃)",
      "value": null
     },
     {
      "field": "wristTempMax",
      "label": "腕温上限 (℃)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "stress",
    "title": "压力",
    "status": "missing",
    "rows": [
     {
      "field": "stressAvg",
      "label": "压力均值 (分)",
      "value": null
     },
     {
      "field": "stressRelaxMin",
      "label": "放松时长 (分钟)",
      "value": null
     },
     {
      "field": "stressNormalMin",
      "label": "正常压力时长 (分钟)",
      "value": null
     }
    ],
    "trends": []
   }
  ],
  "anomalies": [
   {
    "field": "sleepStages",
    "label": "睡眠分期",
    "count": 29,
    "issue": "睡眠分期不足，睡眠时长改用在床时长替代，不出深睡与 REM 占比",
    "firstDate": "2025-03-31",
    "lastDate": "2025-04-30"
   }
  ],
  "excluded": [
   {
    "field": "spo2",
    "reason": "该导出不含血氧文件"
   }
  ],
  "notes": [
   "步数按来源分别求和后取最大值，避免手表与手机重复计数",
   "有 29 夜睡眠分期不足，睡眠时长改用在床时长替代（已在逐日诊断中标出）",
   "睡眠按夜归集：18:00 后归当日、12:00 前归前一夜，12–18 点单列为小睡",
   "该导出只提供 SDNN，没有 RMSSD；报告统一使用 SDNN 口径"
  ],
  "daily": [
   {
    "date": "2025-03-31",
    "rhr": null,
    "hrAvg": null,
    "steps": null,
    "sleepMin": 288.8,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2025-04-01",
    "rhr": 62.0,
    "hrAvg": 79.5,
    "steps": 7597.0,
    "sleepMin": 275.7,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 43.2,
    "exerciseMin": 34.0
   },
   {
    "date": "2025-04-02",
    "rhr": 61.0,
    "hrAvg": 79.5,
    "steps": 12822.0,
    "sleepMin": 421.0,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": 16.2,
    "sdnn": 49.9,
    "exerciseMin": 37.0
   },
   {
    "date": "2025-04-03",
    "rhr": 50.0,
    "hrAvg": 56.6,
    "steps": 7410.0,
    "sleepMin": 275.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": 14.7,
    "sdnn": 73.7,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-04",
    "rhr": null,
    "hrAvg": null,
    "steps": 19754.0,
    "sleepMin": 399.4,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2025-04-05",
    "rhr": null,
    "hrAvg": null,
    "steps": 9299.0,
    "sleepMin": 294.9,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-06",
    "rhr": null,
    "hrAvg": 89.0,
    "steps": 6342.0,
    "sleepMin": 277.4,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-07",
    "rhr": 64.0,
    "hrAvg": 86.6,
    "steps": 7551.0,
    "sleepMin": 300.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 47.7,
    "exerciseMin": 30.0
   },
   {
    "date": "2025-04-08",
    "rhr": 62.0,
    "hrAvg": 83.2,
    "steps": 10577.0,
    "sleepMin": 261.7,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 55.9,
    "exerciseMin": 101.0
   },
   {
    "date": "2025-04-09",
    "rhr": 59.0,
    "hrAvg": 78.9,
    "steps": 5723.0,
    "sleepMin": 260.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 54.7,
    "exerciseMin": 13.0
   },
   {
    "date": "2025-04-10",
    "rhr": 61.0,
    "hrAvg": 95.3,
    "steps": 8827.0,
    "sleepMin": 298.9,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 53.6,
    "exerciseMin": 35.0
   },
   {
    "date": "2025-04-11",
    "rhr": 63.0,
    "hrAvg": 85.1,
    "steps": 7929.0,
    "sleepMin": 231.6,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 61.7,
    "exerciseMin": 70.0
   },
   {
    "date": "2025-04-12",
    "rhr": 60.0,
    "hrAvg": 88.1,
    "steps": 3172.0,
    "sleepMin": 540.5,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": 17.6,
    "sdnn": 39.1,
    "exerciseMin": 7.0
   },
   {
    "date": "2025-04-13",
    "rhr": 55.0,
    "hrAvg": 73.4,
    "steps": 5124.0,
    "sleepMin": 271.2,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": 13.8,
    "sdnn": 56.9,
    "exerciseMin": 112.0
   },
   {
    "date": "2025-04-14",
    "rhr": 65.0,
    "hrAvg": 79.8,
    "steps": 6072.0,
    "sleepMin": 270.5,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 64.0,
    "exerciseMin": 17.0
   },
   {
    "date": "2025-04-15",
    "rhr": 62.0,
    "hrAvg": 85.0,
    "steps": 6801.0,
    "sleepMin": 284.4,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 58.1,
    "exerciseMin": 13.0
   },
   {
    "date": "2025-04-16",
    "rhr": 72.0,
    "hrAvg": 97.7,
    "steps": 6879.0,
    "sleepMin": 266.1,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 44.6,
    "exerciseMin": 22.0
   },
   {
    "date": "2025-04-17",
    "rhr": 67.0,
    "hrAvg": 82.8,
    "steps": 7495.0,
    "sleepMin": 262.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 45.3,
    "exerciseMin": 44.0
   },
   {
    "date": "2025-04-18",
    "rhr": null,
    "hrAvg": null,
    "steps": 6166.0,
    "sleepMin": 192.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-19",
    "rhr": 70.0,
    "hrAvg": 89.6,
    "steps": 4970.0,
    "sleepMin": 237.2,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 53.9,
    "exerciseMin": 8.0
   },
   {
    "date": "2025-04-20",
    "rhr": null,
    "hrAvg": 73.0,
    "steps": 11894.0,
    "sleepMin": 223.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-21",
    "rhr": 65.0,
    "hrAvg": 91.2,
    "steps": 10933.0,
    "sleepMin": 326.0,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 44.0,
    "exerciseMin": 24.0
   },
   {
    "date": "2025-04-22",
    "rhr": 63.0,
    "hrAvg": 91.5,
    "steps": 16276.0,
    "sleepMin": 302.4,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 49.1,
    "exerciseMin": 56.0
   },
   {
    "date": "2025-04-23",
    "rhr": null,
    "hrAvg": null,
    "steps": 7007.0,
    "sleepMin": 285.1,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2025-04-24",
    "rhr": null,
    "hrAvg": null,
    "steps": 5333.0,
    "sleepMin": 241.7,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2025-04-25",
    "rhr": null,
    "hrAvg": null,
    "steps": 5800.0,
    "sleepMin": 254.1,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2025-04-26",
    "rhr": 66.0,
    "hrAvg": 93.8,
    "steps": 15800.0,
    "sleepMin": 233.6,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 54.6,
    "exerciseMin": 50.0
   },
   {
    "date": "2025-04-27",
    "rhr": null,
    "hrAvg": 101.7,
    "steps": 10862.0,
    "sleepMin": 287.2,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 25.7,
    "exerciseMin": 64.0
   },
   {
    "date": "2025-04-28",
    "rhr": 68.0,
    "hrAvg": 89.5,
    "steps": 9099.0,
    "sleepMin": 293.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 38.3,
    "exerciseMin": 32.0
   },
   {
    "date": "2025-04-29",
    "rhr": 69.0,
    "hrAvg": 91.6,
    "steps": 7114.0,
    "sleepMin": 255.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": 51.1,
    "exerciseMin": 20.0
   },
   {
    "date": "2025-04-30",
    "rhr": null,
    "hrAvg": null,
    "steps": 8795.0,
    "sleepMin": 201.9,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   }
  ],
  "copy": {
   "headline": "本周期静息心率后半段较前半段上升 11.7%，心率变异性同期下降 10.4%；睡眠与血氧因数据口径不足不作判定。",
   "summary": [
    "静息心率：前半段均值 59.7 bpm，后半段 66.7 bpm（+11.7%），20 天有效。",
    "心率变异性 SDNN：前半段 53.6 ms，后半段 48.1 ms（−10.4%），21 天有效；仅作个人纵向比较。",
    "睡眠：31 夜记录中 29 夜睡眠分期不足，时长改用在床时长（均值 284.3 分钟），本维度不判定。",
    "血氧：该导出不含血氧数据，本次未接入。"
   ],
   "advice": [
    {
     "title": "连续复测静息心率",
     "text": "固定每日晨起时段测量并记录静息心率，连续 7 天，观察是否回落到周期前半段水平。",
     "basis": "静息心率后半段均值 66.7 bpm，较前半段 59.7 bpm 上升 11.7%",
     "actionLabel": "设定每日提醒"
    },
    {
     "title": "补全睡眠记录",
     "text": "睡眠时佩戴手表并开启睡眠分期，使后续周期能给出深睡与 REM 占比。",
     "basis": "31 夜中 29 夜睡眠分期不足，睡眠时长只能用「在床时长」替代",
     "actionLabel": "查看佩戴说明"
    }
   ],
   "boundary": [
    "本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。",
    "穿戴设备的心率变异性与血氧不等同医疗级测量；SDNN 只作个人纵向比较，不对标心电图常模。",
    "睡眠时长为「在床时长」，不等于实际睡眠时长，本周期不出深睡与 REM 占比。",
    "各受试者数据周期不同，不可横向比较。"
   ],
   "sourceNote": "数据来源：穿戴设备导出（逐条记录型），周期 2025-03-31 至 2025-04-30，共 31 天。"
  }
 },
 {
  "code": "B",
  "label": "受试者 B",
  "formatLabel": "逐条记录型导出",
  "grade": "attention",
  "period": {
   "start": "2026-09-01",
   "end": "2026-09-30",
   "days": 30,
   "validDays": 30
  },
  "dims": [
   {
    "key": "cardio",
    "title": "心血管与心率",
    "status": "ok",
    "rows": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "value": 66.6,
      "days": 26,
      "min": 61.0,
      "max": 81.0,
      "note": "在成人静息心率常见区间内（60–100 bpm）"
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "value": 87.0,
      "days": 27,
      "min": 61.2,
      "max": 134.4
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "value": 57.1,
      "days": 27,
      "min": 44.0,
      "max": 72.0
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "value": 120.0,
      "days": 27,
      "min": 81.0,
      "max": 182.0
     }
    ],
    "trends": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "first": 65.6,
      "second": 67.5,
      "diffPct": 2.9,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "first": 89.3,
      "second": 84.9,
      "diffPct": -5.0,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "first": 58.3,
      "second": 56.0,
      "diffPct": -4.0,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "first": 121.2,
      "second": 118.9,
      "diffPct": -1.9,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     }
    ]
   },
   {
    "key": "sleep",
    "title": "睡眠",
    "status": "attention",
    "rows": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "value": 405.2,
      "days": 16,
      "min": 243.9,
      "max": 488.7,
      "note": "低于成人每晚常见建议区间 7–9 小时（420–540 分钟）"
     },
     {
      "field": "deepMin",
      "label": "深睡 (分钟)",
      "value": 56.1,
      "days": 16,
      "min": 33.5,
      "max": 74.5
     },
     {
      "field": "remMin",
      "label": "REM 睡眠 (分钟)",
      "value": 114.4,
      "days": 16,
      "min": 62.5,
      "max": 148.4
     },
     {
      "field": "awakeMin",
      "label": "睡眠中清醒 (分钟)",
      "value": 6.2,
      "days": 16,
      "min": 0.0,
      "max": 20.5
     }
    ],
    "trends": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "first": 412.2,
      "second": 398.2,
      "diffPct": -3.4,
      "direction": "flat",
      "firstRange": [
       "2026-09-07",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-27"
      ]
     },
     {
      "field": "deepMin",
      "label": "深睡 (分钟)",
      "first": 55.0,
      "second": 57.2,
      "diffPct": 4.1,
      "direction": "flat",
      "firstRange": [
       "2026-09-07",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-27"
      ]
     },
     {
      "field": "remMin",
      "label": "REM 睡眠 (分钟)",
      "first": 115.1,
      "second": 113.8,
      "diffPct": -1.2,
      "direction": "flat",
      "firstRange": [
       "2026-09-07",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-27"
      ]
     },
     {
      "field": "awakeMin",
      "label": "睡眠中清醒 (分钟)",
      "first": 8.9,
      "second": 3.4,
      "diffPct": -62.2,
      "direction": "down",
      "firstRange": [
       "2026-09-07",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-27"
      ]
     }
    ]
   },
   {
    "key": "spo2",
    "title": "血氧",
    "status": "ok",
    "rows": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "value": 96.4,
      "days": 27,
      "min": 93.7,
      "max": 98.0,
      "note": "在夜间平均血氧常见区间内（95–100 %）"
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "value": 93.5,
      "days": 27,
      "min": 89.0,
      "max": 98.0,
      "note": "在夜间最低血氧关注线内（90–100 %）"
     }
    ],
    "trends": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "first": 95.9,
      "second": 96.8,
      "diffPct": 0.8,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "first": 93.2,
      "second": 93.9,
      "diffPct": 0.8,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     }
    ]
   },
   {
    "key": "activity",
    "title": "活动与运动",
    "status": "ok",
    "rows": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "value": 7249.5,
      "days": 30,
      "min": 3990.0,
      "max": 16827.0,
      "note": "在常见日活动量参考内（6000–100000 步）"
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "value": 25.9,
      "days": 30,
      "min": 0.0,
      "max": 149.0
     },
     {
      "field": "workoutMin",
      "label": "运动时长 (分钟)",
      "value": 75.9,
      "days": 8,
      "min": 48.9,
      "max": 124.9
     }
    ],
    "trends": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "first": 7737.1,
      "second": 6761.8,
      "diffPct": -12.6,
      "direction": "down",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "first": 33.0,
      "second": 18.8,
      "diffPct": -43.0,
      "direction": "down",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     }
    ]
   },
   {
    "key": "hrv",
    "title": "心率变异性",
    "status": "ok",
    "rows": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "value": 42.0,
      "days": 27,
      "min": 21.6,
      "max": 61.7
     }
    ],
    "trends": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "first": 43.0,
      "second": 41.1,
      "diffPct": -4.4,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     }
    ],
    "reason": "只做个人纵向比较，不给绝对参考区间"
   },
   {
    "key": "respiration",
    "title": "呼吸",
    "status": "ok",
    "rows": [
     {
      "field": "respRate",
      "label": "呼吸率 (次/分)",
      "value": 17.7,
      "days": 17,
      "min": 16.1,
      "max": 21.0,
      "note": "在成人静息呼吸率常见区间内（12–20 次/分）"
     }
    ],
    "trends": [
     {
      "field": "respRate",
      "label": "呼吸率 (次/分)",
      "first": 17.8,
      "second": 17.5,
      "diffPct": -1.8,
      "direction": "flat",
      "firstRange": [
       "2026-09-07",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-28"
      ]
     }
    ]
   },
   {
    "key": "temp",
    "title": "体温",
    "status": "missing",
    "rows": [
     {
      "field": "wristTempMin",
      "label": "腕温下限 (℃)",
      "value": null
     },
     {
      "field": "wristTempMax",
      "label": "腕温上限 (℃)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "stress",
    "title": "压力",
    "status": "missing",
    "rows": [
     {
      "field": "stressAvg",
      "label": "压力均值 (分)",
      "value": null
     },
     {
      "field": "stressRelaxMin",
      "label": "放松时长 (分钟)",
      "value": null
     },
     {
      "field": "stressNormalMin",
      "label": "正常压力时长 (分钟)",
      "value": null
     }
    ],
    "trends": []
   }
  ],
  "anomalies": [],
  "excluded": [],
  "notes": [
   "步数按来源分别求和后取最大值，避免手表与手机重复计数",
   "睡眠导出无「在床」段，睡眠时长按分期合计，可能低估",
   "睡眠按夜归集：18:00 后归当日、12:00 前归前一夜，12–18 点单列为小睡",
   "血氧原始值为 0–1 比例，已 ×100 转为百分比",
   "该导出只提供 SDNN，没有 RMSSD；报告统一使用 SDNN 口径"
  ],
  "daily": [
   {
    "date": "2026-09-01",
    "rhr": 63.0,
    "hrAvg": 71.8,
    "steps": 6137.0,
    "sleepMin": null,
    "spo2Avg": 98.0,
    "spo2Min": 98.0,
    "respRate": null,
    "sdnn": 39.0,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-02",
    "rhr": 64.0,
    "hrAvg": 77.4,
    "steps": 8576.0,
    "sleepMin": null,
    "spo2Avg": 93.7,
    "spo2Min": 91.0,
    "respRate": null,
    "sdnn": 42.1,
    "exerciseMin": 13.0
   },
   {
    "date": "2026-09-03",
    "rhr": 63.0,
    "hrAvg": 124.9,
    "steps": 10194.0,
    "sleepMin": null,
    "spo2Avg": 95.6,
    "spo2Min": 91.0,
    "respRate": null,
    "sdnn": 49.8,
    "exerciseMin": 71.0
   },
   {
    "date": "2026-09-04",
    "rhr": 67.0,
    "hrAvg": 80.4,
    "steps": 6242.0,
    "sleepMin": null,
    "spo2Avg": 94.5,
    "spo2Min": 90.0,
    "respRate": null,
    "sdnn": 34.7,
    "exerciseMin": 2.0
   },
   {
    "date": "2026-09-05",
    "rhr": null,
    "hrAvg": null,
    "steps": 5009.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-06",
    "rhr": 79.0,
    "hrAvg": 106.7,
    "steps": 9434.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 95.0,
    "respRate": null,
    "sdnn": 29.2,
    "exerciseMin": 20.0
   },
   {
    "date": "2026-09-07",
    "rhr": 65.0,
    "hrAvg": 119.0,
    "steps": 11401.0,
    "sleepMin": 404.8,
    "spo2Avg": 96.2,
    "spo2Min": 94.0,
    "respRate": 21.0,
    "sdnn": 44.4,
    "exerciseMin": 129.0
   },
   {
    "date": "2026-09-08",
    "rhr": 66.0,
    "hrAvg": 83.7,
    "steps": 7706.0,
    "sleepMin": 374.8,
    "spo2Avg": 96.3,
    "spo2Min": 94.0,
    "respRate": 17.0,
    "sdnn": 43.7,
    "exerciseMin": 13.0
   },
   {
    "date": "2026-09-09",
    "rhr": 64.0,
    "hrAvg": 111.1,
    "steps": 16827.0,
    "sleepMin": 414.8,
    "spo2Avg": 94.8,
    "spo2Min": 92.0,
    "respRate": 18.0,
    "sdnn": 42.6,
    "exerciseMin": 149.0
   },
   {
    "date": "2026-09-10",
    "rhr": 68.0,
    "hrAvg": 80.9,
    "steps": 10159.0,
    "sleepMin": 398.3,
    "spo2Avg": 96.3,
    "spo2Min": 90.0,
    "respRate": 17.2,
    "sdnn": 46.9,
    "exerciseMin": 31.0
   },
   {
    "date": "2026-09-11",
    "rhr": 64.0,
    "hrAvg": 71.5,
    "steps": 4599.0,
    "sleepMin": 415.8,
    "spo2Avg": 97.1,
    "spo2Min": 95.0,
    "respRate": 16.1,
    "sdnn": 45.3,
    "exerciseMin": 1.0
   },
   {
    "date": "2026-09-12",
    "rhr": 61.0,
    "hrAvg": 101.3,
    "steps": 4752.0,
    "sleepMin": 478.8,
    "spo2Avg": 96.2,
    "spo2Min": 94.0,
    "respRate": 18.2,
    "sdnn": 61.7,
    "exerciseMin": 63.0
   },
   {
    "date": "2026-09-13",
    "rhr": 63.0,
    "hrAvg": 61.2,
    "steps": 5794.0,
    "sleepMin": 399.3,
    "spo2Avg": 96.7,
    "spo2Min": 94.0,
    "respRate": 17.5,
    "sdnn": 52.3,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-14",
    "rhr": 66.0,
    "hrAvg": 70.7,
    "steps": 3994.0,
    "sleepMin": 410.8,
    "spo2Avg": 95.9,
    "spo2Min": 93.0,
    "respRate": 17.7,
    "sdnn": 27.5,
    "exerciseMin": 1.0
   },
   {
    "date": "2026-09-15",
    "rhr": 66.0,
    "hrAvg": 71.0,
    "steps": 5233.0,
    "sleepMin": null,
    "spo2Avg": 95.7,
    "spo2Min": 89.0,
    "respRate": 17.6,
    "sdnn": 39.3,
    "exerciseMin": 2.0
   },
   {
    "date": "2026-09-16",
    "rhr": 66.0,
    "hrAvg": 86.9,
    "steps": 6681.0,
    "sleepMin": 376.8,
    "spo2Avg": 96.7,
    "spo2Min": 95.0,
    "respRate": null,
    "sdnn": 38.0,
    "exerciseMin": 10.0
   },
   {
    "date": "2026-09-17",
    "rhr": 65.0,
    "hrAvg": 72.9,
    "steps": 5937.0,
    "sleepMin": 406.3,
    "spo2Avg": 96.3,
    "spo2Min": 89.0,
    "respRate": 16.9,
    "sdnn": 43.6,
    "exerciseMin": 5.0
   },
   {
    "date": "2026-09-18",
    "rhr": null,
    "hrAvg": 61.8,
    "steps": 7390.0,
    "sleepMin": 436.3,
    "spo2Avg": 97.1,
    "spo2Min": 95.0,
    "respRate": 17.4,
    "sdnn": 50.7,
    "exerciseMin": 1.0
   },
   {
    "date": "2026-09-19",
    "rhr": 63.0,
    "hrAvg": 71.0,
    "steps": 10874.0,
    "sleepMin": 422.3,
    "spo2Avg": 96.4,
    "spo2Min": 91.0,
    "respRate": 17.2,
    "sdnn": 53.3,
    "exerciseMin": 8.0
   },
   {
    "date": "2026-09-20",
    "rhr": 67.0,
    "hrAvg": 76.4,
    "steps": 6129.0,
    "sleepMin": null,
    "spo2Avg": 96.7,
    "spo2Min": 94.0,
    "respRate": 18.1,
    "sdnn": 37.7,
    "exerciseMin": 2.0
   },
   {
    "date": "2026-09-21",
    "rhr": null,
    "hrAvg": null,
    "steps": 6538.0,
    "sleepMin": 397.3,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-22",
    "rhr": 63.0,
    "hrAvg": 78.9,
    "steps": 6900.0,
    "sleepMin": null,
    "spo2Avg": 95.4,
    "spo2Min": 92.0,
    "respRate": 17.9,
    "sdnn": 39.8,
    "exerciseMin": 16.0
   },
   {
    "date": "2026-09-23",
    "rhr": 69.0,
    "hrAvg": 104.1,
    "steps": 10389.0,
    "sleepMin": null,
    "spo2Avg": 97.5,
    "spo2Min": 97.0,
    "respRate": null,
    "sdnn": 28.0,
    "exerciseMin": 91.0
   },
   {
    "date": "2026-09-24",
    "rhr": 65.0,
    "hrAvg": 134.4,
    "steps": 7147.0,
    "sleepMin": null,
    "spo2Avg": 97.5,
    "spo2Min": 96.0,
    "respRate": null,
    "sdnn": 46.3,
    "exerciseMin": 65.0
   },
   {
    "date": "2026-09-25",
    "rhr": null,
    "hrAvg": null,
    "steps": 4769.0,
    "sleepMin": 488.7,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-26",
    "rhr": 67.0,
    "hrAvg": 74.2,
    "steps": 4926.0,
    "sleepMin": 413.8,
    "spo2Avg": 96.1,
    "spo2Min": 92.0,
    "respRate": 17.6,
    "sdnn": 42.2,
    "exerciseMin": 5.0
   },
   {
    "date": "2026-09-27",
    "rhr": 63.0,
    "hrAvg": 64.9,
    "steps": 3990.0,
    "sleepMin": 243.9,
    "spo2Avg": 97.1,
    "spo2Min": 94.0,
    "respRate": 17.3,
    "sdnn": 48.3,
    "exerciseMin": 0.0
   },
   {
    "date": "2026-09-28",
    "rhr": 70.0,
    "hrAvg": 74.1,
    "steps": 6270.0,
    "sleepMin": null,
    "spo2Avg": 98.0,
    "spo2Min": 96.0,
    "respRate": 17.7,
    "sdnn": 46.6,
    "exerciseMin": 2.0
   },
   {
    "date": "2026-09-29",
    "rhr": 73.0,
    "hrAvg": 87.5,
    "steps": 7097.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 96.0,
    "respRate": null,
    "sdnn": 40.2,
    "exerciseMin": 9.0
   },
   {
    "date": "2026-09-30",
    "rhr": 81.0,
    "hrAvg": 129.9,
    "steps": 6390.0,
    "sleepMin": null,
    "spo2Avg": 98.0,
    "spo2Min": 98.0,
    "respRate": null,
    "sdnn": 21.6,
    "exerciseMin": 68.0
   }
  ],
  "copy": {
   "headline": "睡眠时长均值 405.2 分钟（6.8 小时），低于常见建议区间；其余维度在常见区间内。",
   "summary": [
    "睡眠：16 夜有效，均值 405.2 分钟，低于 7–9 小时常见建议区间；深睡 56.1 分钟，REM 114.4 分钟。",
    "夜间最低血氧：均值 93.5%，单日最低 89.0%，27 天有效。",
    "活动量：日均 7249.5 步；后半段 6761.8 步，较前半段下降 12.6%。",
    "该导出的睡眠无「在床」段，时长按分期合计，可能低估。"
   ],
   "advice": [
    {
     "title": "把睡眠时长补到 7 小时以上",
     "text": "先连续 7 天固定入睡与起床时间，再看睡眠时长是否稳定回到 420 分钟以上。",
     "basis": "睡眠时长均值 405.2 分钟，低于 420–540 分钟的常见建议区间（16 夜有效）",
     "actionLabel": "设定作息提醒"
    },
    {
     "title": "恢复日均活动量",
     "text": "后半段日均步数较前半段下降 12.6%，建议先恢复到前半段的 7737.1 步水平。",
     "basis": "日步数后半段均值 6761.8，较前半段 7737.1 下降 12.6%",
     "actionLabel": "设定每日步数目标"
    },
    {
     "title": "记录夜间最低血氧",
     "text": "单日最低血氧曾到 89.0%；若反复出现或伴日间嗜睡，建议携带记录咨询医生。",
     "basis": "夜间最低血氧均值 93.5%，单日最低 89.0%（27 天有效）",
     "actionLabel": "查看血氧趋势"
    }
   ],
   "boundary": [
    "本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。",
    "穿戴设备血氧不等同医疗级测量，单次低值可能受佩戴松动或体位影响。",
    "睡眠时长按分期合计、缺少在床段，可能低估。",
    "各受试者数据周期不同，不可横向比较。"
   ],
   "sourceNote": "数据来源：穿戴设备导出（逐条记录型），周期 2026-09-01 至 2026-09-30，共 30 天。"
  }
 },
 {
  "code": "C",
  "label": "受试者 C",
  "formatLabel": "数据库表型导出",
  "grade": "insufficient",
  "period": {
   "start": "2026-09-01",
   "end": "2026-09-30",
   "days": 30,
   "validDays": 30
  },
  "dims": [
   {
    "key": "cardio",
    "title": "心血管与心率",
    "status": "notice",
    "rows": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "value": 53.6,
      "days": 24,
      "min": 50.0,
      "max": 60.0,
      "note": "低于成人静息心率常见区间（60–100 bpm）"
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "value": 78.3,
      "days": 30,
      "min": 64.0,
      "max": 114.0
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "value": 53.4,
      "days": 30,
      "min": 45.0,
      "max": 83.0
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "value": 118.1,
      "days": 30,
      "min": 90.0,
      "max": 147.0
     }
    ],
    "trends": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "first": 53.2,
      "second": 54.0,
      "diffPct": 1.4,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-16"
      ],
      "secondRange": [
       "2026-09-17",
       "2026-09-30"
      ]
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "first": 76.5,
      "second": 80.0,
      "diffPct": 4.5,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "first": 51.8,
      "second": 55.0,
      "diffPct": 6.2,
      "direction": "up",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "first": 115.8,
      "second": 120.5,
      "diffPct": 4.0,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     }
    ]
   },
   {
    "key": "sleep",
    "title": "睡眠",
    "status": "missing",
    "rows": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "value": null
     },
     {
      "field": "deepMin",
      "label": "深睡 (分钟)",
      "value": null
     },
     {
      "field": "remMin",
      "label": "REM 睡眠 (分钟)",
      "value": null
     },
     {
      "field": "awakeMin",
      "label": "睡眠中清醒 (分钟)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "spo2",
    "title": "血氧",
    "status": "ok",
    "rows": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "value": 95.8,
      "days": 14,
      "min": 94.0,
      "max": 99.0,
      "note": "在夜间平均血氧常见区间内（95–100 %）"
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "value": 94.5,
      "days": 14,
      "min": 92.0,
      "max": 99.0,
      "note": "在夜间最低血氧关注线内（90–100 %）"
     }
    ],
    "trends": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "first": 95.4,
      "second": 96.1,
      "diffPct": 0.7,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "first": 93.6,
      "second": 95.4,
      "diffPct": 2.0,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-30"
      ]
     }
    ]
   },
   {
    "key": "activity",
    "title": "活动与运动",
    "status": "not_judged",
    "rows": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "value": 4288.8,
      "days": 23,
      "min": 0,
      "max": 12048.0
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "value": null
     },
     {
      "field": "workoutMin",
      "label": "运动时长 (分钟)",
      "value": 65.4,
      "days": 23,
      "min": 17.3,
      "max": 271.2
     }
    ],
    "trends": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "first": 3688.6,
      "second": 4839.0,
      "diffPct": 31.2,
      "direction": "up",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-29"
      ]
     },
     {
      "field": "workoutMin",
      "label": "运动时长 (分钟)",
      "first": 57.2,
      "second": 72.9,
      "diffPct": 27.4,
      "direction": "up",
      "firstRange": [
       "2026-09-01",
       "2026-09-14"
      ],
      "secondRange": [
       "2026-09-15",
       "2026-09-29"
      ]
     }
    ],
    "reason": "步数口径为「仅运动记录中的步数（该导出没有全天步数表）」，不等于全天活动量，本维度不判定"
   },
   {
    "key": "hrv",
    "title": "心率变异性",
    "status": "missing",
    "rows": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "respiration",
    "title": "呼吸",
    "status": "missing",
    "rows": [
     {
      "field": "respRate",
      "label": "呼吸率 (次/分)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "temp",
    "title": "体温",
    "status": "ok",
    "rows": [
     {
      "field": "wristTempMin",
      "label": "腕温下限 (℃)",
      "value": 33.8,
      "days": 14,
      "min": 32.2,
      "max": 34.9
     },
     {
      "field": "wristTempMax",
      "label": "腕温上限 (℃)",
      "value": 34.3,
      "days": 14,
      "min": 32.6,
      "max": 35.2
     }
    ],
    "trends": [
     {
      "field": "wristTempMin",
      "label": "腕温下限 (℃)",
      "first": 33.6,
      "second": 34.0,
      "diffPct": 1.4,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-10"
      ],
      "secondRange": [
       "2026-09-14",
       "2026-09-28"
      ]
     },
     {
      "field": "wristTempMax",
      "label": "腕温上限 (℃)",
      "first": 34.0,
      "second": 34.6,
      "diffPct": 1.8,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-10"
      ],
      "secondRange": [
       "2026-09-14",
       "2026-09-28"
      ]
     }
    ],
    "reason": "仅有原始腕温区间，缺少个人基线，不出偏移判定"
   },
   {
    "key": "stress",
    "title": "压力",
    "status": "ok",
    "rows": [
     {
      "field": "stressAvg",
      "label": "压力均值 (分)",
      "value": 37.5,
      "days": 30,
      "min": 33.0,
      "max": 47.0
     },
     {
      "field": "stressRelaxMin",
      "label": "放松时长 (分钟)",
      "value": 34.2,
      "days": 30,
      "min": 0.0,
      "max": 90.0
     },
     {
      "field": "stressNormalMin",
      "label": "正常压力时长 (分钟)",
      "value": 228.4,
      "days": 30,
      "min": 10.0,
      "max": 378.0
     }
    ],
    "trends": [
     {
      "field": "stressAvg",
      "label": "压力均值 (分)",
      "first": 37.0,
      "second": 37.9,
      "diffPct": 2.5,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     },
     {
      "field": "stressRelaxMin",
      "label": "放松时长 (分钟)",
      "first": 35.8,
      "second": 32.5,
      "diffPct": -9.1,
      "direction": "down",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     },
     {
      "field": "stressNormalMin",
      "label": "正常压力时长 (分钟)",
      "first": 232.8,
      "second": 223.9,
      "diffPct": -3.8,
      "direction": "flat",
      "firstRange": [
       "2026-09-01",
       "2026-09-15"
      ],
      "secondRange": [
       "2026-09-16",
       "2026-09-30"
      ]
     }
    ],
    "reason": "无通用参考区间，只做纵向比较"
   }
  ],
  "anomalies": [
   {
    "field": "sleepMin",
    "label": "睡眠时长 (分钟)",
    "count": 14,
    "issue": "睡眠记录为片段（不足 2 小时），不计入周期统计",
    "firstDate": "2026-09-01",
    "lastDate": "2026-09-28",
    "valueRange": [
     15.0,
     36.0
    ]
   },
   {
    "field": "respRate",
    "label": "呼吸率 (次/分)",
    "count": 10,
    "issue": "呼吸率原始值远超合理范围，疑似单位放大 10 倍，未确认前不采用",
    "firstDate": "2026-09-01",
    "lastDate": "2026-09-28",
    "valueRange": [
     130.0,
     145.0
    ]
   },
   {
    "field": "rhr",
    "label": "静息心率 (bpm)",
    "count": 6,
    "issue": "原始值为 0，按缺失处理",
    "firstDate": "2026-09-05",
    "lastDate": "2026-09-27",
    "valueRange": [
     0,
     0
    ]
   },
   {
    "field": "hrDay",
    "label": "日间心率 (bpm)",
    "count": 5,
    "issue": "原始值为 0，按缺失处理",
    "firstDate": "2026-09-05",
    "lastDate": "2026-09-27",
    "valueRange": [
     0,
     0
    ]
   }
  ],
  "excluded": [
   {
    "field": "睡眠时长与分期",
    "reason": "全部睡眠记录只有 15–36 分钟，是片段而非整夜，睡眠维度不出结论"
   },
   {
    "field": "睡眠期心率",
    "reason": "同样来自 15–36 分钟片段，不作为夜间心率使用"
   },
   {
    "field": "respRate",
    "reason": "单位可疑（130–145），需向数据提供方确认后才能采用"
   },
   {
    "field": "睡眠呼吸筛查",
    "reason": "14/14 条记录 osa_level=-1 且无效血氧占比 100%，筛查结果不可用"
   },
   {
    "field": "鼾声",
    "reason": "全部记录鼾声次数与时长为 0，无法区分「无鼾声」与「未采集」"
   }
  ],
  "notes": [
   "压力表的 max_hr/min_hr/average_hr 三列实际是压力分值，不是心率，已按压力分处理",
   "腕温只给原始区间（已由 0.01℃ 换算为 ℃），缺少个人基线，因此不出「较基线偏移」",
   "运动表存在同一时段的重复行（sport_mode 不同），已按日期+步数+时长去重",
   "含 1 条院外心电记录；波形与结论已在脱敏阶段清除，报告不解读心电"
  ],
  "daily": [
   {
    "date": "2026-09-01",
    "rhr": 52.0,
    "hrAvg": 74.0,
    "steps": 3031.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 94.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-02",
    "rhr": 54.0,
    "hrAvg": 76.0,
    "steps": 3561.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-03",
    "rhr": 55.0,
    "hrAvg": 71.0,
    "steps": 1651.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-04",
    "rhr": 52.0,
    "hrAvg": 64.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-05",
    "rhr": null,
    "hrAvg": 70.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-06",
    "rhr": null,
    "hrAvg": 96.0,
    "steps": 6937.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-07",
    "rhr": 51.0,
    "hrAvg": 69.0,
    "steps": 1877.0,
    "sleepMin": null,
    "spo2Avg": 94.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-08",
    "rhr": 53.0,
    "hrAvg": 79.0,
    "steps": 3061.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 92.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-09",
    "rhr": 53.0,
    "hrAvg": 74.0,
    "steps": 2262.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-10",
    "rhr": 53.0,
    "hrAvg": 74.0,
    "steps": 2888.0,
    "sleepMin": null,
    "spo2Avg": 94.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-11",
    "rhr": 53.0,
    "hrAvg": 76.0,
    "steps": 4084.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-12",
    "rhr": null,
    "hrAvg": 68.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-13",
    "rhr": null,
    "hrAvg": 112.0,
    "steps": 9630.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-14",
    "rhr": 52.0,
    "hrAvg": 69.0,
    "steps": 1593.0,
    "sleepMin": null,
    "spo2Avg": 98.0,
    "spo2Min": 96.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-15",
    "rhr": 54.0,
    "hrAvg": 76.0,
    "steps": 1729.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-16",
    "rhr": 57.0,
    "hrAvg": 76.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-17",
    "rhr": 56.0,
    "hrAvg": 67.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-18",
    "rhr": 52.0,
    "hrAvg": 75.0,
    "steps": 3114.0,
    "sleepMin": null,
    "spo2Avg": 99.0,
    "spo2Min": 99.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-19",
    "rhr": 60.0,
    "hrAvg": 89.0,
    "steps": 8505.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-20",
    "rhr": 51.0,
    "hrAvg": 72.0,
    "steps": 1533.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 95.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-21",
    "rhr": 55.0,
    "hrAvg": 71.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": 97.0,
    "spo2Min": 97.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-22",
    "rhr": 53.0,
    "hrAvg": 68.0,
    "steps": 2922.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 94.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-23",
    "rhr": 53.0,
    "hrAvg": 80.0,
    "steps": 10154.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-24",
    "rhr": 56.0,
    "hrAvg": 92.0,
    "steps": 7155.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-25",
    "rhr": 57.0,
    "hrAvg": 86.0,
    "steps": 5502.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-26",
    "rhr": null,
    "hrAvg": 114.0,
    "steps": 12048.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-27",
    "rhr": null,
    "hrAvg": 94.0,
    "steps": 0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-28",
    "rhr": 50.0,
    "hrAvg": 72.0,
    "steps": 2657.0,
    "sleepMin": null,
    "spo2Avg": 94.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-29",
    "rhr": 55.0,
    "hrAvg": 74.0,
    "steps": 2749.0,
    "sleepMin": null,
    "spo2Avg": null,
    "spo2Min": null,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2026-09-30",
    "rhr": 50.0,
    "hrAvg": 70.0,
    "steps": null,
    "sleepMin": null,
    "spo2Avg": 97.0,
    "spo2Min": 97.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   }
  ],
  "copy": {
   "headline": "本周期可判定维度有限：静息心率均值 53.6 bpm 低于常见区间（提示）；睡眠、呼吸与活动量因数据口径不足不作判定。",
   "summary": [
    "静息心率：24 天有效，均值 53.6 bpm，低于 60–100 bpm 常见区间；规律运动人群常见，若无不适通常不代表异常。",
    "睡眠：14 条记录均为 15–36 分钟片段，不是整夜睡眠，本维度不出结论。",
    "呼吸率：原始值 130–145，疑似单位放大 10 倍，确认前不采用。",
    "睡眠呼吸筛查：14 条记录全部无效血氧占比 100%，筛查结果不可用。",
    "活动量：只有运动记录中的步数（23 天，均值 4288.8 步），不等于全天步数，本维度不判定。"
   ],
   "advice": [
    {
     "title": "确认呼吸率字段单位",
     "text": "向数据提供方确认呼吸率单位；确认后本报告可补出呼吸维度结论。",
     "basis": "呼吸率原始值 130–145，远超 12–20 次/分的常见区间",
     "actionLabel": "查看待确认项"
    },
    {
     "title": "补充整夜睡眠与全天步数",
     "text": "本周期睡眠只有 15–36 分钟片段、步数只有运动记录，补充后可重出睡眠与活动量结论。",
     "basis": "14 条睡眠记录均为片段；步数口径为「仅运动记录中的步数」",
     "actionLabel": "查看数据缺口"
    },
    {
     "title": "保持现有运动习惯",
     "text": "静息心率偏慢在规律运动人群常见，若无头晕乏力等不适，继续保持当前运动量即可。",
     "basis": "静息心率均值 53.6 bpm，低于 60–100 bpm 常见区间（24 天有效）",
     "actionLabel": "查看心率趋势"
    }
   ],
   "boundary": [
    "本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。",
    "本周期含 1 条院外心电记录，报告不解读心电，也不引用其结论。",
    "睡眠呼吸筛查与鼾声数据全部为无效或零值，无法区分「无异常」与「未采集」。",
    "各受试者数据周期不同，不可横向比较。"
   ],
   "sourceNote": "数据来源：穿戴设备导出（数据库表型），周期 2026-09-01 至 2026-09-30，共 30 天。"
  }
 },
 {
  "code": "D",
  "label": "受试者 D",
  "formatLabel": "Key-Value 型导出",
  "grade": "attention",
  "period": {
   "start": "2025-09-01",
   "end": "2025-09-30",
   "days": 30,
   "validDays": 30
  },
  "dims": [
   {
    "key": "cardio",
    "title": "心血管与心率",
    "status": "ok",
    "rows": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "value": 64.5,
      "days": 30,
      "min": 55.0,
      "max": 84.0,
      "note": "在成人静息心率常见区间内（60–100 bpm）"
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "value": 77.6,
      "days": 30,
      "min": 65.0,
      "max": 116.0
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "value": 55.0,
      "days": 30,
      "min": 46.0,
      "max": 72.0
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "value": 135.1,
      "days": 30,
      "min": 93.0,
      "max": 184.0
     }
    ],
    "trends": [
     {
      "field": "rhr",
      "label": "静息心率 (bpm)",
      "first": 68.2,
      "second": 60.9,
      "diffPct": -10.8,
      "direction": "down",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     },
     {
      "field": "hrAvg",
      "label": "日均心率 (bpm)",
      "first": 75.0,
      "second": 80.1,
      "diffPct": 6.8,
      "direction": "up",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     },
     {
      "field": "hrMin",
      "label": "日最低心率 (bpm)",
      "first": 55.9,
      "second": 54.0,
      "diffPct": -3.5,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     },
     {
      "field": "hrMax",
      "label": "日最高心率 (bpm)",
      "first": 134.3,
      "second": 135.9,
      "diffPct": 1.2,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     }
    ]
   },
   {
    "key": "sleep",
    "title": "睡眠",
    "status": "attention",
    "rows": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "value": 370.1,
      "days": 27,
      "min": 211.0,
      "max": 545.0,
      "note": "低于成人每晚常见建议区间 7–9 小时（420–540 分钟）"
     },
     {
      "field": "deepMin",
      "label": "深睡 (分钟)",
      "value": 111.9,
      "days": 27,
      "min": 59.0,
      "max": 160.0
     },
     {
      "field": "remMin",
      "label": "REM 睡眠 (分钟)",
      "value": 85.9,
      "days": 27,
      "min": 45.0,
      "max": 148.0
     },
     {
      "field": "awakeMin",
      "label": "睡眠中清醒 (分钟)",
      "value": 2.6,
      "days": 27,
      "min": 0.0,
      "max": 20.0
     }
    ],
    "trends": [
     {
      "field": "sleepMin",
      "label": "睡眠时长 (分钟)",
      "first": 371.2,
      "second": 369.1,
      "diffPct": -0.6,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     },
     {
      "field": "deepMin",
      "label": "深睡 (分钟)",
      "first": 111.0,
      "second": 112.6,
      "diffPct": 1.5,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     },
     {
      "field": "remMin",
      "label": "REM 睡眠 (分钟)",
      "first": 85.5,
      "second": 86.3,
      "diffPct": 0.9,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     },
     {
      "field": "awakeMin",
      "label": "睡眠中清醒 (分钟)",
      "first": 2.8,
      "second": 2.4,
      "diffPct": -14.9,
      "direction": "down",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     }
    ]
   },
   {
    "key": "spo2",
    "title": "血氧",
    "status": "ok",
    "rows": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "value": 95.9,
      "days": 30,
      "min": 95.0,
      "max": 96.0,
      "note": "在夜间平均血氧常见区间内（95–100 %）"
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "value": 92.5,
      "days": 30,
      "min": 90.0,
      "max": 95.0,
      "note": "在夜间最低血氧关注线内（90–100 %）"
     }
    ],
    "trends": [
     {
      "field": "spo2Avg",
      "label": "平均血氧 (%)",
      "first": 95.9,
      "second": 95.9,
      "diffPct": 0.0,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     },
     {
      "field": "spo2Min",
      "label": "最低血氧 (%)",
      "first": 92.7,
      "second": 92.3,
      "diffPct": -0.4,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     }
    ]
   },
   {
    "key": "activity",
    "title": "活动与运动",
    "status": "attention",
    "rows": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "value": 4727.2,
      "days": 30,
      "min": 317.0,
      "max": 17292.0,
      "note": "低于常见日活动量参考（6000–100000 步）"
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "value": 37.9,
      "days": 29,
      "min": 3.0,
      "max": 306.0
     },
     {
      "field": "workoutMin",
      "label": "运动时长 (分钟)",
      "value": 32.6,
      "days": 2,
      "min": 30.3,
      "max": 35.0
     }
    ],
    "trends": [
     {
      "field": "steps",
      "label": "日步数 (步)",
      "first": 5062.6,
      "second": 4391.9,
      "diffPct": -13.2,
      "direction": "down",
      "firstRange": [
       "2025-09-01",
       "2025-09-15"
      ],
      "secondRange": [
       "2025-09-16",
       "2025-09-30"
      ]
     },
     {
      "field": "exerciseMin",
      "label": "锻炼时长 (分钟)",
      "first": 31.6,
      "second": 43.9,
      "diffPct": 38.9,
      "direction": "up",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     }
    ]
   },
   {
    "key": "hrv",
    "title": "心率变异性",
    "status": "missing",
    "rows": [
     {
      "field": "sdnn",
      "label": "SDNN (ms)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "respiration",
    "title": "呼吸",
    "status": "ok",
    "rows": [
     {
      "field": "respRate",
      "label": "呼吸率 (次/分)",
      "value": 14.2,
      "days": 27,
      "min": 13.0,
      "max": 15.0,
      "note": "在成人静息呼吸率常见区间内（12–20 次/分）"
     }
    ],
    "trends": [
     {
      "field": "respRate",
      "label": "呼吸率 (次/分)",
      "first": 14.2,
      "second": 14.2,
      "diffPct": 0.4,
      "direction": "flat",
      "firstRange": [
       "2025-09-01",
       "2025-09-14"
      ],
      "secondRange": [
       "2025-09-15",
       "2025-09-30"
      ]
     }
    ]
   },
   {
    "key": "temp",
    "title": "体温",
    "status": "missing",
    "rows": [
     {
      "field": "wristTempMin",
      "label": "腕温下限 (℃)",
      "value": null
     },
     {
      "field": "wristTempMax",
      "label": "腕温上限 (℃)",
      "value": null
     }
    ],
    "trends": []
   },
   {
    "key": "stress",
    "title": "压力",
    "status": "missing",
    "rows": [
     {
      "field": "stressAvg",
      "label": "压力均值 (分)",
      "value": null
     },
     {
      "field": "stressRelaxMin",
      "label": "放松时长 (分钟)",
      "value": null
     },
     {
      "field": "stressNormalMin",
      "label": "正常压力时长 (分钟)",
      "value": null
     }
    ],
    "trends": []
   }
  ],
  "anomalies": [],
  "excluded": [
   {
    "field": "sdnn",
    "reason": "该导出不含心率变异性数据"
   }
  ],
  "notes": [
   "呼吸率取自睡眠段的平均呼吸率，非全天",
   "睡眠时长与分期以平台日聚合为准，明细表只用于补呼吸率与静息心率"
  ],
  "daily": [
   {
    "date": "2025-09-01",
    "rhr": 62.0,
    "hrAvg": 71.0,
    "steps": 3469.0,
    "sleepMin": 291.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 16.0
   },
   {
    "date": "2025-09-02",
    "rhr": 74.0,
    "hrAvg": 70.0,
    "steps": 6667.0,
    "sleepMin": 382.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 35.0
   },
   {
    "date": "2025-09-03",
    "rhr": 70.0,
    "hrAvg": 70.0,
    "steps": 2728.0,
    "sleepMin": 484.0,
    "spo2Avg": 96.0,
    "spo2Min": 91.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 16.0
   },
   {
    "date": "2025-09-04",
    "rhr": 72.0,
    "hrAvg": 116.0,
    "steps": 6104.0,
    "sleepMin": 211.0,
    "spo2Avg": 96.0,
    "spo2Min": 95.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 49.0
   },
   {
    "date": "2025-09-05",
    "rhr": 73.0,
    "hrAvg": 69.0,
    "steps": 4356.0,
    "sleepMin": 471.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 18.0
   },
   {
    "date": "2025-09-06",
    "rhr": 68.0,
    "hrAvg": 67.0,
    "steps": 7394.0,
    "sleepMin": 474.0,
    "spo2Avg": 96.0,
    "spo2Min": 91.0,
    "respRate": 13.0,
    "sdnn": null,
    "exerciseMin": 41.0
   },
   {
    "date": "2025-09-07",
    "rhr": 62.0,
    "hrAvg": 66.0,
    "steps": 3116.0,
    "sleepMin": 405.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 13.0
   },
   {
    "date": "2025-09-08",
    "rhr": 63.0,
    "hrAvg": 66.0,
    "steps": 5392.0,
    "sleepMin": 436.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 34.0
   },
   {
    "date": "2025-09-09",
    "rhr": 68.0,
    "hrAvg": 70.0,
    "steps": 3741.0,
    "sleepMin": 340.0,
    "spo2Avg": 96.0,
    "spo2Min": 93.0,
    "respRate": 13.0,
    "sdnn": null,
    "exerciseMin": 17.0
   },
   {
    "date": "2025-09-10",
    "rhr": 67.0,
    "hrAvg": 76.0,
    "steps": 4269.0,
    "sleepMin": 255.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 49.0
   },
   {
    "date": "2025-09-11",
    "rhr": 67.0,
    "hrAvg": 73.0,
    "steps": 5739.0,
    "sleepMin": 237.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 34.0
   },
   {
    "date": "2025-09-12",
    "rhr": 67.0,
    "hrAvg": 68.0,
    "steps": 4115.0,
    "sleepMin": 449.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 19.0
   },
   {
    "date": "2025-09-13",
    "rhr": 84.0,
    "hrAvg": 105.0,
    "steps": 1758.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 95.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 34.0
   },
   {
    "date": "2025-09-14",
    "rhr": 66.0,
    "hrAvg": 71.0,
    "steps": 11331.0,
    "sleepMin": 390.0,
    "spo2Avg": 96.0,
    "spo2Min": 93.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 67.0
   },
   {
    "date": "2025-09-15",
    "rhr": 60.0,
    "hrAvg": 67.0,
    "steps": 5760.0,
    "sleepMin": 243.0,
    "spo2Avg": 95.0,
    "spo2Min": 92.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 31.0
   },
   {
    "date": "2025-09-16",
    "rhr": 66.0,
    "hrAvg": 65.0,
    "steps": 3739.0,
    "sleepMin": 359.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 16.0
   },
   {
    "date": "2025-09-17",
    "rhr": 64.0,
    "hrAvg": 77.0,
    "steps": 6106.0,
    "sleepMin": 364.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 19.0
   },
   {
    "date": "2025-09-18",
    "rhr": 61.0,
    "hrAvg": 80.0,
    "steps": 2247.0,
    "sleepMin": 338.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 12.0
   },
   {
    "date": "2025-09-19",
    "rhr": 60.0,
    "hrAvg": 78.0,
    "steps": 5380.0,
    "sleepMin": 397.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 25.0
   },
   {
    "date": "2025-09-20",
    "rhr": 62.0,
    "hrAvg": 74.0,
    "steps": 1180.0,
    "sleepMin": 545.0,
    "spo2Avg": 95.0,
    "spo2Min": 90.0,
    "respRate": 15.0,
    "sdnn": null,
    "exerciseMin": 3.0
   },
   {
    "date": "2025-09-21",
    "rhr": 65.0,
    "hrAvg": 72.0,
    "steps": 317.0,
    "sleepMin": null,
    "spo2Avg": 96.0,
    "spo2Min": 93.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": null
   },
   {
    "date": "2025-09-22",
    "rhr": 56.0,
    "hrAvg": 75.0,
    "steps": 4114.0,
    "sleepMin": 370.0,
    "spo2Avg": 96.0,
    "spo2Min": 90.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 33.0
   },
   {
    "date": "2025-09-23",
    "rhr": 62.0,
    "hrAvg": 84.0,
    "steps": 3295.0,
    "sleepMin": 276.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 20.0
   },
   {
    "date": "2025-09-24",
    "rhr": 55.0,
    "hrAvg": 78.0,
    "steps": 3411.0,
    "sleepMin": 496.0,
    "spo2Avg": 96.0,
    "spo2Min": 92.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 20.0
   },
   {
    "date": "2025-09-25",
    "rhr": 61.0,
    "hrAvg": 108.0,
    "steps": 17292.0,
    "sleepMin": 298.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 306.0
   },
   {
    "date": "2025-09-26",
    "rhr": 59.0,
    "hrAvg": 78.0,
    "steps": 3267.0,
    "sleepMin": 453.0,
    "spo2Avg": 96.0,
    "spo2Min": 91.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 19.0
   },
   {
    "date": "2025-09-27",
    "rhr": 62.0,
    "hrAvg": 98.0,
    "steps": 2493.0,
    "sleepMin": null,
    "spo2Avg": 95.0,
    "spo2Min": 92.0,
    "respRate": null,
    "sdnn": null,
    "exerciseMin": 69.0
   },
   {
    "date": "2025-09-28",
    "rhr": 57.0,
    "hrAvg": 80.0,
    "steps": 3175.0,
    "sleepMin": 417.0,
    "spo2Avg": 96.0,
    "spo2Min": 90.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 24.0
   },
   {
    "date": "2025-09-29",
    "rhr": 60.0,
    "hrAvg": 81.0,
    "steps": 4009.0,
    "sleepMin": 340.0,
    "spo2Avg": 96.0,
    "spo2Min": 94.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 27.0
   },
   {
    "date": "2025-09-30",
    "rhr": 63.0,
    "hrAvg": 74.0,
    "steps": 5853.0,
    "sleepMin": 271.0,
    "spo2Avg": 96.0,
    "spo2Min": 93.0,
    "respRate": 14.0,
    "sdnn": null,
    "exerciseMin": 34.0
   }
  ],
  "copy": {
   "headline": "睡眠时长均值 370.1 分钟（6.2 小时）、日均 4727.2 步，均低于常见参考；静息心率后半段下降 10.8%。",
   "summary": [
    "睡眠：27 夜有效，均值 370.1 分钟，低于 7–9 小时常见建议区间；深睡 111.9 分钟，REM 85.9 分钟。",
    "活动量：日均 4727.2 步，低于常见参考；后半段 4391.9 步，较前半段下降 13.2%。",
    "静息心率：前半段 68.2 bpm，后半段 60.9 bpm（−10.8%），30 天有效。",
    "夜间最低血氧：均值 92.5%，单日最低 90.0%。"
   ],
   "advice": [
    {
     "title": "把睡眠时长补到 7 小时以上",
     "text": "先连续 7 天固定入睡与起床时间，再看睡眠时长是否稳定回到 420 分钟以上。",
     "basis": "睡眠时长均值 370.1 分钟，低于 420–540 分钟的常见建议区间（27 夜有效）",
     "actionLabel": "设定作息提醒"
    },
    {
     "title": "把日均步数提到常见参考以上",
     "text": "后半段日均 4391.9 步，建议先稳定到每日 6000 步以上。",
     "basis": "日均 4727.2 步，低于 6000 步的常见日活动量参考",
     "actionLabel": "设定每日步数目标"
    },
    {
     "title": "观察静息心率下降",
     "text": "静息心率后半段下降 10.8%，若同时出现乏力或头晕，建议记录并咨询医生。",
     "basis": "静息心率后半段均值 60.9 bpm，较前半段 68.2 bpm 下降 10.8%",
     "actionLabel": "查看心率趋势"
    }
   ],
   "boundary": [
    "本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。",
    "该导出不含心率变异性数据，本次未接入自主神经维度。",
    "呼吸率取自睡眠段的平均呼吸率，不是全天呼吸率。",
    "各受试者数据周期不同，不可横向比较。"
   ],
   "sourceNote": "数据来源：穿戴设备导出（Key-Value 型），周期 2025-09-01 至 2025-09-30，共 30 天。"
  }
 }
]
;
