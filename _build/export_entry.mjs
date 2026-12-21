// _build/export_entry.ts
import fs from "node:fs";
import path from "node:path";

// xpeng-health-demo/src/data/watchReports.ts
var WATCH_PERSON_REPORTS = [
  {
    "code": "A",
    "label": "\u53D7\u8BD5\u8005 A",
    "formatLabel": "\u9010\u6761\u8BB0\u5F55\u578B\u5BFC\u51FA",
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
        "title": "\u5FC3\u8840\u7BA1\u4E0E\u5FC3\u7387",
        "status": "ok",
        "rows": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
            "value": 63.2,
            "days": 20,
            "min": 50,
            "max": 72,
            "note": "\u5728\u6210\u4EBA\u9759\u606F\u5FC3\u7387\u5E38\u89C1\u533A\u95F4\u5185\uFF0860\u2013100 bpm\uFF09"
          },
          {
            "field": "hrAvg",
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "value": 85.3,
            "days": 23,
            "min": 56.6,
            "max": 101.7
          },
          {
            "field": "hrMin",
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "value": 55.3,
            "days": 23,
            "min": 43,
            "max": 89
          },
          {
            "field": "hrMax",
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
            "value": 129.8,
            "days": 23,
            "min": 73,
            "max": 198
          }
        ],
        "trends": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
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
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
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
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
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
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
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
        "title": "\u7761\u7720",
        "status": "not_judged",
        "rows": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
            "value": 284.3,
            "days": 31,
            "min": 192.3,
            "max": 540.5
          }
        ],
        "trends": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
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
        "reason": "\u7761\u7720\u65F6\u957F\u6765\u81EA\u624B\u673A\u5728\u5E8A\u6BB5\uFF0829 \u591C\uFF09\uFF0C\u624B\u8868\u5206\u671F\u4EC5 2 \u591C\uFF1B\u5728\u5E8A\u65F6\u957F\u4E0D\u7B49\u4E8E\u7761\u7720\u65F6\u957F\uFF0C\u5747\u503C\u504F\u4F4E\u66F4\u53EF\u80FD\u662F\u8BB0\u5F55\u4E0D\u5168\uFF0C\u672C\u7EF4\u5EA6\u4E0D\u5224\u5B9A"
      },
      {
        "key": "spo2",
        "title": "\u8840\u6C27",
        "status": "missing",
        "rows": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
            "value": null
          },
          {
            "field": "spo2Min",
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "activity",
        "title": "\u6D3B\u52A8\u4E0E\u8FD0\u52A8",
        "status": "ok",
        "rows": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
            "value": 8647.4,
            "days": 30,
            "min": 3172,
            "max": 19754,
            "note": "\u5728\u5E38\u89C1\u65E5\u6D3B\u52A8\u91CF\u53C2\u8003\u5185\uFF086000\u2013100000 \u6B65\uFF09"
          },
          {
            "field": "exerciseMin",
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "value": 30.3,
            "days": 26,
            "min": 0,
            "max": 112
          },
          {
            "field": "workoutMin",
            "label": "\u8FD0\u52A8\u65F6\u957F (\u5206\u949F)",
            "value": 63.9,
            "days": 6,
            "min": 30.8,
            "max": 120.4
          }
        ],
        "trends": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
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
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "first": 35.1,
            "second": 25.6,
            "diffPct": -27,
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
        "title": "\u5FC3\u7387\u53D8\u5F02\u6027",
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
        "reason": "\u53EA\u505A\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u8F83\uFF0C\u4E0D\u7ED9\u7EDD\u5BF9\u53C2\u8003\u533A\u95F4"
      },
      {
        "key": "respiration",
        "title": "\u547C\u5438",
        "status": "insufficient",
        "rows": [],
        "trends": []
      },
      {
        "key": "temp",
        "title": "\u4F53\u6E29",
        "status": "missing",
        "rows": [
          {
            "field": "wristTempMin",
            "label": "\u8155\u6E29\u4E0B\u9650 (\u2103)",
            "value": null
          },
          {
            "field": "wristTempMax",
            "label": "\u8155\u6E29\u4E0A\u9650 (\u2103)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "stress",
        "title": "\u538B\u529B",
        "status": "missing",
        "rows": [
          {
            "field": "stressAvg",
            "label": "\u538B\u529B\u5747\u503C (\u5206)",
            "value": null
          },
          {
            "field": "stressRelaxMin",
            "label": "\u653E\u677E\u65F6\u957F (\u5206\u949F)",
            "value": null
          },
          {
            "field": "stressNormalMin",
            "label": "\u6B63\u5E38\u538B\u529B\u65F6\u957F (\u5206\u949F)",
            "value": null
          }
        ],
        "trends": []
      }
    ],
    "anomalies": [
      {
        "field": "sleepStages",
        "label": "\u7761\u7720\u5206\u671F",
        "count": 29,
        "issue": "\u7761\u7720\u5206\u671F\u4E0D\u8DB3\uFF0C\u7761\u7720\u65F6\u957F\u6539\u7528\u5728\u5E8A\u65F6\u957F\u66FF\u4EE3\uFF0C\u4E0D\u51FA\u6DF1\u7761\u4E0E REM \u5360\u6BD4",
        "firstDate": "2025-03-31",
        "lastDate": "2025-04-30"
      }
    ],
    "excluded": [
      {
        "field": "spo2",
        "reason": "\u8BE5\u5BFC\u51FA\u4E0D\u542B\u8840\u6C27\u6587\u4EF6"
      }
    ],
    "notes": [
      "\u6B65\u6570\u6309\u6765\u6E90\u5206\u522B\u6C42\u548C\u540E\u53D6\u6700\u5927\u503C\uFF0C\u907F\u514D\u624B\u8868\u4E0E\u624B\u673A\u91CD\u590D\u8BA1\u6570",
      "\u6709 29 \u591C\u7761\u7720\u5206\u671F\u4E0D\u8DB3\uFF0C\u7761\u7720\u65F6\u957F\u6539\u7528\u5728\u5E8A\u65F6\u957F\u66FF\u4EE3\uFF08\u5DF2\u5728\u9010\u65E5\u8BCA\u65AD\u4E2D\u6807\u51FA\uFF09",
      "\u7761\u7720\u6309\u591C\u5F52\u96C6\uFF1A18:00 \u540E\u5F52\u5F53\u65E5\u300112:00 \u524D\u5F52\u524D\u4E00\u591C\uFF0C12\u201318 \u70B9\u5355\u5217\u4E3A\u5C0F\u7761",
      "\u8BE5\u5BFC\u51FA\u53EA\u63D0\u4F9B SDNN\uFF0C\u6CA1\u6709 RMSSD\uFF1B\u62A5\u544A\u7EDF\u4E00\u4F7F\u7528 SDNN \u53E3\u5F84"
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
        "rhr": 62,
        "hrAvg": 79.5,
        "steps": 7597,
        "sleepMin": 275.7,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 43.2,
        "exerciseMin": 34
      },
      {
        "date": "2025-04-02",
        "rhr": 61,
        "hrAvg": 79.5,
        "steps": 12822,
        "sleepMin": 421,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": 16.2,
        "sdnn": 49.9,
        "exerciseMin": 37
      },
      {
        "date": "2025-04-03",
        "rhr": 50,
        "hrAvg": 56.6,
        "steps": 7410,
        "sleepMin": 275.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": 14.7,
        "sdnn": 73.7,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-04",
        "rhr": null,
        "hrAvg": null,
        "steps": 19754,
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
        "steps": 9299,
        "sleepMin": 294.9,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-06",
        "rhr": null,
        "hrAvg": 89,
        "steps": 6342,
        "sleepMin": 277.4,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-07",
        "rhr": 64,
        "hrAvg": 86.6,
        "steps": 7551,
        "sleepMin": 300.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 47.7,
        "exerciseMin": 30
      },
      {
        "date": "2025-04-08",
        "rhr": 62,
        "hrAvg": 83.2,
        "steps": 10577,
        "sleepMin": 261.7,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 55.9,
        "exerciseMin": 101
      },
      {
        "date": "2025-04-09",
        "rhr": 59,
        "hrAvg": 78.9,
        "steps": 5723,
        "sleepMin": 260.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 54.7,
        "exerciseMin": 13
      },
      {
        "date": "2025-04-10",
        "rhr": 61,
        "hrAvg": 95.3,
        "steps": 8827,
        "sleepMin": 298.9,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 53.6,
        "exerciseMin": 35
      },
      {
        "date": "2025-04-11",
        "rhr": 63,
        "hrAvg": 85.1,
        "steps": 7929,
        "sleepMin": 231.6,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 61.7,
        "exerciseMin": 70
      },
      {
        "date": "2025-04-12",
        "rhr": 60,
        "hrAvg": 88.1,
        "steps": 3172,
        "sleepMin": 540.5,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": 17.6,
        "sdnn": 39.1,
        "exerciseMin": 7
      },
      {
        "date": "2025-04-13",
        "rhr": 55,
        "hrAvg": 73.4,
        "steps": 5124,
        "sleepMin": 271.2,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": 13.8,
        "sdnn": 56.9,
        "exerciseMin": 112
      },
      {
        "date": "2025-04-14",
        "rhr": 65,
        "hrAvg": 79.8,
        "steps": 6072,
        "sleepMin": 270.5,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 64,
        "exerciseMin": 17
      },
      {
        "date": "2025-04-15",
        "rhr": 62,
        "hrAvg": 85,
        "steps": 6801,
        "sleepMin": 284.4,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 58.1,
        "exerciseMin": 13
      },
      {
        "date": "2025-04-16",
        "rhr": 72,
        "hrAvg": 97.7,
        "steps": 6879,
        "sleepMin": 266.1,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 44.6,
        "exerciseMin": 22
      },
      {
        "date": "2025-04-17",
        "rhr": 67,
        "hrAvg": 82.8,
        "steps": 7495,
        "sleepMin": 262.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 45.3,
        "exerciseMin": 44
      },
      {
        "date": "2025-04-18",
        "rhr": null,
        "hrAvg": null,
        "steps": 6166,
        "sleepMin": 192.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-19",
        "rhr": 70,
        "hrAvg": 89.6,
        "steps": 4970,
        "sleepMin": 237.2,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 53.9,
        "exerciseMin": 8
      },
      {
        "date": "2025-04-20",
        "rhr": null,
        "hrAvg": 73,
        "steps": 11894,
        "sleepMin": 223.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-21",
        "rhr": 65,
        "hrAvg": 91.2,
        "steps": 10933,
        "sleepMin": 326,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 44,
        "exerciseMin": 24
      },
      {
        "date": "2025-04-22",
        "rhr": 63,
        "hrAvg": 91.5,
        "steps": 16276,
        "sleepMin": 302.4,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 49.1,
        "exerciseMin": 56
      },
      {
        "date": "2025-04-23",
        "rhr": null,
        "hrAvg": null,
        "steps": 7007,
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
        "steps": 5333,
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
        "steps": 5800,
        "sleepMin": 254.1,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2025-04-26",
        "rhr": 66,
        "hrAvg": 93.8,
        "steps": 15800,
        "sleepMin": 233.6,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 54.6,
        "exerciseMin": 50
      },
      {
        "date": "2025-04-27",
        "rhr": null,
        "hrAvg": 101.7,
        "steps": 10862,
        "sleepMin": 287.2,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 25.7,
        "exerciseMin": 64
      },
      {
        "date": "2025-04-28",
        "rhr": 68,
        "hrAvg": 89.5,
        "steps": 9099,
        "sleepMin": 293.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 38.3,
        "exerciseMin": 32
      },
      {
        "date": "2025-04-29",
        "rhr": 69,
        "hrAvg": 91.6,
        "steps": 7114,
        "sleepMin": 255.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": 51.1,
        "exerciseMin": 20
      },
      {
        "date": "2025-04-30",
        "rhr": null,
        "hrAvg": null,
        "steps": 8795,
        "sleepMin": 201.9,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      }
    ],
    "copy": {
      "headline": "\u672C\u5468\u671F\u9759\u606F\u5FC3\u7387\u540E\u534A\u6BB5\u8F83\u524D\u534A\u6BB5\u4E0A\u5347 11.7%\uFF0C\u5FC3\u7387\u53D8\u5F02\u6027\u540C\u671F\u4E0B\u964D 10.4%\uFF1B\u7761\u7720\u4E0E\u8840\u6C27\u56E0\u6570\u636E\u53E3\u5F84\u4E0D\u8DB3\u4E0D\u4F5C\u5224\u5B9A\u3002",
      "summary": [
        "\u9759\u606F\u5FC3\u7387\uFF1A\u524D\u534A\u6BB5\u5747\u503C 59.7 bpm\uFF0C\u540E\u534A\u6BB5 66.7 bpm\uFF08+11.7%\uFF09\uFF0C20 \u5929\u6709\u6548\u3002",
        "\u5FC3\u7387\u53D8\u5F02\u6027 SDNN\uFF1A\u524D\u534A\u6BB5 53.6 ms\uFF0C\u540E\u534A\u6BB5 48.1 ms\uFF08\u221210.4%\uFF09\uFF0C21 \u5929\u6709\u6548\uFF1B\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u8F83\u3002",
        "\u7761\u7720\uFF1A31 \u591C\u8BB0\u5F55\u4E2D 29 \u591C\u7761\u7720\u5206\u671F\u4E0D\u8DB3\uFF0C\u65F6\u957F\u6539\u7528\u5728\u5E8A\u65F6\u957F\uFF08\u5747\u503C 284.3 \u5206\u949F\uFF09\uFF0C\u672C\u7EF4\u5EA6\u4E0D\u5224\u5B9A\u3002",
        "\u8840\u6C27\uFF1A\u8BE5\u5BFC\u51FA\u4E0D\u542B\u8840\u6C27\u6570\u636E\uFF0C\u672C\u6B21\u672A\u63A5\u5165\u3002"
      ],
      "advice": [
        {
          "title": "\u8FDE\u7EED\u590D\u6D4B\u9759\u606F\u5FC3\u7387",
          "text": "\u56FA\u5B9A\u6BCF\u65E5\u6668\u8D77\u65F6\u6BB5\u6D4B\u91CF\u5E76\u8BB0\u5F55\u9759\u606F\u5FC3\u7387\uFF0C\u8FDE\u7EED 7 \u5929\uFF0C\u89C2\u5BDF\u662F\u5426\u56DE\u843D\u5230\u5468\u671F\u524D\u534A\u6BB5\u6C34\u5E73\u3002",
          "basis": "\u9759\u606F\u5FC3\u7387\u540E\u534A\u6BB5\u5747\u503C 66.7 bpm\uFF0C\u8F83\u524D\u534A\u6BB5 59.7 bpm \u4E0A\u5347 11.7%",
          "actionLabel": "\u8BBE\u5B9A\u6BCF\u65E5\u63D0\u9192"
        },
        {
          "title": "\u8865\u5168\u7761\u7720\u8BB0\u5F55",
          "text": "\u7761\u7720\u65F6\u4F69\u6234\u624B\u8868\u5E76\u5F00\u542F\u7761\u7720\u5206\u671F\uFF0C\u4F7F\u540E\u7EED\u5468\u671F\u80FD\u7ED9\u51FA\u6DF1\u7761\u4E0E REM \u5360\u6BD4\u3002",
          "basis": "31 \u591C\u4E2D 29 \u591C\u7761\u7720\u5206\u671F\u4E0D\u8DB3\uFF0C\u7761\u7720\u65F6\u957F\u53EA\u80FD\u7528\u300C\u5728\u5E8A\u65F6\u957F\u300D\u66FF\u4EE3",
          "actionLabel": "\u67E5\u770B\u4F69\u6234\u8BF4\u660E"
        }
      ],
      "boundary": [
        "\u672C\u62A5\u544A\u7531\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\u7684\u5468\u671F\u6570\u636E\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u3002",
        "\u7A7F\u6234\u8BBE\u5907\u7684\u5FC3\u7387\u53D8\u5F02\u6027\u4E0E\u8840\u6C27\u4E0D\u7B49\u540C\u533B\u7597\u7EA7\u6D4B\u91CF\uFF1BSDNN \u53EA\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u8F83\uFF0C\u4E0D\u5BF9\u6807\u5FC3\u7535\u56FE\u5E38\u6A21\u3002",
        "\u7761\u7720\u65F6\u957F\u4E3A\u300C\u5728\u5E8A\u65F6\u957F\u300D\uFF0C\u4E0D\u7B49\u4E8E\u5B9E\u9645\u7761\u7720\u65F6\u957F\uFF0C\u672C\u5468\u671F\u4E0D\u51FA\u6DF1\u7761\u4E0E REM \u5360\u6BD4\u3002",
        "\u5404\u53D7\u8BD5\u8005\u6570\u636E\u5468\u671F\u4E0D\u540C\uFF0C\u4E0D\u53EF\u6A2A\u5411\u6BD4\u8F83\u3002"
      ],
      "sourceNote": "\u6570\u636E\u6765\u6E90\uFF1A\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\uFF08\u9010\u6761\u8BB0\u5F55\u578B\uFF09\uFF0C\u5468\u671F 2025-03-31 \u81F3 2025-04-30\uFF0C\u5171 31 \u5929\u3002"
    }
  },
  {
    "code": "B",
    "label": "\u53D7\u8BD5\u8005 B",
    "formatLabel": "\u9010\u6761\u8BB0\u5F55\u578B\u5BFC\u51FA",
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
        "title": "\u5FC3\u8840\u7BA1\u4E0E\u5FC3\u7387",
        "status": "ok",
        "rows": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
            "value": 66.6,
            "days": 26,
            "min": 61,
            "max": 81,
            "note": "\u5728\u6210\u4EBA\u9759\u606F\u5FC3\u7387\u5E38\u89C1\u533A\u95F4\u5185\uFF0860\u2013100 bpm\uFF09"
          },
          {
            "field": "hrAvg",
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "value": 87,
            "days": 27,
            "min": 61.2,
            "max": 134.4
          },
          {
            "field": "hrMin",
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "value": 57.1,
            "days": 27,
            "min": 44,
            "max": 72
          },
          {
            "field": "hrMax",
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
            "value": 120,
            "days": 27,
            "min": 81,
            "max": 182
          }
        ],
        "trends": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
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
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "first": 89.3,
            "second": 84.9,
            "diffPct": -5,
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
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "first": 58.3,
            "second": 56,
            "diffPct": -4,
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
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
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
        "title": "\u7761\u7720",
        "status": "attention",
        "rows": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
            "value": 405.2,
            "days": 16,
            "min": 243.9,
            "max": 488.7,
            "note": "\u4F4E\u4E8E\u6210\u4EBA\u6BCF\u665A\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4 7\u20139 \u5C0F\u65F6\uFF08420\u2013540 \u5206\u949F\uFF09"
          },
          {
            "field": "deepMin",
            "label": "\u6DF1\u7761 (\u5206\u949F)",
            "value": 56.1,
            "days": 16,
            "min": 33.5,
            "max": 74.5
          },
          {
            "field": "remMin",
            "label": "REM \u7761\u7720 (\u5206\u949F)",
            "value": 114.4,
            "days": 16,
            "min": 62.5,
            "max": 148.4
          },
          {
            "field": "awakeMin",
            "label": "\u7761\u7720\u4E2D\u6E05\u9192 (\u5206\u949F)",
            "value": 6.2,
            "days": 16,
            "min": 0,
            "max": 20.5
          }
        ],
        "trends": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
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
            "label": "\u6DF1\u7761 (\u5206\u949F)",
            "first": 55,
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
            "label": "REM \u7761\u7720 (\u5206\u949F)",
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
            "label": "\u7761\u7720\u4E2D\u6E05\u9192 (\u5206\u949F)",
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
        "title": "\u8840\u6C27",
        "status": "ok",
        "rows": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
            "value": 96.4,
            "days": 27,
            "min": 93.7,
            "max": 98,
            "note": "\u5728\u591C\u95F4\u5E73\u5747\u8840\u6C27\u5E38\u89C1\u533A\u95F4\u5185\uFF0895\u2013100 %\uFF09"
          },
          {
            "field": "spo2Min",
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
            "value": 93.5,
            "days": 27,
            "min": 89,
            "max": 98,
            "note": "\u5728\u591C\u95F4\u6700\u4F4E\u8840\u6C27\u5173\u6CE8\u7EBF\u5185\uFF0890\u2013100 %\uFF09"
          }
        ],
        "trends": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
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
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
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
        "title": "\u6D3B\u52A8\u4E0E\u8FD0\u52A8",
        "status": "ok",
        "rows": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
            "value": 7249.5,
            "days": 30,
            "min": 3990,
            "max": 16827,
            "note": "\u5728\u5E38\u89C1\u65E5\u6D3B\u52A8\u91CF\u53C2\u8003\u5185\uFF086000\u2013100000 \u6B65\uFF09"
          },
          {
            "field": "exerciseMin",
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "value": 25.9,
            "days": 30,
            "min": 0,
            "max": 149
          },
          {
            "field": "workoutMin",
            "label": "\u8FD0\u52A8\u65F6\u957F (\u5206\u949F)",
            "value": 75.9,
            "days": 8,
            "min": 48.9,
            "max": 124.9
          }
        ],
        "trends": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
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
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "first": 33,
            "second": 18.8,
            "diffPct": -43,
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
        "title": "\u5FC3\u7387\u53D8\u5F02\u6027",
        "status": "ok",
        "rows": [
          {
            "field": "sdnn",
            "label": "SDNN (ms)",
            "value": 42,
            "days": 27,
            "min": 21.6,
            "max": 61.7
          }
        ],
        "trends": [
          {
            "field": "sdnn",
            "label": "SDNN (ms)",
            "first": 43,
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
        "reason": "\u53EA\u505A\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u8F83\uFF0C\u4E0D\u7ED9\u7EDD\u5BF9\u53C2\u8003\u533A\u95F4"
      },
      {
        "key": "respiration",
        "title": "\u547C\u5438",
        "status": "ok",
        "rows": [
          {
            "field": "respRate",
            "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
            "value": 17.7,
            "days": 17,
            "min": 16.1,
            "max": 21,
            "note": "\u5728\u6210\u4EBA\u9759\u606F\u547C\u5438\u7387\u5E38\u89C1\u533A\u95F4\u5185\uFF0812\u201320 \u6B21/\u5206\uFF09"
          }
        ],
        "trends": [
          {
            "field": "respRate",
            "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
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
        "title": "\u4F53\u6E29",
        "status": "missing",
        "rows": [
          {
            "field": "wristTempMin",
            "label": "\u8155\u6E29\u4E0B\u9650 (\u2103)",
            "value": null
          },
          {
            "field": "wristTempMax",
            "label": "\u8155\u6E29\u4E0A\u9650 (\u2103)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "stress",
        "title": "\u538B\u529B",
        "status": "missing",
        "rows": [
          {
            "field": "stressAvg",
            "label": "\u538B\u529B\u5747\u503C (\u5206)",
            "value": null
          },
          {
            "field": "stressRelaxMin",
            "label": "\u653E\u677E\u65F6\u957F (\u5206\u949F)",
            "value": null
          },
          {
            "field": "stressNormalMin",
            "label": "\u6B63\u5E38\u538B\u529B\u65F6\u957F (\u5206\u949F)",
            "value": null
          }
        ],
        "trends": []
      }
    ],
    "anomalies": [],
    "excluded": [],
    "notes": [
      "\u6B65\u6570\u6309\u6765\u6E90\u5206\u522B\u6C42\u548C\u540E\u53D6\u6700\u5927\u503C\uFF0C\u907F\u514D\u624B\u8868\u4E0E\u624B\u673A\u91CD\u590D\u8BA1\u6570",
      "\u7761\u7720\u5BFC\u51FA\u65E0\u300C\u5728\u5E8A\u300D\u6BB5\uFF0C\u7761\u7720\u65F6\u957F\u6309\u5206\u671F\u5408\u8BA1\uFF0C\u53EF\u80FD\u4F4E\u4F30",
      "\u7761\u7720\u6309\u591C\u5F52\u96C6\uFF1A18:00 \u540E\u5F52\u5F53\u65E5\u300112:00 \u524D\u5F52\u524D\u4E00\u591C\uFF0C12\u201318 \u70B9\u5355\u5217\u4E3A\u5C0F\u7761",
      "\u8840\u6C27\u539F\u59CB\u503C\u4E3A 0\u20131 \u6BD4\u4F8B\uFF0C\u5DF2 \xD7100 \u8F6C\u4E3A\u767E\u5206\u6BD4",
      "\u8BE5\u5BFC\u51FA\u53EA\u63D0\u4F9B SDNN\uFF0C\u6CA1\u6709 RMSSD\uFF1B\u62A5\u544A\u7EDF\u4E00\u4F7F\u7528 SDNN \u53E3\u5F84"
    ],
    "daily": [
      {
        "date": "2026-09-01",
        "rhr": 63,
        "hrAvg": 71.8,
        "steps": 6137,
        "sleepMin": null,
        "spo2Avg": 98,
        "spo2Min": 98,
        "respRate": null,
        "sdnn": 39,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-02",
        "rhr": 64,
        "hrAvg": 77.4,
        "steps": 8576,
        "sleepMin": null,
        "spo2Avg": 93.7,
        "spo2Min": 91,
        "respRate": null,
        "sdnn": 42.1,
        "exerciseMin": 13
      },
      {
        "date": "2026-09-03",
        "rhr": 63,
        "hrAvg": 124.9,
        "steps": 10194,
        "sleepMin": null,
        "spo2Avg": 95.6,
        "spo2Min": 91,
        "respRate": null,
        "sdnn": 49.8,
        "exerciseMin": 71
      },
      {
        "date": "2026-09-04",
        "rhr": 67,
        "hrAvg": 80.4,
        "steps": 6242,
        "sleepMin": null,
        "spo2Avg": 94.5,
        "spo2Min": 90,
        "respRate": null,
        "sdnn": 34.7,
        "exerciseMin": 2
      },
      {
        "date": "2026-09-05",
        "rhr": null,
        "hrAvg": null,
        "steps": 5009,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-06",
        "rhr": 79,
        "hrAvg": 106.7,
        "steps": 9434,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 95,
        "respRate": null,
        "sdnn": 29.2,
        "exerciseMin": 20
      },
      {
        "date": "2026-09-07",
        "rhr": 65,
        "hrAvg": 119,
        "steps": 11401,
        "sleepMin": 404.8,
        "spo2Avg": 96.2,
        "spo2Min": 94,
        "respRate": 21,
        "sdnn": 44.4,
        "exerciseMin": 129
      },
      {
        "date": "2026-09-08",
        "rhr": 66,
        "hrAvg": 83.7,
        "steps": 7706,
        "sleepMin": 374.8,
        "spo2Avg": 96.3,
        "spo2Min": 94,
        "respRate": 17,
        "sdnn": 43.7,
        "exerciseMin": 13
      },
      {
        "date": "2026-09-09",
        "rhr": 64,
        "hrAvg": 111.1,
        "steps": 16827,
        "sleepMin": 414.8,
        "spo2Avg": 94.8,
        "spo2Min": 92,
        "respRate": 18,
        "sdnn": 42.6,
        "exerciseMin": 149
      },
      {
        "date": "2026-09-10",
        "rhr": 68,
        "hrAvg": 80.9,
        "steps": 10159,
        "sleepMin": 398.3,
        "spo2Avg": 96.3,
        "spo2Min": 90,
        "respRate": 17.2,
        "sdnn": 46.9,
        "exerciseMin": 31
      },
      {
        "date": "2026-09-11",
        "rhr": 64,
        "hrAvg": 71.5,
        "steps": 4599,
        "sleepMin": 415.8,
        "spo2Avg": 97.1,
        "spo2Min": 95,
        "respRate": 16.1,
        "sdnn": 45.3,
        "exerciseMin": 1
      },
      {
        "date": "2026-09-12",
        "rhr": 61,
        "hrAvg": 101.3,
        "steps": 4752,
        "sleepMin": 478.8,
        "spo2Avg": 96.2,
        "spo2Min": 94,
        "respRate": 18.2,
        "sdnn": 61.7,
        "exerciseMin": 63
      },
      {
        "date": "2026-09-13",
        "rhr": 63,
        "hrAvg": 61.2,
        "steps": 5794,
        "sleepMin": 399.3,
        "spo2Avg": 96.7,
        "spo2Min": 94,
        "respRate": 17.5,
        "sdnn": 52.3,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-14",
        "rhr": 66,
        "hrAvg": 70.7,
        "steps": 3994,
        "sleepMin": 410.8,
        "spo2Avg": 95.9,
        "spo2Min": 93,
        "respRate": 17.7,
        "sdnn": 27.5,
        "exerciseMin": 1
      },
      {
        "date": "2026-09-15",
        "rhr": 66,
        "hrAvg": 71,
        "steps": 5233,
        "sleepMin": null,
        "spo2Avg": 95.7,
        "spo2Min": 89,
        "respRate": 17.6,
        "sdnn": 39.3,
        "exerciseMin": 2
      },
      {
        "date": "2026-09-16",
        "rhr": 66,
        "hrAvg": 86.9,
        "steps": 6681,
        "sleepMin": 376.8,
        "spo2Avg": 96.7,
        "spo2Min": 95,
        "respRate": null,
        "sdnn": 38,
        "exerciseMin": 10
      },
      {
        "date": "2026-09-17",
        "rhr": 65,
        "hrAvg": 72.9,
        "steps": 5937,
        "sleepMin": 406.3,
        "spo2Avg": 96.3,
        "spo2Min": 89,
        "respRate": 16.9,
        "sdnn": 43.6,
        "exerciseMin": 5
      },
      {
        "date": "2026-09-18",
        "rhr": null,
        "hrAvg": 61.8,
        "steps": 7390,
        "sleepMin": 436.3,
        "spo2Avg": 97.1,
        "spo2Min": 95,
        "respRate": 17.4,
        "sdnn": 50.7,
        "exerciseMin": 1
      },
      {
        "date": "2026-09-19",
        "rhr": 63,
        "hrAvg": 71,
        "steps": 10874,
        "sleepMin": 422.3,
        "spo2Avg": 96.4,
        "spo2Min": 91,
        "respRate": 17.2,
        "sdnn": 53.3,
        "exerciseMin": 8
      },
      {
        "date": "2026-09-20",
        "rhr": 67,
        "hrAvg": 76.4,
        "steps": 6129,
        "sleepMin": null,
        "spo2Avg": 96.7,
        "spo2Min": 94,
        "respRate": 18.1,
        "sdnn": 37.7,
        "exerciseMin": 2
      },
      {
        "date": "2026-09-21",
        "rhr": null,
        "hrAvg": null,
        "steps": 6538,
        "sleepMin": 397.3,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-22",
        "rhr": 63,
        "hrAvg": 78.9,
        "steps": 6900,
        "sleepMin": null,
        "spo2Avg": 95.4,
        "spo2Min": 92,
        "respRate": 17.9,
        "sdnn": 39.8,
        "exerciseMin": 16
      },
      {
        "date": "2026-09-23",
        "rhr": 69,
        "hrAvg": 104.1,
        "steps": 10389,
        "sleepMin": null,
        "spo2Avg": 97.5,
        "spo2Min": 97,
        "respRate": null,
        "sdnn": 28,
        "exerciseMin": 91
      },
      {
        "date": "2026-09-24",
        "rhr": 65,
        "hrAvg": 134.4,
        "steps": 7147,
        "sleepMin": null,
        "spo2Avg": 97.5,
        "spo2Min": 96,
        "respRate": null,
        "sdnn": 46.3,
        "exerciseMin": 65
      },
      {
        "date": "2026-09-25",
        "rhr": null,
        "hrAvg": null,
        "steps": 4769,
        "sleepMin": 488.7,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-26",
        "rhr": 67,
        "hrAvg": 74.2,
        "steps": 4926,
        "sleepMin": 413.8,
        "spo2Avg": 96.1,
        "spo2Min": 92,
        "respRate": 17.6,
        "sdnn": 42.2,
        "exerciseMin": 5
      },
      {
        "date": "2026-09-27",
        "rhr": 63,
        "hrAvg": 64.9,
        "steps": 3990,
        "sleepMin": 243.9,
        "spo2Avg": 97.1,
        "spo2Min": 94,
        "respRate": 17.3,
        "sdnn": 48.3,
        "exerciseMin": 0
      },
      {
        "date": "2026-09-28",
        "rhr": 70,
        "hrAvg": 74.1,
        "steps": 6270,
        "sleepMin": null,
        "spo2Avg": 98,
        "spo2Min": 96,
        "respRate": 17.7,
        "sdnn": 46.6,
        "exerciseMin": 2
      },
      {
        "date": "2026-09-29",
        "rhr": 73,
        "hrAvg": 87.5,
        "steps": 7097,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 96,
        "respRate": null,
        "sdnn": 40.2,
        "exerciseMin": 9
      },
      {
        "date": "2026-09-30",
        "rhr": 81,
        "hrAvg": 129.9,
        "steps": 6390,
        "sleepMin": null,
        "spo2Avg": 98,
        "spo2Min": 98,
        "respRate": null,
        "sdnn": 21.6,
        "exerciseMin": 68
      }
    ],
    "copy": {
      "headline": "\u7761\u7720\u65F6\u957F\u5747\u503C 405.2 \u5206\u949F\uFF086.8 \u5C0F\u65F6\uFF09\uFF0C\u4F4E\u4E8E\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4\uFF1B\u5176\u4F59\u7EF4\u5EA6\u5728\u5E38\u89C1\u533A\u95F4\u5185\u3002",
      "summary": [
        "\u7761\u7720\uFF1A16 \u591C\u6709\u6548\uFF0C\u5747\u503C 405.2 \u5206\u949F\uFF0C\u4F4E\u4E8E 7\u20139 \u5C0F\u65F6\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4\uFF1B\u6DF1\u7761 56.1 \u5206\u949F\uFF0CREM 114.4 \u5206\u949F\u3002",
        "\u591C\u95F4\u6700\u4F4E\u8840\u6C27\uFF1A\u5747\u503C 93.5%\uFF0C\u5355\u65E5\u6700\u4F4E 89.0%\uFF0C27 \u5929\u6709\u6548\u3002",
        "\u6D3B\u52A8\u91CF\uFF1A\u65E5\u5747 7249.5 \u6B65\uFF1B\u540E\u534A\u6BB5 6761.8 \u6B65\uFF0C\u8F83\u524D\u534A\u6BB5\u4E0B\u964D 12.6%\u3002",
        "\u8BE5\u5BFC\u51FA\u7684\u7761\u7720\u65E0\u300C\u5728\u5E8A\u300D\u6BB5\uFF0C\u65F6\u957F\u6309\u5206\u671F\u5408\u8BA1\uFF0C\u53EF\u80FD\u4F4E\u4F30\u3002"
      ],
      "advice": [
        {
          "title": "\u628A\u7761\u7720\u65F6\u957F\u8865\u5230 7 \u5C0F\u65F6\u4EE5\u4E0A",
          "text": "\u5148\u8FDE\u7EED 7 \u5929\u56FA\u5B9A\u5165\u7761\u4E0E\u8D77\u5E8A\u65F6\u95F4\uFF0C\u518D\u770B\u7761\u7720\u65F6\u957F\u662F\u5426\u7A33\u5B9A\u56DE\u5230 420 \u5206\u949F\u4EE5\u4E0A\u3002",
          "basis": "\u7761\u7720\u65F6\u957F\u5747\u503C 405.2 \u5206\u949F\uFF0C\u4F4E\u4E8E 420\u2013540 \u5206\u949F\u7684\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4\uFF0816 \u591C\u6709\u6548\uFF09",
          "actionLabel": "\u8BBE\u5B9A\u4F5C\u606F\u63D0\u9192"
        },
        {
          "title": "\u6062\u590D\u65E5\u5747\u6D3B\u52A8\u91CF",
          "text": "\u540E\u534A\u6BB5\u65E5\u5747\u6B65\u6570\u8F83\u524D\u534A\u6BB5\u4E0B\u964D 12.6%\uFF0C\u5EFA\u8BAE\u5148\u6062\u590D\u5230\u524D\u534A\u6BB5\u7684 7737.1 \u6B65\u6C34\u5E73\u3002",
          "basis": "\u65E5\u6B65\u6570\u540E\u534A\u6BB5\u5747\u503C 6761.8\uFF0C\u8F83\u524D\u534A\u6BB5 7737.1 \u4E0B\u964D 12.6%",
          "actionLabel": "\u8BBE\u5B9A\u6BCF\u65E5\u6B65\u6570\u76EE\u6807"
        },
        {
          "title": "\u8BB0\u5F55\u591C\u95F4\u6700\u4F4E\u8840\u6C27",
          "text": "\u5355\u65E5\u6700\u4F4E\u8840\u6C27\u66FE\u5230 89.0%\uFF1B\u82E5\u53CD\u590D\u51FA\u73B0\u6216\u4F34\u65E5\u95F4\u55DC\u7761\uFF0C\u5EFA\u8BAE\u643A\u5E26\u8BB0\u5F55\u54A8\u8BE2\u533B\u751F\u3002",
          "basis": "\u591C\u95F4\u6700\u4F4E\u8840\u6C27\u5747\u503C 93.5%\uFF0C\u5355\u65E5\u6700\u4F4E 89.0%\uFF0827 \u5929\u6709\u6548\uFF09",
          "actionLabel": "\u67E5\u770B\u8840\u6C27\u8D8B\u52BF"
        }
      ],
      "boundary": [
        "\u672C\u62A5\u544A\u7531\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\u7684\u5468\u671F\u6570\u636E\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u3002",
        "\u7A7F\u6234\u8BBE\u5907\u8840\u6C27\u4E0D\u7B49\u540C\u533B\u7597\u7EA7\u6D4B\u91CF\uFF0C\u5355\u6B21\u4F4E\u503C\u53EF\u80FD\u53D7\u4F69\u6234\u677E\u52A8\u6216\u4F53\u4F4D\u5F71\u54CD\u3002",
        "\u7761\u7720\u65F6\u957F\u6309\u5206\u671F\u5408\u8BA1\u3001\u7F3A\u5C11\u5728\u5E8A\u6BB5\uFF0C\u53EF\u80FD\u4F4E\u4F30\u3002",
        "\u5404\u53D7\u8BD5\u8005\u6570\u636E\u5468\u671F\u4E0D\u540C\uFF0C\u4E0D\u53EF\u6A2A\u5411\u6BD4\u8F83\u3002"
      ],
      "sourceNote": "\u6570\u636E\u6765\u6E90\uFF1A\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\uFF08\u9010\u6761\u8BB0\u5F55\u578B\uFF09\uFF0C\u5468\u671F 2026-09-01 \u81F3 2026-09-30\uFF0C\u5171 30 \u5929\u3002"
    }
  },
  {
    "code": "C",
    "label": "\u53D7\u8BD5\u8005 C",
    "formatLabel": "\u6570\u636E\u5E93\u8868\u578B\u5BFC\u51FA",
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
        "title": "\u5FC3\u8840\u7BA1\u4E0E\u5FC3\u7387",
        "status": "notice",
        "rows": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
            "value": 53.6,
            "days": 24,
            "min": 50,
            "max": 60,
            "note": "\u4F4E\u4E8E\u6210\u4EBA\u9759\u606F\u5FC3\u7387\u5E38\u89C1\u533A\u95F4\uFF0860\u2013100 bpm\uFF09"
          },
          {
            "field": "hrAvg",
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "value": 78.3,
            "days": 30,
            "min": 64,
            "max": 114
          },
          {
            "field": "hrMin",
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "value": 53.4,
            "days": 30,
            "min": 45,
            "max": 83
          },
          {
            "field": "hrMax",
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
            "value": 118.1,
            "days": 30,
            "min": 90,
            "max": 147
          }
        ],
        "trends": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
            "first": 53.2,
            "second": 54,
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
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "first": 76.5,
            "second": 80,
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
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "first": 51.8,
            "second": 55,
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
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
            "first": 115.8,
            "second": 120.5,
            "diffPct": 4,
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
        "title": "\u7761\u7720",
        "status": "missing",
        "rows": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
            "value": null
          },
          {
            "field": "deepMin",
            "label": "\u6DF1\u7761 (\u5206\u949F)",
            "value": null
          },
          {
            "field": "remMin",
            "label": "REM \u7761\u7720 (\u5206\u949F)",
            "value": null
          },
          {
            "field": "awakeMin",
            "label": "\u7761\u7720\u4E2D\u6E05\u9192 (\u5206\u949F)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "spo2",
        "title": "\u8840\u6C27",
        "status": "ok",
        "rows": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
            "value": 95.8,
            "days": 14,
            "min": 94,
            "max": 99,
            "note": "\u5728\u591C\u95F4\u5E73\u5747\u8840\u6C27\u5E38\u89C1\u533A\u95F4\u5185\uFF0895\u2013100 %\uFF09"
          },
          {
            "field": "spo2Min",
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
            "value": 94.5,
            "days": 14,
            "min": 92,
            "max": 99,
            "note": "\u5728\u591C\u95F4\u6700\u4F4E\u8840\u6C27\u5173\u6CE8\u7EBF\u5185\uFF0890\u2013100 %\uFF09"
          }
        ],
        "trends": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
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
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
            "first": 93.6,
            "second": 95.4,
            "diffPct": 2,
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
        "title": "\u6D3B\u52A8\u4E0E\u8FD0\u52A8",
        "status": "not_judged",
        "rows": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
            "value": 4288.8,
            "days": 23,
            "min": 0,
            "max": 12048
          },
          {
            "field": "exerciseMin",
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "value": null
          },
          {
            "field": "workoutMin",
            "label": "\u8FD0\u52A8\u65F6\u957F (\u5206\u949F)",
            "value": 65.4,
            "days": 23,
            "min": 17.3,
            "max": 271.2
          }
        ],
        "trends": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
            "first": 3688.6,
            "second": 4839,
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
            "label": "\u8FD0\u52A8\u65F6\u957F (\u5206\u949F)",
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
        "reason": "\u6B65\u6570\u53E3\u5F84\u4E3A\u300C\u4EC5\u8FD0\u52A8\u8BB0\u5F55\u4E2D\u7684\u6B65\u6570\uFF08\u8BE5\u5BFC\u51FA\u6CA1\u6709\u5168\u5929\u6B65\u6570\u8868\uFF09\u300D\uFF0C\u4E0D\u7B49\u4E8E\u5168\u5929\u6D3B\u52A8\u91CF\uFF0C\u672C\u7EF4\u5EA6\u4E0D\u5224\u5B9A"
      },
      {
        "key": "hrv",
        "title": "\u5FC3\u7387\u53D8\u5F02\u6027",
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
        "title": "\u547C\u5438",
        "status": "missing",
        "rows": [
          {
            "field": "respRate",
            "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "temp",
        "title": "\u4F53\u6E29",
        "status": "ok",
        "rows": [
          {
            "field": "wristTempMin",
            "label": "\u8155\u6E29\u4E0B\u9650 (\u2103)",
            "value": 33.8,
            "days": 14,
            "min": 32.2,
            "max": 34.9
          },
          {
            "field": "wristTempMax",
            "label": "\u8155\u6E29\u4E0A\u9650 (\u2103)",
            "value": 34.3,
            "days": 14,
            "min": 32.6,
            "max": 35.2
          }
        ],
        "trends": [
          {
            "field": "wristTempMin",
            "label": "\u8155\u6E29\u4E0B\u9650 (\u2103)",
            "first": 33.6,
            "second": 34,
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
            "label": "\u8155\u6E29\u4E0A\u9650 (\u2103)",
            "first": 34,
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
        "reason": "\u4EC5\u6709\u539F\u59CB\u8155\u6E29\u533A\u95F4\uFF0C\u7F3A\u5C11\u4E2A\u4EBA\u57FA\u7EBF\uFF0C\u4E0D\u51FA\u504F\u79FB\u5224\u5B9A"
      },
      {
        "key": "stress",
        "title": "\u538B\u529B",
        "status": "ok",
        "rows": [
          {
            "field": "stressAvg",
            "label": "\u538B\u529B\u5747\u503C (\u5206)",
            "value": 37.5,
            "days": 30,
            "min": 33,
            "max": 47
          },
          {
            "field": "stressRelaxMin",
            "label": "\u653E\u677E\u65F6\u957F (\u5206\u949F)",
            "value": 34.2,
            "days": 30,
            "min": 0,
            "max": 90
          },
          {
            "field": "stressNormalMin",
            "label": "\u6B63\u5E38\u538B\u529B\u65F6\u957F (\u5206\u949F)",
            "value": 228.4,
            "days": 30,
            "min": 10,
            "max": 378
          }
        ],
        "trends": [
          {
            "field": "stressAvg",
            "label": "\u538B\u529B\u5747\u503C (\u5206)",
            "first": 37,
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
            "label": "\u653E\u677E\u65F6\u957F (\u5206\u949F)",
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
            "label": "\u6B63\u5E38\u538B\u529B\u65F6\u957F (\u5206\u949F)",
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
        "reason": "\u65E0\u901A\u7528\u53C2\u8003\u533A\u95F4\uFF0C\u53EA\u505A\u7EB5\u5411\u6BD4\u8F83"
      }
    ],
    "anomalies": [
      {
        "field": "sleepMin",
        "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
        "count": 14,
        "issue": "\u7761\u7720\u8BB0\u5F55\u4E3A\u7247\u6BB5\uFF08\u4E0D\u8DB3 2 \u5C0F\u65F6\uFF09\uFF0C\u4E0D\u8BA1\u5165\u5468\u671F\u7EDF\u8BA1",
        "firstDate": "2026-09-01",
        "lastDate": "2026-09-28",
        "valueRange": [
          15,
          36
        ]
      },
      {
        "field": "respRate",
        "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
        "count": 10,
        "issue": "\u547C\u5438\u7387\u539F\u59CB\u503C\u8FDC\u8D85\u5408\u7406\u8303\u56F4\uFF0C\u7591\u4F3C\u5355\u4F4D\u653E\u5927 10 \u500D\uFF0C\u672A\u786E\u8BA4\u524D\u4E0D\u91C7\u7528",
        "firstDate": "2026-09-01",
        "lastDate": "2026-09-28",
        "valueRange": [
          130,
          145
        ]
      },
      {
        "field": "rhr",
        "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
        "count": 6,
        "issue": "\u539F\u59CB\u503C\u4E3A 0\uFF0C\u6309\u7F3A\u5931\u5904\u7406",
        "firstDate": "2026-09-05",
        "lastDate": "2026-09-27",
        "valueRange": [
          0,
          0
        ]
      },
      {
        "field": "hrDay",
        "label": "\u65E5\u95F4\u5FC3\u7387 (bpm)",
        "count": 5,
        "issue": "\u539F\u59CB\u503C\u4E3A 0\uFF0C\u6309\u7F3A\u5931\u5904\u7406",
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
        "field": "\u7761\u7720\u65F6\u957F\u4E0E\u5206\u671F",
        "reason": "\u5168\u90E8\u7761\u7720\u8BB0\u5F55\u53EA\u6709 15\u201336 \u5206\u949F\uFF0C\u662F\u7247\u6BB5\u800C\u975E\u6574\u591C\uFF0C\u7761\u7720\u7EF4\u5EA6\u4E0D\u51FA\u7ED3\u8BBA"
      },
      {
        "field": "\u7761\u7720\u671F\u5FC3\u7387",
        "reason": "\u540C\u6837\u6765\u81EA 15\u201336 \u5206\u949F\u7247\u6BB5\uFF0C\u4E0D\u4F5C\u4E3A\u591C\u95F4\u5FC3\u7387\u4F7F\u7528"
      },
      {
        "field": "respRate",
        "reason": "\u5355\u4F4D\u53EF\u7591\uFF08130\u2013145\uFF09\uFF0C\u9700\u5411\u6570\u636E\u63D0\u4F9B\u65B9\u786E\u8BA4\u540E\u624D\u80FD\u91C7\u7528"
      },
      {
        "field": "\u7761\u7720\u547C\u5438\u7B5B\u67E5",
        "reason": "14/14 \u6761\u8BB0\u5F55 osa_level=-1 \u4E14\u65E0\u6548\u8840\u6C27\u5360\u6BD4 100%\uFF0C\u7B5B\u67E5\u7ED3\u679C\u4E0D\u53EF\u7528"
      },
      {
        "field": "\u9F3E\u58F0",
        "reason": "\u5168\u90E8\u8BB0\u5F55\u9F3E\u58F0\u6B21\u6570\u4E0E\u65F6\u957F\u4E3A 0\uFF0C\u65E0\u6CD5\u533A\u5206\u300C\u65E0\u9F3E\u58F0\u300D\u4E0E\u300C\u672A\u91C7\u96C6\u300D"
      }
    ],
    "notes": [
      "\u538B\u529B\u8868\u7684 max_hr/min_hr/average_hr \u4E09\u5217\u5B9E\u9645\u662F\u538B\u529B\u5206\u503C\uFF0C\u4E0D\u662F\u5FC3\u7387\uFF0C\u5DF2\u6309\u538B\u529B\u5206\u5904\u7406",
      "\u8155\u6E29\u53EA\u7ED9\u539F\u59CB\u533A\u95F4\uFF08\u5DF2\u7531 0.01\u2103 \u6362\u7B97\u4E3A \u2103\uFF09\uFF0C\u7F3A\u5C11\u4E2A\u4EBA\u57FA\u7EBF\uFF0C\u56E0\u6B64\u4E0D\u51FA\u300C\u8F83\u57FA\u7EBF\u504F\u79FB\u300D",
      "\u8FD0\u52A8\u8868\u5B58\u5728\u540C\u4E00\u65F6\u6BB5\u7684\u91CD\u590D\u884C\uFF08sport_mode \u4E0D\u540C\uFF09\uFF0C\u5DF2\u6309\u65E5\u671F+\u6B65\u6570+\u65F6\u957F\u53BB\u91CD",
      "\u542B 1 \u6761\u9662\u5916\u5FC3\u7535\u8BB0\u5F55\uFF1B\u6CE2\u5F62\u4E0E\u7ED3\u8BBA\u5DF2\u5728\u8131\u654F\u9636\u6BB5\u6E05\u9664\uFF0C\u62A5\u544A\u4E0D\u89E3\u8BFB\u5FC3\u7535"
    ],
    "daily": [
      {
        "date": "2026-09-01",
        "rhr": 52,
        "hrAvg": 74,
        "steps": 3031,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 94,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-02",
        "rhr": 54,
        "hrAvg": 76,
        "steps": 3561,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-03",
        "rhr": 55,
        "hrAvg": 71,
        "steps": 1651,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-04",
        "rhr": 52,
        "hrAvg": 64,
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
        "hrAvg": 70,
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
        "hrAvg": 96,
        "steps": 6937,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-07",
        "rhr": 51,
        "hrAvg": 69,
        "steps": 1877,
        "sleepMin": null,
        "spo2Avg": 94,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-08",
        "rhr": 53,
        "hrAvg": 79,
        "steps": 3061,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 92,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-09",
        "rhr": 53,
        "hrAvg": 74,
        "steps": 2262,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-10",
        "rhr": 53,
        "hrAvg": 74,
        "steps": 2888,
        "sleepMin": null,
        "spo2Avg": 94,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-11",
        "rhr": 53,
        "hrAvg": 76,
        "steps": 4084,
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
        "hrAvg": 68,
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
        "hrAvg": 112,
        "steps": 9630,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-14",
        "rhr": 52,
        "hrAvg": 69,
        "steps": 1593,
        "sleepMin": null,
        "spo2Avg": 98,
        "spo2Min": 96,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-15",
        "rhr": 54,
        "hrAvg": 76,
        "steps": 1729,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-16",
        "rhr": 57,
        "hrAvg": 76,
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
        "rhr": 56,
        "hrAvg": 67,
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
        "rhr": 52,
        "hrAvg": 75,
        "steps": 3114,
        "sleepMin": null,
        "spo2Avg": 99,
        "spo2Min": 99,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-19",
        "rhr": 60,
        "hrAvg": 89,
        "steps": 8505,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-20",
        "rhr": 51,
        "hrAvg": 72,
        "steps": 1533,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 95,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-21",
        "rhr": 55,
        "hrAvg": 71,
        "steps": null,
        "sleepMin": null,
        "spo2Avg": 97,
        "spo2Min": 97,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-22",
        "rhr": 53,
        "hrAvg": 68,
        "steps": 2922,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 94,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-23",
        "rhr": 53,
        "hrAvg": 80,
        "steps": 10154,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-24",
        "rhr": 56,
        "hrAvg": 92,
        "steps": 7155,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-25",
        "rhr": 57,
        "hrAvg": 86,
        "steps": 5502,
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
        "hrAvg": 114,
        "steps": 12048,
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
        "hrAvg": 94,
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
        "rhr": 50,
        "hrAvg": 72,
        "steps": 2657,
        "sleepMin": null,
        "spo2Avg": 94,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-29",
        "rhr": 55,
        "hrAvg": 74,
        "steps": 2749,
        "sleepMin": null,
        "spo2Avg": null,
        "spo2Min": null,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2026-09-30",
        "rhr": 50,
        "hrAvg": 70,
        "steps": null,
        "sleepMin": null,
        "spo2Avg": 97,
        "spo2Min": 97,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      }
    ],
    "copy": {
      "headline": "\u672C\u5468\u671F\u53EF\u5224\u5B9A\u7EF4\u5EA6\u6709\u9650\uFF1A\u9759\u606F\u5FC3\u7387\u5747\u503C 53.6 bpm \u4F4E\u4E8E\u5E38\u89C1\u533A\u95F4\uFF08\u63D0\u793A\uFF09\uFF1B\u7761\u7720\u3001\u547C\u5438\u4E0E\u6D3B\u52A8\u91CF\u56E0\u6570\u636E\u53E3\u5F84\u4E0D\u8DB3\u4E0D\u4F5C\u5224\u5B9A\u3002",
      "summary": [
        "\u9759\u606F\u5FC3\u7387\uFF1A24 \u5929\u6709\u6548\uFF0C\u5747\u503C 53.6 bpm\uFF0C\u4F4E\u4E8E 60\u2013100 bpm \u5E38\u89C1\u533A\u95F4\uFF1B\u89C4\u5F8B\u8FD0\u52A8\u4EBA\u7FA4\u5E38\u89C1\uFF0C\u82E5\u65E0\u4E0D\u9002\u901A\u5E38\u4E0D\u4EE3\u8868\u5F02\u5E38\u3002",
        "\u7761\u7720\uFF1A14 \u6761\u8BB0\u5F55\u5747\u4E3A 15\u201336 \u5206\u949F\u7247\u6BB5\uFF0C\u4E0D\u662F\u6574\u591C\u7761\u7720\uFF0C\u672C\u7EF4\u5EA6\u4E0D\u51FA\u7ED3\u8BBA\u3002",
        "\u547C\u5438\u7387\uFF1A\u539F\u59CB\u503C 130\u2013145\uFF0C\u7591\u4F3C\u5355\u4F4D\u653E\u5927 10 \u500D\uFF0C\u786E\u8BA4\u524D\u4E0D\u91C7\u7528\u3002",
        "\u7761\u7720\u547C\u5438\u7B5B\u67E5\uFF1A14 \u6761\u8BB0\u5F55\u5168\u90E8\u65E0\u6548\u8840\u6C27\u5360\u6BD4 100%\uFF0C\u7B5B\u67E5\u7ED3\u679C\u4E0D\u53EF\u7528\u3002",
        "\u6D3B\u52A8\u91CF\uFF1A\u53EA\u6709\u8FD0\u52A8\u8BB0\u5F55\u4E2D\u7684\u6B65\u6570\uFF0823 \u5929\uFF0C\u5747\u503C 4288.8 \u6B65\uFF09\uFF0C\u4E0D\u7B49\u4E8E\u5168\u5929\u6B65\u6570\uFF0C\u672C\u7EF4\u5EA6\u4E0D\u5224\u5B9A\u3002"
      ],
      "advice": [
        {
          "title": "\u786E\u8BA4\u547C\u5438\u7387\u5B57\u6BB5\u5355\u4F4D",
          "text": "\u5411\u6570\u636E\u63D0\u4F9B\u65B9\u786E\u8BA4\u547C\u5438\u7387\u5355\u4F4D\uFF1B\u786E\u8BA4\u540E\u672C\u62A5\u544A\u53EF\u8865\u51FA\u547C\u5438\u7EF4\u5EA6\u7ED3\u8BBA\u3002",
          "basis": "\u547C\u5438\u7387\u539F\u59CB\u503C 130\u2013145\uFF0C\u8FDC\u8D85 12\u201320 \u6B21/\u5206\u7684\u5E38\u89C1\u533A\u95F4",
          "actionLabel": "\u67E5\u770B\u5F85\u786E\u8BA4\u9879"
        },
        {
          "title": "\u8865\u5145\u6574\u591C\u7761\u7720\u4E0E\u5168\u5929\u6B65\u6570",
          "text": "\u672C\u5468\u671F\u7761\u7720\u53EA\u6709 15\u201336 \u5206\u949F\u7247\u6BB5\u3001\u6B65\u6570\u53EA\u6709\u8FD0\u52A8\u8BB0\u5F55\uFF0C\u8865\u5145\u540E\u53EF\u91CD\u51FA\u7761\u7720\u4E0E\u6D3B\u52A8\u91CF\u7ED3\u8BBA\u3002",
          "basis": "14 \u6761\u7761\u7720\u8BB0\u5F55\u5747\u4E3A\u7247\u6BB5\uFF1B\u6B65\u6570\u53E3\u5F84\u4E3A\u300C\u4EC5\u8FD0\u52A8\u8BB0\u5F55\u4E2D\u7684\u6B65\u6570\u300D",
          "actionLabel": "\u67E5\u770B\u6570\u636E\u7F3A\u53E3"
        },
        {
          "title": "\u4FDD\u6301\u73B0\u6709\u8FD0\u52A8\u4E60\u60EF",
          "text": "\u9759\u606F\u5FC3\u7387\u504F\u6162\u5728\u89C4\u5F8B\u8FD0\u52A8\u4EBA\u7FA4\u5E38\u89C1\uFF0C\u82E5\u65E0\u5934\u6655\u4E4F\u529B\u7B49\u4E0D\u9002\uFF0C\u7EE7\u7EED\u4FDD\u6301\u5F53\u524D\u8FD0\u52A8\u91CF\u5373\u53EF\u3002",
          "basis": "\u9759\u606F\u5FC3\u7387\u5747\u503C 53.6 bpm\uFF0C\u4F4E\u4E8E 60\u2013100 bpm \u5E38\u89C1\u533A\u95F4\uFF0824 \u5929\u6709\u6548\uFF09",
          "actionLabel": "\u67E5\u770B\u5FC3\u7387\u8D8B\u52BF"
        }
      ],
      "boundary": [
        "\u672C\u62A5\u544A\u7531\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\u7684\u5468\u671F\u6570\u636E\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u3002",
        "\u672C\u5468\u671F\u542B 1 \u6761\u9662\u5916\u5FC3\u7535\u8BB0\u5F55\uFF0C\u62A5\u544A\u4E0D\u89E3\u8BFB\u5FC3\u7535\uFF0C\u4E5F\u4E0D\u5F15\u7528\u5176\u7ED3\u8BBA\u3002",
        "\u7761\u7720\u547C\u5438\u7B5B\u67E5\u4E0E\u9F3E\u58F0\u6570\u636E\u5168\u90E8\u4E3A\u65E0\u6548\u6216\u96F6\u503C\uFF0C\u65E0\u6CD5\u533A\u5206\u300C\u65E0\u5F02\u5E38\u300D\u4E0E\u300C\u672A\u91C7\u96C6\u300D\u3002",
        "\u5404\u53D7\u8BD5\u8005\u6570\u636E\u5468\u671F\u4E0D\u540C\uFF0C\u4E0D\u53EF\u6A2A\u5411\u6BD4\u8F83\u3002"
      ],
      "sourceNote": "\u6570\u636E\u6765\u6E90\uFF1A\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\uFF08\u6570\u636E\u5E93\u8868\u578B\uFF09\uFF0C\u5468\u671F 2026-09-01 \u81F3 2026-09-30\uFF0C\u5171 30 \u5929\u3002"
    }
  },
  {
    "code": "D",
    "label": "\u53D7\u8BD5\u8005 D",
    "formatLabel": "Key-Value \u578B\u5BFC\u51FA",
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
        "title": "\u5FC3\u8840\u7BA1\u4E0E\u5FC3\u7387",
        "status": "ok",
        "rows": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
            "value": 64.5,
            "days": 30,
            "min": 55,
            "max": 84,
            "note": "\u5728\u6210\u4EBA\u9759\u606F\u5FC3\u7387\u5E38\u89C1\u533A\u95F4\u5185\uFF0860\u2013100 bpm\uFF09"
          },
          {
            "field": "hrAvg",
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "value": 77.6,
            "days": 30,
            "min": 65,
            "max": 116
          },
          {
            "field": "hrMin",
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "value": 55,
            "days": 30,
            "min": 46,
            "max": 72
          },
          {
            "field": "hrMax",
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
            "value": 135.1,
            "days": 30,
            "min": 93,
            "max": 184
          }
        ],
        "trends": [
          {
            "field": "rhr",
            "label": "\u9759\u606F\u5FC3\u7387 (bpm)",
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
            "label": "\u65E5\u5747\u5FC3\u7387 (bpm)",
            "first": 75,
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
            "label": "\u65E5\u6700\u4F4E\u5FC3\u7387 (bpm)",
            "first": 55.9,
            "second": 54,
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
            "label": "\u65E5\u6700\u9AD8\u5FC3\u7387 (bpm)",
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
        "title": "\u7761\u7720",
        "status": "attention",
        "rows": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
            "value": 370.1,
            "days": 27,
            "min": 211,
            "max": 545,
            "note": "\u4F4E\u4E8E\u6210\u4EBA\u6BCF\u665A\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4 7\u20139 \u5C0F\u65F6\uFF08420\u2013540 \u5206\u949F\uFF09"
          },
          {
            "field": "deepMin",
            "label": "\u6DF1\u7761 (\u5206\u949F)",
            "value": 111.9,
            "days": 27,
            "min": 59,
            "max": 160
          },
          {
            "field": "remMin",
            "label": "REM \u7761\u7720 (\u5206\u949F)",
            "value": 85.9,
            "days": 27,
            "min": 45,
            "max": 148
          },
          {
            "field": "awakeMin",
            "label": "\u7761\u7720\u4E2D\u6E05\u9192 (\u5206\u949F)",
            "value": 2.6,
            "days": 27,
            "min": 0,
            "max": 20
          }
        ],
        "trends": [
          {
            "field": "sleepMin",
            "label": "\u7761\u7720\u65F6\u957F (\u5206\u949F)",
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
            "label": "\u6DF1\u7761 (\u5206\u949F)",
            "first": 111,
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
            "label": "REM \u7761\u7720 (\u5206\u949F)",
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
            "label": "\u7761\u7720\u4E2D\u6E05\u9192 (\u5206\u949F)",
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
        "title": "\u8840\u6C27",
        "status": "ok",
        "rows": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
            "value": 95.9,
            "days": 30,
            "min": 95,
            "max": 96,
            "note": "\u5728\u591C\u95F4\u5E73\u5747\u8840\u6C27\u5E38\u89C1\u533A\u95F4\u5185\uFF0895\u2013100 %\uFF09"
          },
          {
            "field": "spo2Min",
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
            "value": 92.5,
            "days": 30,
            "min": 90,
            "max": 95,
            "note": "\u5728\u591C\u95F4\u6700\u4F4E\u8840\u6C27\u5173\u6CE8\u7EBF\u5185\uFF0890\u2013100 %\uFF09"
          }
        ],
        "trends": [
          {
            "field": "spo2Avg",
            "label": "\u5E73\u5747\u8840\u6C27 (%)",
            "first": 95.9,
            "second": 95.9,
            "diffPct": 0,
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
            "label": "\u6700\u4F4E\u8840\u6C27 (%)",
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
        "title": "\u6D3B\u52A8\u4E0E\u8FD0\u52A8",
        "status": "attention",
        "rows": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
            "value": 4727.2,
            "days": 30,
            "min": 317,
            "max": 17292,
            "note": "\u4F4E\u4E8E\u5E38\u89C1\u65E5\u6D3B\u52A8\u91CF\u53C2\u8003\uFF086000\u2013100000 \u6B65\uFF09"
          },
          {
            "field": "exerciseMin",
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
            "value": 37.9,
            "days": 29,
            "min": 3,
            "max": 306
          },
          {
            "field": "workoutMin",
            "label": "\u8FD0\u52A8\u65F6\u957F (\u5206\u949F)",
            "value": 32.6,
            "days": 2,
            "min": 30.3,
            "max": 35
          }
        ],
        "trends": [
          {
            "field": "steps",
            "label": "\u65E5\u6B65\u6570 (\u6B65)",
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
            "label": "\u953B\u70BC\u65F6\u957F (\u5206\u949F)",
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
        "title": "\u5FC3\u7387\u53D8\u5F02\u6027",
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
        "title": "\u547C\u5438",
        "status": "ok",
        "rows": [
          {
            "field": "respRate",
            "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
            "value": 14.2,
            "days": 27,
            "min": 13,
            "max": 15,
            "note": "\u5728\u6210\u4EBA\u9759\u606F\u547C\u5438\u7387\u5E38\u89C1\u533A\u95F4\u5185\uFF0812\u201320 \u6B21/\u5206\uFF09"
          }
        ],
        "trends": [
          {
            "field": "respRate",
            "label": "\u547C\u5438\u7387 (\u6B21/\u5206)",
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
        "title": "\u4F53\u6E29",
        "status": "missing",
        "rows": [
          {
            "field": "wristTempMin",
            "label": "\u8155\u6E29\u4E0B\u9650 (\u2103)",
            "value": null
          },
          {
            "field": "wristTempMax",
            "label": "\u8155\u6E29\u4E0A\u9650 (\u2103)",
            "value": null
          }
        ],
        "trends": []
      },
      {
        "key": "stress",
        "title": "\u538B\u529B",
        "status": "missing",
        "rows": [
          {
            "field": "stressAvg",
            "label": "\u538B\u529B\u5747\u503C (\u5206)",
            "value": null
          },
          {
            "field": "stressRelaxMin",
            "label": "\u653E\u677E\u65F6\u957F (\u5206\u949F)",
            "value": null
          },
          {
            "field": "stressNormalMin",
            "label": "\u6B63\u5E38\u538B\u529B\u65F6\u957F (\u5206\u949F)",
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
        "reason": "\u8BE5\u5BFC\u51FA\u4E0D\u542B\u5FC3\u7387\u53D8\u5F02\u6027\u6570\u636E"
      }
    ],
    "notes": [
      "\u547C\u5438\u7387\u53D6\u81EA\u7761\u7720\u6BB5\u7684\u5E73\u5747\u547C\u5438\u7387\uFF0C\u975E\u5168\u5929",
      "\u7761\u7720\u65F6\u957F\u4E0E\u5206\u671F\u4EE5\u5E73\u53F0\u65E5\u805A\u5408\u4E3A\u51C6\uFF0C\u660E\u7EC6\u8868\u53EA\u7528\u4E8E\u8865\u547C\u5438\u7387\u4E0E\u9759\u606F\u5FC3\u7387"
    ],
    "daily": [
      {
        "date": "2025-09-01",
        "rhr": 62,
        "hrAvg": 71,
        "steps": 3469,
        "sleepMin": 291,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 16
      },
      {
        "date": "2025-09-02",
        "rhr": 74,
        "hrAvg": 70,
        "steps": 6667,
        "sleepMin": 382,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 35
      },
      {
        "date": "2025-09-03",
        "rhr": 70,
        "hrAvg": 70,
        "steps": 2728,
        "sleepMin": 484,
        "spo2Avg": 96,
        "spo2Min": 91,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 16
      },
      {
        "date": "2025-09-04",
        "rhr": 72,
        "hrAvg": 116,
        "steps": 6104,
        "sleepMin": 211,
        "spo2Avg": 96,
        "spo2Min": 95,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 49
      },
      {
        "date": "2025-09-05",
        "rhr": 73,
        "hrAvg": 69,
        "steps": 4356,
        "sleepMin": 471,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 18
      },
      {
        "date": "2025-09-06",
        "rhr": 68,
        "hrAvg": 67,
        "steps": 7394,
        "sleepMin": 474,
        "spo2Avg": 96,
        "spo2Min": 91,
        "respRate": 13,
        "sdnn": null,
        "exerciseMin": 41
      },
      {
        "date": "2025-09-07",
        "rhr": 62,
        "hrAvg": 66,
        "steps": 3116,
        "sleepMin": 405,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 13
      },
      {
        "date": "2025-09-08",
        "rhr": 63,
        "hrAvg": 66,
        "steps": 5392,
        "sleepMin": 436,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 34
      },
      {
        "date": "2025-09-09",
        "rhr": 68,
        "hrAvg": 70,
        "steps": 3741,
        "sleepMin": 340,
        "spo2Avg": 96,
        "spo2Min": 93,
        "respRate": 13,
        "sdnn": null,
        "exerciseMin": 17
      },
      {
        "date": "2025-09-10",
        "rhr": 67,
        "hrAvg": 76,
        "steps": 4269,
        "sleepMin": 255,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 49
      },
      {
        "date": "2025-09-11",
        "rhr": 67,
        "hrAvg": 73,
        "steps": 5739,
        "sleepMin": 237,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 34
      },
      {
        "date": "2025-09-12",
        "rhr": 67,
        "hrAvg": 68,
        "steps": 4115,
        "sleepMin": 449,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 19
      },
      {
        "date": "2025-09-13",
        "rhr": 84,
        "hrAvg": 105,
        "steps": 1758,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 95,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 34
      },
      {
        "date": "2025-09-14",
        "rhr": 66,
        "hrAvg": 71,
        "steps": 11331,
        "sleepMin": 390,
        "spo2Avg": 96,
        "spo2Min": 93,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 67
      },
      {
        "date": "2025-09-15",
        "rhr": 60,
        "hrAvg": 67,
        "steps": 5760,
        "sleepMin": 243,
        "spo2Avg": 95,
        "spo2Min": 92,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 31
      },
      {
        "date": "2025-09-16",
        "rhr": 66,
        "hrAvg": 65,
        "steps": 3739,
        "sleepMin": 359,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 16
      },
      {
        "date": "2025-09-17",
        "rhr": 64,
        "hrAvg": 77,
        "steps": 6106,
        "sleepMin": 364,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 19
      },
      {
        "date": "2025-09-18",
        "rhr": 61,
        "hrAvg": 80,
        "steps": 2247,
        "sleepMin": 338,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 12
      },
      {
        "date": "2025-09-19",
        "rhr": 60,
        "hrAvg": 78,
        "steps": 5380,
        "sleepMin": 397,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 25
      },
      {
        "date": "2025-09-20",
        "rhr": 62,
        "hrAvg": 74,
        "steps": 1180,
        "sleepMin": 545,
        "spo2Avg": 95,
        "spo2Min": 90,
        "respRate": 15,
        "sdnn": null,
        "exerciseMin": 3
      },
      {
        "date": "2025-09-21",
        "rhr": 65,
        "hrAvg": 72,
        "steps": 317,
        "sleepMin": null,
        "spo2Avg": 96,
        "spo2Min": 93,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": null
      },
      {
        "date": "2025-09-22",
        "rhr": 56,
        "hrAvg": 75,
        "steps": 4114,
        "sleepMin": 370,
        "spo2Avg": 96,
        "spo2Min": 90,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 33
      },
      {
        "date": "2025-09-23",
        "rhr": 62,
        "hrAvg": 84,
        "steps": 3295,
        "sleepMin": 276,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 20
      },
      {
        "date": "2025-09-24",
        "rhr": 55,
        "hrAvg": 78,
        "steps": 3411,
        "sleepMin": 496,
        "spo2Avg": 96,
        "spo2Min": 92,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 20
      },
      {
        "date": "2025-09-25",
        "rhr": 61,
        "hrAvg": 108,
        "steps": 17292,
        "sleepMin": 298,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 306
      },
      {
        "date": "2025-09-26",
        "rhr": 59,
        "hrAvg": 78,
        "steps": 3267,
        "sleepMin": 453,
        "spo2Avg": 96,
        "spo2Min": 91,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 19
      },
      {
        "date": "2025-09-27",
        "rhr": 62,
        "hrAvg": 98,
        "steps": 2493,
        "sleepMin": null,
        "spo2Avg": 95,
        "spo2Min": 92,
        "respRate": null,
        "sdnn": null,
        "exerciseMin": 69
      },
      {
        "date": "2025-09-28",
        "rhr": 57,
        "hrAvg": 80,
        "steps": 3175,
        "sleepMin": 417,
        "spo2Avg": 96,
        "spo2Min": 90,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 24
      },
      {
        "date": "2025-09-29",
        "rhr": 60,
        "hrAvg": 81,
        "steps": 4009,
        "sleepMin": 340,
        "spo2Avg": 96,
        "spo2Min": 94,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 27
      },
      {
        "date": "2025-09-30",
        "rhr": 63,
        "hrAvg": 74,
        "steps": 5853,
        "sleepMin": 271,
        "spo2Avg": 96,
        "spo2Min": 93,
        "respRate": 14,
        "sdnn": null,
        "exerciseMin": 34
      }
    ],
    "copy": {
      "headline": "\u7761\u7720\u65F6\u957F\u5747\u503C 370.1 \u5206\u949F\uFF086.2 \u5C0F\u65F6\uFF09\u3001\u65E5\u5747 4727.2 \u6B65\uFF0C\u5747\u4F4E\u4E8E\u5E38\u89C1\u53C2\u8003\uFF1B\u9759\u606F\u5FC3\u7387\u540E\u534A\u6BB5\u4E0B\u964D 10.8%\u3002",
      "summary": [
        "\u7761\u7720\uFF1A27 \u591C\u6709\u6548\uFF0C\u5747\u503C 370.1 \u5206\u949F\uFF0C\u4F4E\u4E8E 7\u20139 \u5C0F\u65F6\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4\uFF1B\u6DF1\u7761 111.9 \u5206\u949F\uFF0CREM 85.9 \u5206\u949F\u3002",
        "\u6D3B\u52A8\u91CF\uFF1A\u65E5\u5747 4727.2 \u6B65\uFF0C\u4F4E\u4E8E\u5E38\u89C1\u53C2\u8003\uFF1B\u540E\u534A\u6BB5 4391.9 \u6B65\uFF0C\u8F83\u524D\u534A\u6BB5\u4E0B\u964D 13.2%\u3002",
        "\u9759\u606F\u5FC3\u7387\uFF1A\u524D\u534A\u6BB5 68.2 bpm\uFF0C\u540E\u534A\u6BB5 60.9 bpm\uFF08\u221210.8%\uFF09\uFF0C30 \u5929\u6709\u6548\u3002",
        "\u591C\u95F4\u6700\u4F4E\u8840\u6C27\uFF1A\u5747\u503C 92.5%\uFF0C\u5355\u65E5\u6700\u4F4E 90.0%\u3002"
      ],
      "advice": [
        {
          "title": "\u628A\u7761\u7720\u65F6\u957F\u8865\u5230 7 \u5C0F\u65F6\u4EE5\u4E0A",
          "text": "\u5148\u8FDE\u7EED 7 \u5929\u56FA\u5B9A\u5165\u7761\u4E0E\u8D77\u5E8A\u65F6\u95F4\uFF0C\u518D\u770B\u7761\u7720\u65F6\u957F\u662F\u5426\u7A33\u5B9A\u56DE\u5230 420 \u5206\u949F\u4EE5\u4E0A\u3002",
          "basis": "\u7761\u7720\u65F6\u957F\u5747\u503C 370.1 \u5206\u949F\uFF0C\u4F4E\u4E8E 420\u2013540 \u5206\u949F\u7684\u5E38\u89C1\u5EFA\u8BAE\u533A\u95F4\uFF0827 \u591C\u6709\u6548\uFF09",
          "actionLabel": "\u8BBE\u5B9A\u4F5C\u606F\u63D0\u9192"
        },
        {
          "title": "\u628A\u65E5\u5747\u6B65\u6570\u63D0\u5230\u5E38\u89C1\u53C2\u8003\u4EE5\u4E0A",
          "text": "\u540E\u534A\u6BB5\u65E5\u5747 4391.9 \u6B65\uFF0C\u5EFA\u8BAE\u5148\u7A33\u5B9A\u5230\u6BCF\u65E5 6000 \u6B65\u4EE5\u4E0A\u3002",
          "basis": "\u65E5\u5747 4727.2 \u6B65\uFF0C\u4F4E\u4E8E 6000 \u6B65\u7684\u5E38\u89C1\u65E5\u6D3B\u52A8\u91CF\u53C2\u8003",
          "actionLabel": "\u8BBE\u5B9A\u6BCF\u65E5\u6B65\u6570\u76EE\u6807"
        },
        {
          "title": "\u89C2\u5BDF\u9759\u606F\u5FC3\u7387\u4E0B\u964D",
          "text": "\u9759\u606F\u5FC3\u7387\u540E\u534A\u6BB5\u4E0B\u964D 10.8%\uFF0C\u82E5\u540C\u65F6\u51FA\u73B0\u4E4F\u529B\u6216\u5934\u6655\uFF0C\u5EFA\u8BAE\u8BB0\u5F55\u5E76\u54A8\u8BE2\u533B\u751F\u3002",
          "basis": "\u9759\u606F\u5FC3\u7387\u540E\u534A\u6BB5\u5747\u503C 60.9 bpm\uFF0C\u8F83\u524D\u534A\u6BB5 68.2 bpm \u4E0B\u964D 10.8%",
          "actionLabel": "\u67E5\u770B\u5FC3\u7387\u8D8B\u52BF"
        }
      ],
      "boundary": [
        "\u672C\u62A5\u544A\u7531\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\u7684\u5468\u671F\u6570\u636E\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u3002",
        "\u8BE5\u5BFC\u51FA\u4E0D\u542B\u5FC3\u7387\u53D8\u5F02\u6027\u6570\u636E\uFF0C\u672C\u6B21\u672A\u63A5\u5165\u81EA\u4E3B\u795E\u7ECF\u7EF4\u5EA6\u3002",
        "\u547C\u5438\u7387\u53D6\u81EA\u7761\u7720\u6BB5\u7684\u5E73\u5747\u547C\u5438\u7387\uFF0C\u4E0D\u662F\u5168\u5929\u547C\u5438\u7387\u3002",
        "\u5404\u53D7\u8BD5\u8005\u6570\u636E\u5468\u671F\u4E0D\u540C\uFF0C\u4E0D\u53EF\u6A2A\u5411\u6BD4\u8F83\u3002"
      ],
      "sourceNote": "\u6570\u636E\u6765\u6E90\uFF1A\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\uFF08Key-Value \u578B\uFF09\uFF0C\u5468\u671F 2025-09-01 \u81F3 2025-09-30\uFF0C\u5171 30 \u5929\u3002"
    }
  }
];

// xpeng-health-demo/src/engine/watchScore.ts
var DIM_WEIGHTS = {
  cardio: 0.24,
  sleep: 0.2,
  activity: 0.16,
  hrv: 0.14,
  spo2: 0.1,
  respiration: 0.08,
  stress: 0.05,
  temp: 0.03
};
var STATUS_PENALTY = {
  ok: 0,
  notice: 10,
  attention: 22
};
var TREND_THRESHOLD_PCT = 10;
var TREND_PENALTY = 8;
var TREND_PENALTY_CAP = 24;
var MIN_WEIGHT_FOR_TOTAL = 0.4;
var FIELD_POLARITY = {
  rhr: "none",
  hrAvg: "none",
  hrMin: "none",
  hrMax: "none",
  sleepMin: "down",
  deepMin: "down",
  remMin: "down",
  awakeMin: "up",
  steps: "down",
  exerciseMin: "down",
  workoutMin: "down",
  sdnn: "down",
  spo2Avg: "down",
  spo2Min: "down",
  respRate: "none",
  wristTempMin: "none",
  wristTempMax: "none",
  stressAvg: "up",
  stressRelaxMin: "down",
  stressNormalMin: "down"
};
var isCounted = (status) => status === "ok" || status === "notice" || status === "attention";
var skipReasonOf = (status) => {
  if (status === "not_judged") return "\u672C\u7EF4\u5EA6\u4E0D\u5224\u5B9A\uFF0C\u4E0D\u53C2\u4E0E\u8BA1\u7B97";
  if (status === "insufficient") return "\u6709\u6548\u5929\u6570\u4E0D\u8DB3\uFF0C\u4E0D\u53C2\u4E0E\u8BA1\u7B97";
  if (status === "missing") return "\u672C\u6B21\u672A\u63A5\u5165\u8BE5\u7EF4\u5EA6\u6570\u636E";
  return "";
};
function buildPersonScore(person) {
  const dims = [];
  const factors = [];
  const quality = [];
  for (const dim of person.dims) {
    const weight = DIM_WEIGHTS[dim.key] ?? 0;
    const counted = isCounted(dim.status);
    if (!counted) {
      dims.push({
        key: dim.key,
        title: dim.title,
        status: dim.status,
        score: null,
        weight,
        counted: false,
        factors: [],
        skipReason: dim.reason ?? skipReasonOf(dim.status)
      });
      quality.push({
        key: `gap-${dim.key}`,
        label: `${dim.title}\u672A\u53C2\u4E0E\u8BA1\u7B97`,
        kind: "gap",
        detail: dim.reason ?? skipReasonOf(dim.status)
      });
      continue;
    }
    const dimFactors = [];
    const statusPenalty = STATUS_PENALTY[dim.status] ?? 0;
    if (statusPenalty > 0) {
      const noted = dim.rows.find(
        (r) => r.note && (r.note.includes("\u4F4E\u4E8E") || r.note.includes("\u9AD8\u4E8E"))
      );
      const basis = noted?.note ? `${noted.label}\uFF1A${noted.note}` : dim.status === "attention" ? "\u8BE5\u7EF4\u5EA6\u6709\u6307\u6807\u4F4E\u4E8E\u5E38\u89C1\u53C2\u8003\u533A\u95F4" : "\u8BE5\u7EF4\u5EA6\u6709\u6307\u6807\u504F\u79BB\u5E38\u89C1\u53C2\u8003\u6216\u51FA\u73B0\u8D8B\u52BF\u53D8\u5316";
      dimFactors.push({
        key: `status-${dim.key}`,
        dimKey: dim.key,
        dimTitle: dim.title,
        label: `${dim.title}\u6574\u4F53\u504F\u79BB\u5E38\u89C1\u53C2\u8003`,
        kind: "status",
        impact: statusPenalty,
        basis
      });
    }
    let trendPenalty = 0;
    for (const t of dim.trends) {
      if (Math.abs(t.diffPct) < TREND_THRESHOLD_PCT) continue;
      const polarity = FIELD_POLARITY[t.field] ?? "none";
      const direction = t.diffPct > 0 ? "up" : "down";
      const basis = `\u524D\u534A\u6BB5 ${t.first.toFixed(1)}\uFF08${t.firstRange[0]} ~ ${t.firstRange[1]}\uFF09\u2192 \u540E\u534A\u6BB5 ${t.second.toFixed(1)}\uFF08${t.secondRange[0]} ~ ${t.secondRange[1]}\uFF09`;
      const label = `${t.label}\u540E\u534A\u6BB5\u8F83\u524D\u534A\u6BB5${direction === "up" ? "\u4E0A\u5347" : "\u4E0B\u964D"} ${Math.abs(t.diffPct).toFixed(1)}%`;
      const unfavorable = polarity === "up" ? direction === "up" : polarity === "down" ? direction === "down" : false;
      if (polarity !== "none" && !unfavorable) continue;
      if (!unfavorable) {
        dimFactors.push({
          key: `watch-${dim.key}-${t.field}`,
          dimKey: dim.key,
          dimTitle: dim.title,
          label,
          kind: "watch",
          impact: 0,
          basis: `${basis}\uFF1B\u8BE5\u6307\u6807\u7684\u65B9\u5411\u542B\u4E49\u9700\u7ED3\u5408\u573A\u666F\u5224\u65AD\uFF0C\u672C\u62A5\u544A\u53EA\u4F5C\u89C2\u5BDF\uFF0C\u4E0D\u6263\u5206`
        });
        continue;
      }
      if (trendPenalty + TREND_PENALTY > TREND_PENALTY_CAP) continue;
      trendPenalty += TREND_PENALTY;
      dimFactors.push({
        key: `trend-${dim.key}-${t.field}`,
        dimKey: dim.key,
        dimTitle: dim.title,
        label,
        kind: "trend",
        impact: TREND_PENALTY,
        basis
      });
    }
    const raw = 100 - statusPenalty - trendPenalty;
    const score = Math.max(0, Math.min(100, Math.round(raw)));
    dims.push({
      key: dim.key,
      title: dim.title,
      status: dim.status,
      score,
      weight,
      counted: true,
      factors: dimFactors
    });
    factors.push(...dimFactors);
  }
  factors.sort((a, b) => b.impact - a.impact);
  for (const a of person.anomalies) {
    quality.push({
      key: `anom-${a.field}`,
      label: `${a.label} \xB7 ${a.count} \u6B21`,
      kind: "anomaly",
      detail: `${a.issue}\uFF08${a.firstDate} ~ ${a.lastDate}\uFF09`
    });
  }
  for (const e of person.excluded) {
    quality.push({
      key: `excl-${e.field}`,
      label: `\u672A\u91C7\u7528 \xB7 ${e.field}`,
      kind: "excluded",
      detail: e.reason
    });
  }
  for (const n of person.notes) {
    quality.push({ key: `note-${n}`, label: "\u53E3\u5F84\u8BF4\u660E", kind: "note", detail: n });
  }
  const countedWeight = dims.filter((d) => d.counted).reduce((s, d) => s + d.weight, 0);
  const coveragePct = Math.round(countedWeight * 100);
  const countedDims = dims.filter((d) => d.counted).length;
  let total = null;
  let totalReason = "";
  if (person.grade === "insufficient") {
    totalReason = "\u672C\u5468\u671F\u53EF\u5224\u5B9A\u7EF4\u5EA6\u6709\u9650\uFF0C\u4E0D\u7ED9\u603B\u5206\uFF0C\u53EA\u7ED9\u7EF4\u5EA6\u8986\u76D6\u5EA6";
  } else if (countedWeight < MIN_WEIGHT_FOR_TOTAL) {
    totalReason = `\u53EF\u5224\u5B9A\u7EF4\u5EA6\u6743\u91CD\u4EC5 ${coveragePct}%\uFF0C\u4E0D\u8DB3 ${Math.round(MIN_WEIGHT_FOR_TOTAL * 100)}%\uFF0C\u4E0D\u7ED9\u603B\u5206`;
  } else {
    const weighted = dims.filter((d) => d.counted && d.score != null).reduce((s, d) => s + d.score * d.weight, 0);
    total = Math.round(weighted / countedWeight);
    totalReason = `\u7531 ${countedDims} \u4E2A\u53EF\u5224\u5B9A\u7EF4\u5EA6\u6309\u6743\u91CD\u52A0\u6743\u5F97\u5230\uFF0C\u8986\u76D6 ${coveragePct}%`;
  }
  return {
    total,
    totalReason,
    coveragePct,
    countedDims,
    dimCount: dims.length,
    dims,
    factors,
    quality
  };
}
function personalBand(values) {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (v.length < 5) return null;
  const q = (p) => {
    const pos = (v.length - 1) * p;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    if (lo === hi) return v[lo];
    return v[lo] + (v[hi] - v[lo]) * (pos - lo);
  };
  return { median: q(0.5), p25: q(0.25), p75: q(0.75), n: v.length };
}

// xpeng-health-demo/src/data/watchSources.ts
var RECORD_TYPE = {
  rhr: { label: "\u9759\u606F\u5FC3\u7387\u8868", file: "resting_heart_rate.csv" },
  hrAvg: { label: "\u9010\u6761\u5FC3\u7387\u5E8F\u5217\uFF08\u6309\u65E5\u805A\u5408\uFF09", file: "heart_rate.csv" },
  hrMin: { label: "\u9010\u6761\u5FC3\u7387\u5E8F\u5217\uFF08\u6309\u65E5\u805A\u5408\uFF09", file: "heart_rate.csv" },
  hrMax: { label: "\u9010\u6761\u5FC3\u7387\u5E8F\u5217\uFF08\u6309\u65E5\u805A\u5408\uFF09", file: "heart_rate.csv" },
  sdnn: { label: "SDNN \u65E5\u503C\u8868", file: "hrv_sdnn.csv", note: "\u8BE5\u5BFC\u51FA\u53EA\u6709 SDNN\uFF0C\u6CA1\u6709 RMSSD" },
  respRate: { label: "\u547C\u5438\u7387\u5E8F\u5217", file: "respiratory_rate.csv" },
  spo2Avg: { label: "\u8840\u6C27\u5E8F\u5217", file: "spo2.csv" },
  spo2Min: { label: "\u8840\u6C27\u5E8F\u5217", file: "spo2.csv" },
  sleepMin: { label: "\u7761\u7720\u5206\u6BB5\u8868", file: "sleep.csv" },
  deepMin: { label: "\u7761\u7720\u5206\u6BB5\u8868", file: "sleep.csv" },
  remMin: { label: "\u7761\u7720\u5206\u6BB5\u8868", file: "sleep.csv" },
  awakeMin: { label: "\u7761\u7720\u5206\u6BB5\u8868", file: "sleep.csv" },
  steps: {
    label: "\u6B65\u6570\u660E\u7EC6\u8868",
    file: "steps.csv",
    note: "\u6309\u6765\u6E90\u5206\u522B\u6C42\u548C\u540E\u53D6\u6700\u5927\u503C\uFF0C\u907F\u514D\u624B\u8868\u4E0E\u624B\u673A\u91CD\u590D\u8BA1\u6570"
  },
  exerciseMin: { label: "\u6D3B\u52A8\u6C47\u603B\u8868", file: "activity_summary.csv" },
  workoutMin: { label: "\u8FD0\u52A8\u8BB0\u5F55\u8868", file: "workouts.csv" }
};
var DB_TYPE = {
  rhr: { label: "\u5FC3\u7387\u7EDF\u8BA1\u8868", file: "DBHeartRateDataStatTable" },
  hrAvg: { label: "\u5FC3\u7387\u7EDF\u8BA1\u8868", file: "DBHeartRateDataStatTable" },
  hrMin: { label: "\u5FC3\u7387\u7EDF\u8BA1\u8868", file: "DBHeartRateDataStatTable" },
  hrMax: { label: "\u5FC3\u7387\u7EDF\u8BA1\u8868", file: "DBHeartRateDataStatTable" },
  spo2Avg: { label: "\u8840\u6C27\u7EDF\u8BA1\u8868", file: "DBBloodOxygenSaturationDataStat" },
  spo2Min: { label: "\u8840\u6C27\u7EDF\u8BA1\u8868", file: "DBBloodOxygenSaturationDataStat" },
  respRate: {
    label: "\u547C\u5438\u7387\u7EDF\u8BA1\u8868",
    file: "DBBreathRateStat",
    note: "\u539F\u59CB\u503C 130\u2013145\uFF0C\u7591\u4F3C\u5355\u4F4D\u653E\u5927 10 \u500D\uFF0C\u786E\u8BA4\u524D\u4E0D\u91C7\u7528"
  },
  sleepMin: {
    label: "\u7761\u7720\u65E5\u7EDF\u8BA1\u8868",
    file: "DBSleepDayStat",
    note: "\u5168\u90E8\u8BB0\u5F55\u53EA\u6709 15\u201336 \u5206\u949F\uFF0C\u662F\u7247\u6BB5\u800C\u975E\u6574\u591C"
  },
  deepMin: { label: "\u7761\u7720\u65E5\u7EDF\u8BA1\u8868", file: "DBSleepDayStat", note: "\u540C\u4E0A\uFF0C\u7247\u6BB5\u8BB0\u5F55" },
  remMin: { label: "\u7761\u7720\u65E5\u7EDF\u8BA1\u8868", file: "DBSleepDayStat", note: "\u540C\u4E0A\uFF0C\u7247\u6BB5\u8BB0\u5F55" },
  awakeMin: { label: "\u7761\u7720\u65E5\u7EDF\u8BA1\u8868", file: "DBSleepDayStat", note: "\u540C\u4E0A\uFF0C\u7247\u6BB5\u8BB0\u5F55" },
  steps: {
    label: "\u5355\u6B21\u8FD0\u52A8\u7EDF\u8BA1\u8868",
    file: "DBOneTimeSportStat",
    note: "\u53EA\u6709\u8FD0\u52A8\u8BB0\u5F55\u4E2D\u7684\u6B65\u6570\uFF0C\u4E0D\u7B49\u4E8E\u5168\u5929\u6B65\u6570"
  },
  exerciseMin: { label: "\u5355\u6B21\u8FD0\u52A8\u7EDF\u8BA1\u8868", file: "DBOneTimeSportStat" },
  workoutMin: { label: "\u5355\u6B21\u8FD0\u52A8\u7EDF\u8BA1\u8868", file: "DBOneTimeSportStat" },
  stressAvg: {
    label: "\u538B\u529B\u7EDF\u8BA1\u8868",
    file: "DBStressDataStatTable",
    note: "\u8868\u4E2D max_hr / min_hr / average_hr \u4E09\u5217\u5B9E\u4E3A\u538B\u529B\u5206\u503C"
  },
  stressRelaxMin: { label: "\u538B\u529B\u7EDF\u8BA1\u8868", file: "DBStressDataStatTable" },
  stressNormalMin: { label: "\u538B\u529B\u7EDF\u8BA1\u8868", file: "DBStressDataStatTable" },
  wristTempMin: {
    label: "\u8155\u6E29\u7EDF\u8BA1\u8868",
    file: "DBWristTemperatureStat",
    note: "\u53EA\u6709\u539F\u59CB\u533A\u95F4\uFF0C\u7F3A\u5C11\u4E2A\u4EBA\u57FA\u7EBF"
  },
  wristTempMax: { label: "\u8155\u6E29\u7EDF\u8BA1\u8868", file: "DBWristTemperatureStat", note: "\u540C\u4E0A" }
};
var KV_TYPE = {
  rhr: { label: "\u7761\u7720\u4E0E\u9759\u606F\u5FC3\u7387\u660E\u7EC6\u8868", file: "fitness_sleep_rhr.csv" },
  respRate: {
    label: "\u7761\u7720\u4E0E\u9759\u606F\u5FC3\u7387\u660E\u7EC6\u8868",
    file: "fitness_sleep_rhr.csv",
    note: "\u53D6\u81EA\u7761\u7720\u6BB5\u7684\u5E73\u5747\u547C\u5438\u7387\uFF0C\u4E0D\u662F\u5168\u5929\u547C\u5438\u7387"
  },
  hrAvg: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  hrMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  hrMax: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  sleepMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  deepMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  remMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  awakeMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  spo2Avg: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  spo2Min: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  steps: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  exerciseMin: { label: "\u5E73\u53F0\u65E5\u805A\u5408\u8868", file: "aggregated_daily.csv" },
  workoutMin: { label: "\u8FD0\u52A8\u8BB0\u5F55\u8868", file: "sport_record.csv" }
};
var SOURCES_BY_CODE = {
  A: RECORD_TYPE,
  B: RECORD_TYPE,
  C: DB_TYPE,
  D: KV_TYPE
};
function fieldSource(code, field) {
  return SOURCES_BY_CODE[code]?.[field] ?? null;
}
var UNUSED_EXPORTS = {
  A: [
    {
      label: "\u6700\u5927\u6444\u6C27\u91CF VO\u2082max",
      file: "vo2max.csv",
      why: "\u4EC5 4 \u6761\u8BB0\u5F55\uFF0C\u7F3A\u5C11\u4E2A\u4EBA\u57FA\u7EBF\u4E0E\u590D\u67E5\u5468\u671F\uFF0C\u672C\u7248\u53EA\u4F5C\u6570\u636E\u8BF4\u660E\uFF0C\u4E0D\u51FA\u7ED3\u8BBA"
    }
  ],
  B: [
    {
      label: "\u6700\u5927\u6444\u6C27\u91CF VO\u2082max",
      file: "vo2max.csv",
      why: "\u4EC5 3 \u6761\u8BB0\u5F55\uFF0C\u7F3A\u5C11\u4E2A\u4EBA\u57FA\u7EBF\u4E0E\u590D\u67E5\u5468\u671F\uFF0C\u672C\u7248\u53EA\u4F5C\u6570\u636E\u8BF4\u660E\uFF0C\u4E0D\u51FA\u7ED3\u8BBA"
    }
  ],
  C: [
    {
      label: "\u7761\u7720\u547C\u5438\u7B5B\u67E5",
      file: "DBOsaResult",
      why: "14/14 \u6761\u8BB0\u5F55 osa_level=-1 \u4E14\u65E0\u6548\u8840\u6C27\u5360\u6BD4 100%\uFF0C\u7B5B\u67E5\u7ED3\u679C\u4E0D\u53EF\u7528"
    },
    {
      label: "\u9F3E\u58F0\u8BB0\u5F55",
      file: "DBSnoreResult",
      why: "\u5168\u90E8\u8BB0\u5F55\u9F3E\u58F0\u6B21\u6570\u4E0E\u65F6\u957F\u4E3A 0\uFF0C\u65E0\u6CD5\u533A\u5206\u300C\u65E0\u9F3E\u58F0\u300D\u4E0E\u300C\u672A\u91C7\u96C6\u300D"
    },
    {
      label: "\u9662\u5916\u5FC3\u7535\u8BB0\u5F55",
      file: "DBECGRecord",
      why: "1 \u6761\u8BB0\u5F55\uFF1B\u6CE2\u5F62\u4E0E\u7ED3\u8BBA\u5DF2\u5728\u8131\u654F\u9636\u6BB5\u6E05\u9664\uFF0C\u62A5\u544A\u4E0D\u89E3\u8BFB\u5FC3\u7535"
    },
    {
      label: "\u7761\u7720\u671F\u5FC3\u7387",
      file: "DBSleepHeartRateStat",
      why: "\u540C\u6837\u6765\u81EA 15\u201336 \u5206\u949F\u7247\u6BB5\uFF0C\u4E0D\u4F5C\u4E3A\u591C\u95F4\u5FC3\u7387\u4F7F\u7528"
    }
  ],
  D: [
    {
      label: "\u4E2A\u4EBA\u6863\u6848",
      file: "profile.csv",
      why: "\u542B\u6027\u522B\u3001\u51FA\u751F\u65E5\u671F\u3001\u8EAB\u9AD8\u3001\u4F53\u91CD\uFF1B\u672C\u7248\u4E0D\u7528\u4E8E\u4EFB\u4F55\u7ED3\u8BBA\uFF0C\u4EC5\u7528\u4E8E\u8BF4\u660E\u6570\u636E\u5B8C\u6574\u5EA6"
    }
  ]
};
var CROSS_SOURCE_ROWS = [
  {
    dim: "\u5FC3\u8840\u7BA1\uFF08\u5FC3\u7387\uFF09",
    car: "\u884C\u8F66\u65F6\u6BB5\u8FDE\u7EED\u5FC3\u7387\u5E8F\u5217 + \u4E2A\u4EBA\u9759\u606F\u57FA\u7EBF\u5E26\uFF1B\u53EF\u505A\u51B7\u542F\u52A8\u5254\u9664\u3001\u51BB\u7ED3\u5E27\u68C0\u51FA\u3001\u8D1F\u8377\u7D2F\u79EF\u4E8B\u4EF6\u5224\u65AD",
    watch: "\u9759\u606F\u5FC3\u7387 + \u65E5\u5747 / \u6700\u4F4E / \u6700\u9AD8\u5FC3\u7387\uFF1BA\u3001B \u53E6\u6709\u5168\u5929\u9010\u6761\u5E8F\u5217\uFF0C\u4F46\u6CA1\u6709\u884C\u7A0B\u4E0A\u4E0B\u6587",
    available: () => "\u6709",
    verdict: "\u7EF4\u5EA6\u53EF\u66FF\u4EE3\uFF0C\u4E8B\u4EF6\u7EA7\u80FD\u529B\u4E0D\u53EF\u66FF\u4EE3"
  },
  {
    dim: "\u81EA\u4E3B\u795E\u7ECF\uFF08\u8F66\u7AEF PRV / \u624B\u8868 HRV\uFF09",
    car: "\u884C\u8F66\u65F6\u6BB5\u77ED\u7A97 PRV\uFF0C\u4E2A\u4EBA\u7EB5\u5411\u5BF9\u6BD4",
    watch: "SDNN \u65E5\u503C\uFF08\u8BE5\u5BFC\u51FA\u53EA\u6709 SDNN\uFF0C\u6CA1\u6709 RMSSD\uFF09\uFF0C\u53EA\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u8F83",
    available: (code) => code === "A" || code === "B" ? "\u6709" : "\u65E0",
    verdict: "\u53E3\u5F84\u4E0D\u540C\uFF0C\u4E0D\u80FD\u4E92\u76F8\u6362\u7B97\uFF1B\u624B\u8868\u7F3A\u6570\u636E\u65F6\u8BE5\u7EF4\u5EA6\u6574\u4F53\u4E0D\u5224\u5B9A"
  },
  {
    dim: "\u547C\u5438",
    car: "\u72EC\u7ACB\u547C\u5438\u901A\u9053\uFF0C\u884C\u8F66\u65F6\u6BB5\u8FDE\u7EED\u5E8F\u5217",
    watch: "\u547C\u5438\u7387\u5E8F\u5217\uFF1BD \u7684\u547C\u5438\u7387\u53D6\u81EA\u7761\u7720\u6BB5\uFF0C\u4E0D\u662F\u5168\u5929",
    available: (code) => code === "B" || code === "D" ? "\u6709" : code === "A" ? "\u90E8\u5206" : "\u65E0",
    verdict: "\u7EF4\u5EA6\u53EF\u66FF\u4EE3\uFF0C\u4F46\u8981\u770B\u6709\u6548\u5929\u6570\u4E0E\u53E3\u5F84\uFF1BA \u6709\u6548\u5929\u6570\u4E0D\u8DB3\u3001C \u5355\u4F4D\u5B58\u7591\u5747\u4E0D\u91C7\u7528"
  }
];

// xpeng-health-demo/src/services/healthReportExport.ts
var esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var STATUS_LABEL = {
  ok: "\u5728\u5E38\u89C1\u533A\u95F4",
  attention: "\u5173\u6CE8",
  notice: "\u63D0\u793A",
  not_judged: "\u4E0D\u5224\u5B9A",
  insufficient: "\u6570\u636E\u4E0D\u8DB3",
  missing: "\u672A\u63A5\u5165"
};
var STATUS_COLOR = {
  ok: "#0D9488",
  attention: "#D97706",
  notice: "#0284C7",
  not_judged: "#94A3B8",
  insufficient: "#94A3B8",
  missing: "#CBD5E1"
};
var GRADE_LABEL = {
  ok: "\u5E73\u7A33",
  notice: "\u63D0\u793A",
  attention: "\u5173\u6CE8",
  insufficient: "\u6570\u636E\u4E0D\u8DB3"
};
var GRADE_COLOR = {
  ok: "#0D9488",
  notice: "#0284C7",
  attention: "#D97706",
  insufficient: "#94A3B8"
};
var BASE_STYLE = `
*{box-sizing:border-box}
body{margin:0;padding:24px;background:#F4F5F7;color:#0F172A;
  font-family:"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif;font-size:14px;line-height:1.6}
.sheet{max-width:920px;margin:0 auto;background:#fff;border:1px solid #E6E3DC;border-radius:16px;padding:28px 30px}
h1{font-size:22px;margin:0}
h2{font-size:16px;margin:0 0 10px;color:#073A78}
h3{font-size:14px;margin:0 0 6px}
p{margin:6px 0}
.muted{color:#5F6B7A;font-size:13px}
.tag{display:inline-block;border:1px solid #CBD5E1;border-radius:999px;padding:1px 10px;font-size:12px;color:#475569;margin-right:6px}
.tag.warn{border-color:#F59E0B;background:#FFFBEB;color:#92400E}
.tag.ok{border-color:#A7F3D0;background:#ECFDF5;color:#065F46}
header{border-bottom:1px solid #E6E3DC;padding-bottom:14px;margin-bottom:18px}
section{margin:18px 0;padding:16px 18px;border:1px solid #E6E3DC;border-radius:14px;break-inside:avoid}
.hero{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.hero .txt{flex:1;min-width:240px}
.headline{font-size:18px;font-weight:600;margin:8px 0}
.bar{height:10px;border-radius:999px;background:#E2E8F0;overflow:hidden}
.bar>i{display:block;height:100%;border-radius:999px}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #EEF1F5;vertical-align:top}
th{color:#5F6B7A;font-weight:600;white-space:nowrap}
.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.chart{border:1px solid #EEF1F5;border-radius:12px;padding:10px 12px}
.chart .cap{font-size:13px;font-weight:600;margin-bottom:4px}
ul{margin:6px 0;padding-left:18px}
li{margin:3px 0}
footer{margin-top:20px;padding-top:12px;border-top:1px solid #E6E3DC;color:#5F6B7A;font-size:12px}
@media print{body{background:#fff;padding:0}.sheet{border:none;border-radius:0;padding:0}}
`;
function ringSvg(value, label, sub, color) {
  const size = 116;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = value == null ? 0 : Math.max(0, Math.min(100, value));
  const dash = c * pct / 100;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)} ${esc(sub)}">
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="${stroke}"/>
  ${value == null ? "" : `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`}
  <text x="50%" y="46%" text-anchor="middle" dominant-baseline="middle" font-size="32" font-weight="700" fill="#0F172A">${esc(label)}</text>
  <text x="50%" y="70%" text-anchor="middle" dominant-baseline="middle" font-size="13" fill="#64748B">${esc(sub)}</text>
</svg>`;
}
function lineSvg(values, labels, opt) {
  if (values.length < 2) return "";
  const w = 320;
  const h = 150;
  const padL = 40;
  const padR = 10;
  const padT = 14;
  const padB = 24;
  const band = personalBand(values);
  const min = Math.min(...values, band ? band.p25 : Infinity);
  const max = Math.max(...values, band ? band.p75 : -Infinity);
  const span = max - min || 1;
  const x = (i) => padL + i / (values.length - 1) * (w - padL - padR);
  const y = (v) => h - padB - (v - min) / span * (h - padT - padB);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${h - padB} ${pts} ${x(values.length - 1).toFixed(1)},${h - padB}`;
  const ticks = [min, (min + max) / 2, max];
  const first = labels[0] ?? "";
  const last = labels[labels.length - 1] ?? "";
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="\u8D8B\u52BF\u6298\u7EBF\u56FE\uFF0C\u5355\u4F4D ${esc(opt.unit)}">
  ${ticks.map(
    (t) => `<line x1="${padL}" y1="${y(t).toFixed(1)}" x2="${w - padR}" y2="${y(t).toFixed(1)}" stroke="#EEF1F5" stroke-width="1"/>
  <text x="${padL - 6}" y="${y(t).toFixed(1)}" text-anchor="end" dominant-baseline="middle" font-size="10" fill="#94A3B8">${t.toFixed(t >= 100 ? 0 : 1)}</text>`
  ).join("\n  ")}
  ${band ? `<rect x="${padL}" y="${y(band.p75).toFixed(1)}" width="${w - padL - padR}" height="${Math.max(1, y(band.p25) - y(band.p75)).toFixed(1)}" fill="#0EA5E9" opacity="0.14"/>
  <line x1="${padL}" y1="${y(band.median).toFixed(1)}" x2="${w - padR}" y2="${y(band.median).toFixed(1)}" stroke="#0EA5E9" stroke-width="1" stroke-dasharray="4 3"/>` : ""}
  <polygon points="${area}" fill="${opt.color}" opacity="0.10"/>
  <polyline points="${pts}" fill="none" stroke="${opt.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="${padL}" y="${h - 8}" font-size="10" fill="#94A3B8">${esc(first)}</text>
  <text x="${w - padR}" y="${h - 8}" text-anchor="end" font-size="10" fill="#94A3B8">${esc(last)}</text>
</svg>`;
}
function stats(values) {
  if (values.length === 0) return "\u65E0\u6709\u6548\u6570\u636E";
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  return `\u5747\u503C ${mean.toFixed(1)} \xB7 \u6700\u4F4E ${Math.min(...values).toFixed(1)} \xB7 \u6700\u9AD8 ${Math.max(...values).toFixed(1)} \xB7 \u6709\u6548 ${values.length} \u5929`;
}
var WATCH_CHART_FIELDS = [
  { field: "rhr", label: "\u9759\u606F\u5FC3\u7387", unit: "bpm" },
  { field: "hrAvg", label: "\u65E5\u5747\u5FC3\u7387", unit: "bpm" },
  { field: "steps", label: "\u65E5\u6B65\u6570", unit: "\u6B65" },
  { field: "sleepMin", label: "\u7761\u7720\u65F6\u957F", unit: "\u5206\u949F" },
  { field: "spo2Avg", label: "\u5E73\u5747\u8840\u6C27", unit: "%" },
  { field: "spo2Min", label: "\u6700\u4F4E\u8840\u6C27", unit: "%" },
  { field: "respRate", label: "\u547C\u5438\u7387", unit: "\u6B21/\u5206" },
  { field: "sdnn", label: "SDNN", unit: "ms" },
  { field: "exerciseMin", label: "\u953B\u70BC\u65F6\u957F", unit: "\u5206\u949F" }
];
function pageShell(title, body) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${esc(title)}</title>
<style>${BASE_STYLE}</style>
</head>
<body>
<div class="sheet">
${body}
</div>
</body>
</html>`;
}
function buildWatchReportHtml(person) {
  const score = buildPersonScore(person);
  const gradeColor = GRADE_COLOR[person.grade];
  const reportNo = `HR-${person.code}-${person.period.end.replace(/-/g, "")}`;
  const dimRows = score.dims.map((d) => {
    const color = STATUS_COLOR[d.status];
    const pct = d.counted && d.score != null ? d.score : 0;
    return `<tr>
  <td>${esc(d.title)}<span class="muted"> \xB7 \u6743\u91CD ${Math.round((DIM_WEIGHTS[d.key] ?? 0) * 100)}%</span></td>
  <td style="width:34%"><div class="bar"><i style="width:${pct}%;background:${color}"></i></div></td>
  <td style="white-space:nowrap">${d.counted && d.score != null ? `${d.score} \u5206` : "\u2014"}</td>
  <td><span class="tag" style="border-color:${color};color:${color}">${esc(STATUS_LABEL[d.status])}</span></td>
  <td class="muted">${esc(d.counted ? `\u6263\u5206\u56E0\u5B50 ${d.factors.length} \u6761` : d.skipReason ?? "\u672A\u53C2\u4E0E\u8BA1\u7B97")}</td>
</tr>`;
  }).join("\n");
  const factorRows = score.factors.length === 0 ? '<p class="muted">\u672C\u5468\u671F\u6CA1\u6709\u8FBE\u5230\u6263\u5206\u9608\u503C\u7684\u56E0\u5B50\u3002</p>' : `<table>
<thead><tr><th>\u56E0\u5B50</th><th>\u5F71\u54CD</th><th>\u4F9D\u636E</th></tr></thead>
<tbody>
${score.factors.map(
    (f) => `<tr>
  <td>${esc(f.label)}<span class="muted"> \xB7 ${esc(f.dimTitle)}</span></td>
  <td style="white-space:nowrap">${f.kind === "watch" ? "\u89C2\u5BDF \xB7 \u4E0D\u6263\u5206" : `\u2212${f.impact} \u5206`}</td>
  <td class="muted">${esc(f.basis)}</td>
</tr>`
  ).join("\n")}
</tbody></table>`;
  const charts = WATCH_CHART_FIELDS.map((m) => {
    const pts = person.daily.filter((d) => d[m.field] != null);
    if (pts.length < 2) return "";
    const values = pts.map((d) => d[m.field]);
    const labels = pts.map((d) => d.date.slice(5));
    const src = fieldSource(person.code, m.field);
    return `<div class="chart">
  <div class="cap">${esc(m.label)}\uFF08${esc(m.unit)}\uFF09</div>
  ${lineSvg(values, labels, { unit: m.unit, color: gradeColor })}
  <div class="muted">${esc(stats(values))}</div>
  <div class="muted">${src ? `\u6765\u6E90\uFF1A${esc(src.label)}\uFF08${esc(src.file)}\uFF09` : ""}</div>
</div>`;
  }).filter(Boolean).join("\n");
  const advice = person.copy.advice.map(
    (a) => `<li><strong>${esc(a.title)}</strong>\uFF1A${esc(a.text)}
  <div class="muted">\u4F9D\u636E\uFF1A${esc(a.basis)}</div></li>`
  ).join("\n");
  const unused = UNUSED_EXPORTS[person.code] ?? [];
  const crossRows = CROSS_SOURCE_ROWS.map((row) => {
    const avail = row.available(person.code);
    return `<tr>
  <td>${esc(row.dim)}</td>
  <td>${esc(avail)}</td>
  <td class="muted">${esc(row.verdict)}</td>
</tr>`;
  }).join("\n");
  const body = `<header>
  <h1>${esc(person.label)} \xB7 \u5065\u5EB7\u62A5\u544A</h1>
  <p>
    <span class="tag warn">\u5185\u90E8\u8BC4\u5BA1\u7528\u5BFC\u51FA</span>
    <span class="tag">${esc(GRADE_LABEL[person.grade])}</span>
    <span class="tag">\u62A5\u544A\u7F16\u53F7 ${esc(reportNo)}</span>
  </p>
  <p class="muted">\u5468\u671F ${esc(person.period.start)} ~ ${esc(person.period.end)}\uFF08${person.period.days} \u5929\uFF0C\u6709\u6548 ${person.period.validDays} \u5929\uFF09\xB7 \u6570\u636E\u6E90\uFF1A\u53EF\u7A7F\u6234\uFF08${esc(person.formatLabel)}\uFF09\uFF1B\u8F66\u7AEF\u884C\u7A0B\u3001\u4F53\u68C0\u62A5\u544A\u672A\u63A5\u5165</p>
</header>

<section>
  <h2>\u672C\u5468\u671F\u7ED3\u8BBA</h2>
  <div class="hero">
    ${ringSvg(
    score.total != null ? score.total : score.coveragePct,
    score.total != null ? String(score.total) : `${score.coveragePct}%`,
    score.total != null ? "\u603B\u5206" : "\u7EF4\u5EA6\u8986\u76D6",
    gradeColor
  )}
    <div class="txt">
      <div class="headline">${esc(person.copy.headline)}</div>
      <p class="muted">${esc(score.totalReason)}\u3002\u5206\u6570\u53EA\u53CD\u6620\u504F\u79BB\u5E45\u5EA6\uFF0C\u4E0D\u53CD\u6620\u4E25\u91CD\u7A0B\u5EA6\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u5468\u671F\u5185\u7684\u8D8B\u52BF\u53C2\u8003\u3002</p>
      <p class="muted">\u53EF\u5224\u5B9A\u7EF4\u5EA6 ${score.countedDims}/${score.dimCount} \xB7 \u8986\u76D6 ${score.coveragePct}% \xB7 \u9700\u5173\u6CE8 ${score.factors.length} \u9879</p>
    </div>
  </div>
  <ul>
    ${person.copy.summary.map((s) => `<li>${esc(s)}</li>`).join("\n    ")}
  </ul>
</section>

<section>
  <h2>\u5206\u7EF4\u5F97\u5206\u4E0E\u72B6\u6001</h2>
  <table>
    <thead><tr><th>\u7EF4\u5EA6</th><th>\u5F97\u5206</th><th>\u5206\u503C</th><th>\u72B6\u6001</th><th>\u8BF4\u660E</th></tr></thead>
    <tbody>
${dimRows}
    </tbody>
  </table>
  <p class="muted">\u53EA\u6709\u53EF\u5224\u5B9A\u7684\u7EF4\u5EA6\u53C2\u4E0E\u8BA1\u7B97\uFF1B\u4E0D\u5224\u5B9A\u3001\u6570\u636E\u4E0D\u8DB3\u3001\u672A\u63A5\u5165\u7684\u7EF4\u5EA6\u65E2\u4E0D\u52A0\u5206\u4E5F\u4E0D\u6263\u5206\u3002</p>
</section>

<section>
  <h2>\u9700\u8981\u5173\u6CE8\uFF08${score.factors.length}\uFF09</h2>
  ${factorRows}
</section>

<section>
  <h2>\u9010\u65E5\u8D8B\u52BF</h2>
  <p class="muted">\u84DD\u8272\u5E26\u4E3A\u4E2A\u4EBA\u5468\u671F\u53C2\u8003\u5E26\uFF08P25\u2013P75\uFF09\uFF0C\u865A\u7EBF\u4E3A\u4E2D\u4F4D\u6570\uFF1B\u4E0D\u662F\u4E34\u5E8A\u53C2\u8003\u533A\u95F4\u3002\u7F3A\u9879\u8868\u793A\u8BE5\u6307\u6807\u672C\u6B21\u672A\u63A5\u5165\u6216\u6709\u6548\u5929\u6570\u4E0D\u8DB3\u3002</p>
  <div class="charts">
${charts || '<p class="muted">\u672C\u6B21\u5BFC\u51FA\u6CA1\u6709\u53EF\u7528\u4E8E\u7ED8\u56FE\u7684\u9010\u65E5\u6570\u636E\u3002</p>'}
  </div>
</section>

<section>
  <h2>\u5EFA\u8BAE\u4E0E\u884C\u52A8</h2>
  <ul>
${advice}
  </ul>
</section>

<section>
  <h2>\u540C\u4E00\u7EF4\u5EA6\uFF0C\u4E0D\u540C\u6570\u636E\u6E90</h2>
  <table>
    <thead><tr><th>\u7EF4\u5EA6</th><th>\u672C\u5BF9\u8C61\u624B\u8868\u4FA7</th><th>\u7ED3\u8BBA</th></tr></thead>
    <tbody>
${crossRows}
    </tbody>
  </table>
  ${unused.length > 0 ? `<h3 style="margin-top:12px">\u5BFC\u51FA\u4E2D\u5B58\u5728\u4F46\u672C\u7248\u672A\u7EB3\u5165\u7ED3\u8BBA\u7684\u6570\u636E</h3>
  <ul>
    ${unused.map((u) => `<li>${esc(u.label)}\uFF08${esc(u.file)}\uFF09\uFF1A${esc(u.why)}</li>`).join("\n    ")}
  </ul>` : ""}
</section>

<section>
  <h2>\u6570\u636E\u8FB9\u754C</h2>
  <ul>
    ${person.copy.boundary.map((b) => `<li>${esc(b)}</li>`).join("\n    ")}
  </ul>
  ${person.notes.length > 0 ? `<h3 style="margin-top:12px">\u53E3\u5F84\u4E0E\u6570\u636E\u8D28\u91CF</h3><ul>
    ${person.notes.map((n) => `<li>${esc(n)}</li>`).join("\n    ")}
  </ul>` : ""}
  ${person.excluded.length > 0 ? `<h3 style="margin-top:12px">\u672A\u63A5\u5165\u9879</h3><ul>
    ${person.excluded.map((e) => `<li>${esc(e.field)}\uFF1A${esc(e.reason)}</li>`).join("\n    ")}
  </ul>` : ""}
</section>

<footer>
  ${esc(person.copy.sourceNote)}
  <p>\u672C\u6587\u4EF6\u7531\u6F14\u793A\u7CFB\u7EDF\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u6216\u6CBB\u7597\u4F9D\u636E\u3002\u5BFC\u51FA\u5185\u5BB9\u4E3A\u5185\u90E8\u8BC4\u5BA1\u7528\uFF0C\u4EA4\u4ED8\u901A\u9053\u4ECD\u4EE5\u624B\u673A\u957F\u56FE\u4E0E\u8F66\u4E3B App PDF \u4E3A\u51C6\u3002</p>
</footer>`;
  return pageShell(`${person.label} \xB7 \u5065\u5EB7\u62A5\u544A`, body);
}
function watchReportFileName(person) {
  return `\u5065\u5EB7\u62A5\u544A_${person.label.replace(/\s+/g, "")}_${person.period.end.replace(/-/g, "")}.html`;
}

// _build/export_entry.ts
var outDir = "D:/\u684C\u9762/HealthCopilot_V1_80a44f0/_build/export_preview";
fs.mkdirSync(outDir, { recursive: true });
for (const p of WATCH_PERSON_REPORTS) {
  const html = buildWatchReportHtml(p);
  const file = path.join(outDir, watchReportFileName(p));
  fs.writeFileSync(file, html, "utf8");
  const svgCount = (html.match(/<svg/g) ?? []).length;
  console.log(`${p.code} -> ${path.basename(file)}  bytes=${Buffer.byteLength(html, "utf8")}  svg=${svgCount}`);
}
