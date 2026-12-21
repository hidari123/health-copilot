// _build/export_driver_entry.ts
import fs from "node:fs";
import path from "node:path";

// xpeng-health-demo/src/data/exampleCsvData.ts
var EXAMPLE_CSV_RAW_SIGNALS = [
  {
    "sec": 0,
    "timestamp": "00:00:00",
    "hr": null,
    "rr": null,
    "meanNN": null,
    "sdnn": null,
    "rmssd": null
  },
  {
    "sec": 1,
    "timestamp": "00:00:01",
    "hr": null,
    "rr": null,
    "meanNN": null,
    "sdnn": null,
    "rmssd": null
  },
  {
    "sec": 2,
    "timestamp": "00:00:02",
    "hr": null,
    "rr": null,
    "meanNN": null,
    "sdnn": null,
    "rmssd": null
  },
  {
    "sec": 3,
    "timestamp": "00:00:03",
    "hr": null,
    "rr": null,
    "meanNN": 867.607301,
    "sdnn": null,
    "rmssd": null
  },
  {
    "sec": 4,
    "timestamp": "00:00:04",
    "hr": null,
    "rr": null,
    "meanNN": 843.046009,
    "sdnn": 34.734912,
    "rmssd": 49.122584
  },
  {
    "sec": 5,
    "timestamp": "00:00:05",
    "hr": null,
    "rr": null,
    "meanNN": 868.771603,
    "sdnn": 50.879029,
    "rmssd": 79.886369
  },
  {
    "sec": 6,
    "timestamp": "00:00:06",
    "hr": null,
    "rr": null,
    "meanNN": 874.18136,
    "sdnn": 42.928378,
    "rmssd": 67.459688
  },
  {
    "sec": 7,
    "timestamp": "00:00:07",
    "hr": null,
    "rr": null,
    "meanNN": 885.278149,
    "sdnn": 44.697068,
    "rmssd": 67.459688
  },
  {
    "sec": 8,
    "timestamp": "00:00:08",
    "hr": null,
    "rr": null,
    "meanNN": 864.60038,
    "sdnn": 64.526608,
    "rmssd": 102.505003
  },
  {
    "sec": 9,
    "timestamp": "00:00:09",
    "hr": null,
    "rr": null,
    "meanNN": 860.279023,
    "sdnn": 60.003791,
    "rmssd": 97.343173
  },
  {
    "sec": 10,
    "timestamp": "00:00:10",
    "hr": 72.180176,
    "rr": null,
    "meanNN": 856.099092,
    "sdnn": 59.663248,
    "rmssd": 94.445656
  },
  {
    "sec": 11,
    "timestamp": "00:00:11",
    "hr": 72.949219,
    "rr": null,
    "meanNN": 866.10541,
    "sdnn": 64.540256,
    "rmssd": 90.731277
  },
  {
    "sec": 12,
    "timestamp": "00:00:12",
    "hr": 73.059082,
    "rr": null,
    "meanNN": 858.187005,
    "sdnn": 66.622915,
    "rmssd": 103.945895
  },
  {
    "sec": 13,
    "timestamp": "00:00:13",
    "hr": 71.960449,
    "rr": null,
    "meanNN": 858.187005,
    "sdnn": 66.622915,
    "rmssd": 103.945895
  },
  {
    "sec": 14,
    "timestamp": "00:00:14",
    "hr": 69.98291,
    "rr": null,
    "meanNN": 854.665552,
    "sdnn": 64.683152,
    "rmssd": 103.945895
  },
  {
    "sec": 15,
    "timestamp": "00:00:15",
    "hr": 67.785645,
    "rr": null,
    "meanNN": 848.27727,
    "sdnn": 66.074071,
    "rmssd": 99.602343
  },
  {
    "sec": 16,
    "timestamp": "00:00:16",
    "hr": 66.247559,
    "rr": null,
    "meanNN": 853.560998,
    "sdnn": 66.489115,
    "rmssd": 105.268548
  },
  {
    "sec": 17,
    "timestamp": "00:00:17",
    "hr": 65.917969,
    "rr": null,
    "meanNN": 845.883884,
    "sdnn": 70.633574,
    "rmssd": 113.906096
  },
  {
    "sec": 18,
    "timestamp": "00:00:18",
    "hr": 67.126465,
    "rr": null,
    "meanNN": 853.179558,
    "sdnn": 71.549449,
    "rmssd": 123.929995
  },
  {
    "sec": 19,
    "timestamp": "00:00:19",
    "hr": 68.554688,
    "rr": null,
    "meanNN": 862.64601,
    "sdnn": 80.194975,
    "rmssd": 127.258871
  },
  {
    "sec": 20,
    "timestamp": "00:00:20",
    "hr": 68.994141,
    "rr": null,
    "meanNN": 859.183463,
    "sdnn": 79.383491,
    "rmssd": 135.628951
  },
  {
    "sec": 21,
    "timestamp": "00:00:21",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 865.587682,
    "sdnn": 82.403571,
    "rmssd": 139.448377
  },
  {
    "sec": 22,
    "timestamp": "00:00:22",
    "hr": 66.687012,
    "rr": null,
    "meanNN": 863.445915,
    "sdnn": 80.914532,
    "rmssd": 141.097698
  },
  {
    "sec": 23,
    "timestamp": "00:00:23",
    "hr": 65.698242,
    "rr": null,
    "meanNN": 872.116144,
    "sdnn": 88.82114,
    "rmssd": 147.418821
  },
  {
    "sec": 24,
    "timestamp": "00:00:24",
    "hr": 65.258789,
    "rr": null,
    "meanNN": 869.990699,
    "sdnn": 87.375614,
    "rmssd": 152.685364
  },
  {
    "sec": 25,
    "timestamp": "00:00:25",
    "hr": 65.258789,
    "rr": null,
    "meanNN": 871.49,
    "sdnn": 85.770117,
    "rmssd": 150.095654
  },
  {
    "sec": 26,
    "timestamp": "00:00:26",
    "hr": 65.478516,
    "rr": null,
    "meanNN": 872.094422,
    "sdnn": 84.018598,
    "rmssd": 146.702876
  },
  {
    "sec": 27,
    "timestamp": "00:00:27",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 872.094422,
    "sdnn": 84.018598,
    "rmssd": 146.702876
  },
  {
    "sec": 28,
    "timestamp": "00:00:28",
    "hr": 65.368652,
    "rr": null,
    "meanNN": 870.222694,
    "sdnn": 82.872476,
    "rmssd": 146.702876
  },
  {
    "sec": 29,
    "timestamp": "00:00:29",
    "hr": 64.929199,
    "rr": null,
    "meanNN": 874.993691,
    "sdnn": 84.960488,
    "rmssd": 148.077104
  },
  {
    "sec": 30,
    "timestamp": "00:00:30",
    "hr": 64.160156,
    "rr": null,
    "meanNN": 878.965494,
    "sdnn": 85.980502,
    "rmssd": 144.983018
  },
  {
    "sec": 31,
    "timestamp": "00:00:31",
    "hr": 63.391113,
    "rr": null,
    "meanNN": 878.708837,
    "sdnn": 83.21089,
    "rmssd": 140.654158
  },
  {
    "sec": 32,
    "timestamp": "00:00:32",
    "hr": 63.171387,
    "rr": null,
    "meanNN": 879.285726,
    "sdnn": 81.875315,
    "rmssd": 138.304151
  },
  {
    "sec": 33,
    "timestamp": "00:00:33",
    "hr": 63.720703,
    "rr": null,
    "meanNN": 881.072504,
    "sdnn": 81.175646,
    "rmssd": 136.020831
  },
  {
    "sec": 34,
    "timestamp": "00:00:34",
    "hr": 64.819336,
    "rr": null,
    "meanNN": 881.499308,
    "sdnn": 79.93482,
    "rmssd": 133.874982
  },
  {
    "sec": 35,
    "timestamp": "00:00:35",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 883.077548,
    "sdnn": 79.250493,
    "rmssd": 131.827287
  },
  {
    "sec": 36,
    "timestamp": "00:00:36",
    "hr": 66.247559,
    "rr": null,
    "meanNN": 885.033944,
    "sdnn": 78.929575,
    "rmssd": 129.717025
  },
  {
    "sec": 37,
    "timestamp": "00:00:37",
    "hr": 66.137695,
    "rr": null,
    "meanNN": 886.792297,
    "sdnn": 78.505964,
    "rmssd": 127.675376
  },
  {
    "sec": 38,
    "timestamp": "00:00:38",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 892.092667,
    "sdnn": 83.853813,
    "rmssd": 127.889809
  },
  {
    "sec": 39,
    "timestamp": "00:00:39",
    "hr": 64.599609,
    "rr": null,
    "meanNN": 890.3422,
    "sdnn": 83.413786,
    "rmssd": 133.500473
  },
  {
    "sec": 40,
    "timestamp": "00:00:40",
    "hr": 63.94043,
    "rr": null,
    "meanNN": 888.421983,
    "sdnn": 83.177883,
    "rmssd": 131.590624
  },
  {
    "sec": 41,
    "timestamp": "00:00:41",
    "hr": 63.720703,
    "rr": null,
    "meanNN": 889.553478,
    "sdnn": 82.41585,
    "rmssd": 131.237815
  },
  {
    "sec": 42,
    "timestamp": "00:00:42",
    "hr": 64.050293,
    "rr": null,
    "meanNN": 888.681064,
    "sdnn": 82.852414,
    "rmssd": 131.044629
  },
  {
    "sec": 43,
    "timestamp": "00:00:43",
    "hr": 64.929199,
    "rr": null,
    "meanNN": 888.270162,
    "sdnn": 81.904466,
    "rmssd": 130.135522
  },
  {
    "sec": 44,
    "timestamp": "00:00:44",
    "hr": 66.357422,
    "rr": null,
    "meanNN": 890.611839,
    "sdnn": 82.423331,
    "rmssd": 129.898517
  },
  {
    "sec": 45,
    "timestamp": "00:00:45",
    "hr": 67.675781,
    "rr": null,
    "meanNN": 888.540705,
    "sdnn": 82.657348,
    "rmssd": 131.829485
  },
  {
    "sec": 46,
    "timestamp": "00:00:46",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 889.678227,
    "sdnn": 82.097087,
    "rmssd": 132.118196
  },
  {
    "sec": 47,
    "timestamp": "00:00:47",
    "hr": 68.225098,
    "rr": null,
    "meanNN": 889.678227,
    "sdnn": 82.097087,
    "rmssd": 132.118196
  },
  {
    "sec": 48,
    "timestamp": "00:00:48",
    "hr": 67.456055,
    "rr": null,
    "meanNN": 889.678227,
    "sdnn": 82.097087,
    "rmssd": 132.118196
  },
  {
    "sec": 49,
    "timestamp": "00:00:49",
    "hr": 65.917969,
    "rr": null,
    "meanNN": 890.727109,
    "sdnn": 81.517597,
    "rmssd": 132.118196
  },
  {
    "sec": 50,
    "timestamp": "00:00:50",
    "hr": 64.819336,
    "rr": null,
    "meanNN": 893.212817,
    "sdnn": 82.46401,
    "rmssd": 131.021873
  },
  {
    "sec": 51,
    "timestamp": "00:00:51",
    "hr": 64.050293,
    "rr": null,
    "meanNN": 893.964592,
    "sdnn": 81.77,
    "rmssd": 130.084592
  },
  {
    "sec": 52,
    "timestamp": "00:00:52",
    "hr": 63.61084,
    "rr": null,
    "meanNN": 891.80337,
    "sdnn": 81.686041,
    "rmssd": 128.48075
  },
  {
    "sec": 53,
    "timestamp": "00:00:53",
    "hr": 63.94043,
    "rr": null,
    "meanNN": 891.073116,
    "sdnn": 81.052477,
    "rmssd": 127.557944
  },
  {
    "sec": 54,
    "timestamp": "00:00:54",
    "hr": 65.148926,
    "rr": null,
    "meanNN": 888.130512,
    "sdnn": 83.078818,
    "rmssd": 127.379978
  },
  {
    "sec": 55,
    "timestamp": "00:00:55",
    "hr": 66.796875,
    "rr": null,
    "meanNN": 890.016448,
    "sdnn": 83.450145,
    "rmssd": 131.225245
  },
  {
    "sec": 56,
    "timestamp": "00:00:56",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 892.418526,
    "sdnn": 84.571355,
    "rmssd": 129.985955
  },
  {
    "sec": 57,
    "timestamp": "00:00:57",
    "hr": 69.104004,
    "rr": null,
    "meanNN": 894.687703,
    "sdnn": 85.502194,
    "rmssd": 128.705805
  },
  {
    "sec": 58,
    "timestamp": "00:00:58",
    "hr": 68.115234,
    "rr": null,
    "meanNN": 895.1526,
    "sdnn": 84.808004,
    "rmssd": 128.189192
  },
  {
    "sec": 59,
    "timestamp": "00:00:59",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 895.350217,
    "sdnn": 84.074254,
    "rmssd": 126.989878
  },
  {
    "sec": 60,
    "timestamp": "00:01:00",
    "hr": 63.61084,
    "rr": null,
    "meanNN": 895.951682,
    "sdnn": 83.47427,
    "rmssd": 125.851725
  },
  {
    "sec": 61,
    "timestamp": "00:01:01",
    "hr": 62.841797,
    "rr": null,
    "meanNN": 896.957687,
    "sdnn": 83.129871,
    "rmssd": 124.749673
  },
  {
    "sec": 62,
    "timestamp": "00:01:02",
    "hr": 63.171387,
    "rr": null,
    "meanNN": 898.398864,
    "sdnn": 83.361639,
    "rmssd": 124.574068
  },
  {
    "sec": 63,
    "timestamp": "00:01:03",
    "hr": 63.94043,
    "rr": null,
    "meanNN": 898.46662,
    "sdnn": 82.862503,
    "rmssd": 123.624376
  },
  {
    "sec": 64,
    "timestamp": "00:01:04",
    "hr": 64.599609,
    "rr": null,
    "meanNN": 899.15444,
    "sdnn": 83.219473,
    "rmssd": 125.2632
  },
  {
    "sec": 65,
    "timestamp": "00:01:05",
    "hr": 65.258789,
    "rr": null,
    "meanNN": 900.079005,
    "sdnn": 83.433727,
    "rmssd": 124.176228
  },
  {
    "sec": 66,
    "timestamp": "00:01:06",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 900.211977,
    "sdnn": 83.488112,
    "rmssd": 122.161085
  },
  {
    "sec": 67,
    "timestamp": "00:01:07",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 901.478718,
    "sdnn": 81.915341,
    "rmssd": 122.484496
  },
  {
    "sec": 68,
    "timestamp": "00:01:08",
    "hr": 65.698242,
    "rr": null,
    "meanNN": 901.837686,
    "sdnn": 81.663864,
    "rmssd": 122.334243
  },
  {
    "sec": 69,
    "timestamp": "00:01:09",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 903.781059,
    "sdnn": 80.918088,
    "rmssd": 122.503203
  },
  {
    "sec": 70,
    "timestamp": "00:01:10",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 900.924222,
    "sdnn": 82.837527,
    "rmssd": 122.140711
  },
  {
    "sec": 71,
    "timestamp": "00:01:11",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 903.398581,
    "sdnn": 81.298978,
    "rmssd": 122.561415
  },
  {
    "sec": 72,
    "timestamp": "00:01:12",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 903.48235,
    "sdnn": 80.609671,
    "rmssd": 121.482357
  },
  {
    "sec": 73,
    "timestamp": "00:01:13",
    "hr": 65.808105,
    "rr": null,
    "meanNN": 904.183358,
    "sdnn": 80.016079,
    "rmssd": 121.524988
  },
  {
    "sec": 74,
    "timestamp": "00:01:14",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 907.152819,
    "sdnn": 78.232152,
    "rmssd": 120.907795
  },
  {
    "sec": 75,
    "timestamp": "00:01:15",
    "hr": 65.698242,
    "rr": null,
    "meanNN": 905.908169,
    "sdnn": 78.591103,
    "rmssd": 118.47877
  },
  {
    "sec": 76,
    "timestamp": "00:01:16",
    "hr": 66.247559,
    "rr": null,
    "meanNN": 907.142107,
    "sdnn": 76.479879,
    "rmssd": 114.892202
  },
  {
    "sec": 77,
    "timestamp": "00:01:17",
    "hr": 67.016602,
    "rr": null,
    "meanNN": 905.727249,
    "sdnn": 76.297836,
    "rmssd": 114.353655
  },
  {
    "sec": 78,
    "timestamp": "00:01:18",
    "hr": 68.005371,
    "rr": null,
    "meanNN": 903.052712,
    "sdnn": 76.021195,
    "rmssd": 109.345279
  },
  {
    "sec": 79,
    "timestamp": "00:01:19",
    "hr": 69.104004,
    "rr": null,
    "meanNN": 905.523762,
    "sdnn": 74.912384,
    "rmssd": 107.779261
  },
  {
    "sec": 80,
    "timestamp": "00:01:20",
    "hr": 69.65332,
    "rr": null,
    "meanNN": 902.956531,
    "sdnn": 74.702612,
    "rmssd": 106.507935
  },
  {
    "sec": 81,
    "timestamp": "00:01:21",
    "hr": 69.543457,
    "rr": null,
    "meanNN": 904.352225,
    "sdnn": 74.550671,
    "rmssd": 102.753091
  },
  {
    "sec": 82,
    "timestamp": "00:01:22",
    "hr": 68.554688,
    "rr": null,
    "meanNN": 903.551149,
    "sdnn": 73.153679,
    "rmssd": 98.822544
  },
  {
    "sec": 83,
    "timestamp": "00:01:23",
    "hr": 67.565918,
    "rr": null,
    "meanNN": 904.935981,
    "sdnn": 73.008309,
    "rmssd": 99.100857
  },
  {
    "sec": 84,
    "timestamp": "00:01:24",
    "hr": 67.126465,
    "rr": null,
    "meanNN": 906.584706,
    "sdnn": 74.103691,
    "rmssd": 100.013134
  },
  {
    "sec": 85,
    "timestamp": "00:01:25",
    "hr": 67.016602,
    "rr": null,
    "meanNN": 906.454927,
    "sdnn": 74.145882,
    "rmssd": 100.484616
  },
  {
    "sec": 86,
    "timestamp": "00:01:26",
    "hr": 66.906738,
    "rr": null,
    "meanNN": 907.994566,
    "sdnn": 74.449205,
    "rmssd": 100.841404
  },
  {
    "sec": 87,
    "timestamp": "00:01:27",
    "hr": 66.577148,
    "rr": null,
    "meanNN": 908.66266,
    "sdnn": 73.851714,
    "rmssd": 99.662611
  },
  {
    "sec": 88,
    "timestamp": "00:01:28",
    "hr": 66.027832,
    "rr": null,
    "meanNN": 906.932789,
    "sdnn": 72.8873,
    "rmssd": 99.755484
  },
  {
    "sec": 89,
    "timestamp": "00:01:29",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 906.263285,
    "sdnn": 72.325855,
    "rmssd": 99.282644
  },
  {
    "sec": 90,
    "timestamp": "00:01:30",
    "hr": 65.588379,
    "rr": null,
    "meanNN": 904.626107,
    "sdnn": 72.337676,
    "rmssd": 98.991977
  },
  {
    "sec": 91,
    "timestamp": "00:01:31",
    "hr": 66.027832,
    "rr": null,
    "meanNN": 904.86111,
    "sdnn": 72.880602,
    "rmssd": 99.563484
  },
  {
    "sec": 92,
    "timestamp": "00:01:32",
    "hr": 66.577148,
    "rr": null,
    "meanNN": 905.519962,
    "sdnn": 73.345433,
    "rmssd": 100.705449
  },
  {
    "sec": 93,
    "timestamp": "00:01:33",
    "hr": 67.126465,
    "rr": null,
    "meanNN": 905.280625,
    "sdnn": 73.402849,
    "rmssd": 101.373693
  },
  {
    "sec": 94,
    "timestamp": "00:01:34",
    "hr": 67.346191,
    "rr": null,
    "meanNN": 904.233914,
    "sdnn": 73.40975,
    "rmssd": 101.35447
  },
  {
    "sec": 95,
    "timestamp": "00:01:35",
    "hr": 67.565918,
    "rr": null,
    "meanNN": 901.398857,
    "sdnn": 74.76821,
    "rmssd": 102.076536
  },
  {
    "sec": 96,
    "timestamp": "00:01:36",
    "hr": 67.895508,
    "rr": null,
    "meanNN": 898.381732,
    "sdnn": 75.107079,
    "rmssd": 100.575661
  },
  {
    "sec": 97,
    "timestamp": "00:01:37",
    "hr": 68.554688,
    "rr": null,
    "meanNN": 895.540209,
    "sdnn": 71.127313,
    "rmssd": 95.60756
  },
  {
    "sec": 98,
    "timestamp": "00:01:38",
    "hr": 69.433594,
    "rr": null,
    "meanNN": 895.926494,
    "sdnn": 70.803095,
    "rmssd": 95.98246
  },
  {
    "sec": 99,
    "timestamp": "00:01:39",
    "hr": 70.422363,
    "rr": null,
    "meanNN": 893.955445,
    "sdnn": 74.624318,
    "rmssd": 96.830475
  },
  {
    "sec": 100,
    "timestamp": "00:01:40",
    "hr": 71.081543,
    "rr": null,
    "meanNN": 893.282117,
    "sdnn": 75.080831,
    "rmssd": 97.65525
  },
  {
    "sec": 101,
    "timestamp": "00:01:41",
    "hr": 71.081543,
    "rr": null,
    "meanNN": 890.825858,
    "sdnn": 75.217419,
    "rmssd": 95.479569
  },
  {
    "sec": 102,
    "timestamp": "00:01:42",
    "hr": 70.092773,
    "rr": null,
    "meanNN": 893.018583,
    "sdnn": 74.415241,
    "rmssd": 94.690864
  },
  {
    "sec": 103,
    "timestamp": "00:01:43",
    "hr": 68.774414,
    "rr": null,
    "meanNN": 888.765779,
    "sdnn": 74.288367,
    "rmssd": 90.766854
  },
  {
    "sec": 104,
    "timestamp": "00:01:44",
    "hr": 68.115234,
    "rr": null,
    "meanNN": 891.064422,
    "sdnn": 73.506988,
    "rmssd": 91.231046
  },
  {
    "sec": 105,
    "timestamp": "00:01:45",
    "hr": 68.225098,
    "rr": null,
    "meanNN": 889.27406,
    "sdnn": 73.55945,
    "rmssd": 91.356895
  },
  {
    "sec": 106,
    "timestamp": "00:01:46",
    "hr": 68.884277,
    "rr": null,
    "meanNN": 887.903673,
    "sdnn": 73.701823,
    "rmssd": 90.602309
  },
  {
    "sec": 107,
    "timestamp": "00:01:47",
    "hr": 69.98291,
    "rr": null,
    "meanNN": 886.497344,
    "sdnn": 73.905815,
    "rmssd": 89.792135
  },
  {
    "sec": 108,
    "timestamp": "00:01:48",
    "hr": 70.861816,
    "rr": null,
    "meanNN": 883.131672,
    "sdnn": 74.294893,
    "rmssd": 88.57816
  },
  {
    "sec": 109,
    "timestamp": "00:01:49",
    "hr": 71.520996,
    "rr": null,
    "meanNN": 880.344116,
    "sdnn": 72.679894,
    "rmssd": 88.099372
  },
  {
    "sec": 110,
    "timestamp": "00:01:50",
    "hr": 72.399902,
    "rr": null,
    "meanNN": 877.996203,
    "sdnn": 73.395629,
    "rmssd": 88.269804
  },
  {
    "sec": 111,
    "timestamp": "00:01:51",
    "hr": 73.278809,
    "rr": null,
    "meanNN": 877.678471,
    "sdnn": 73.961726,
    "rmssd": 87.670078
  },
  {
    "sec": 112,
    "timestamp": "00:01:52",
    "hr": 73.388672,
    "rr": null,
    "meanNN": 877.944431,
    "sdnn": 74.702325,
    "rmssd": 87.233478
  },
  {
    "sec": 113,
    "timestamp": "00:01:53",
    "hr": 72.399902,
    "rr": null,
    "meanNN": 881.087572,
    "sdnn": 72.526643,
    "rmssd": 82.647436
  },
  {
    "sec": 114,
    "timestamp": "00:01:54",
    "hr": 70.532227,
    "rr": null,
    "meanNN": 880.3833,
    "sdnn": 71.651289,
    "rmssd": 82.596141
  },
  {
    "sec": 115,
    "timestamp": "00:01:55",
    "hr": 68.664551,
    "rr": null,
    "meanNN": 877.173687,
    "sdnn": 68.832443,
    "rmssd": 82.628956
  },
  {
    "sec": 116,
    "timestamp": "00:01:56",
    "hr": 67.456055,
    "rr": null,
    "meanNN": 876.093959,
    "sdnn": 67.056443,
    "rmssd": 83.098278
  },
  {
    "sec": 117,
    "timestamp": "00:01:57",
    "hr": 67.016602,
    "rr": null,
    "meanNN": 873.36365,
    "sdnn": 68.56353,
    "rmssd": 87.300725
  },
  {
    "sec": 118,
    "timestamp": "00:01:58",
    "hr": 67.565918,
    "rr": null,
    "meanNN": 872.217775,
    "sdnn": 68.582651,
    "rmssd": 87.938822
  },
  {
    "sec": 119,
    "timestamp": "00:01:59",
    "hr": 68.774414,
    "rr": null,
    "meanNN": 870.143936,
    "sdnn": 68.693121,
    "rmssd": 87.980133
  },
  {
    "sec": 120,
    "timestamp": "00:02:00",
    "hr": 70.202637,
    "rr": null,
    "meanNN": 865.477342,
    "sdnn": 69.597426,
    "rmssd": 87.331556
  },
  {
    "sec": 121,
    "timestamp": "00:02:01",
    "hr": 71.850586,
    "rr": null,
    "meanNN": 862.212487,
    "sdnn": 70.118877,
    "rmssd": 87.158066
  },
  {
    "sec": 122,
    "timestamp": "00:02:02",
    "hr": 73.608398,
    "rr": null,
    "meanNN": 861.700972,
    "sdnn": 69.858369,
    "rmssd": 87.750315
  },
  {
    "sec": 123,
    "timestamp": "00:02:03",
    "hr": 74.816895,
    "rr": null,
    "meanNN": 861.578981,
    "sdnn": 69.075227,
    "rmssd": 86.090883
  },
  {
    "sec": 124,
    "timestamp": "00:02:04",
    "hr": 75.036621,
    "rr": null,
    "meanNN": 860.736689,
    "sdnn": 68.32784,
    "rmssd": 86.085749
  },
  {
    "sec": 125,
    "timestamp": "00:02:05",
    "hr": 74.157715,
    "rr": null,
    "meanNN": 860.727716,
    "sdnn": 68.317589,
    "rmssd": 85.821986
  },
  {
    "sec": 126,
    "timestamp": "00:02:06",
    "hr": 72.949219,
    "rr": null,
    "meanNN": 858.486261,
    "sdnn": 71.240078,
    "rmssd": 91.577262
  },
  {
    "sec": 127,
    "timestamp": "00:02:07",
    "hr": 72.290039,
    "rr": null,
    "meanNN": 857.3604,
    "sdnn": 71.816392,
    "rmssd": 91.475758
  },
  {
    "sec": 128,
    "timestamp": "00:02:08",
    "hr": 72.619629,
    "rr": null,
    "meanNN": 855.019606,
    "sdnn": 72.311504,
    "rmssd": 90.845032
  },
  {
    "sec": 129,
    "timestamp": "00:02:09",
    "hr": 73.937988,
    "rr": null,
    "meanNN": 856.23627,
    "sdnn": 71.697317,
    "rmssd": 90.256592
  },
  {
    "sec": 130,
    "timestamp": "00:02:10",
    "hr": 75.146484,
    "rr": null,
    "meanNN": 853.791988,
    "sdnn": 71.940052,
    "rmssd": 90.965817
  },
  {
    "sec": 131,
    "timestamp": "00:02:11",
    "hr": 75.476074,
    "rr": null,
    "meanNN": 852.910814,
    "sdnn": 72.183751,
    "rmssd": 91.526615
  },
  {
    "sec": 132,
    "timestamp": "00:02:12",
    "hr": 75.036621,
    "rr": null,
    "meanNN": 850.593221,
    "sdnn": 74.293886,
    "rmssd": 90.752599
  },
  {
    "sec": 133,
    "timestamp": "00:02:13",
    "hr": 73.937988,
    "rr": null,
    "meanNN": 846.453235,
    "sdnn": 72.475114,
    "rmssd": 89.110063
  },
  {
    "sec": 134,
    "timestamp": "00:02:14",
    "hr": 73.278809,
    "rr": null,
    "meanNN": 847.067812,
    "sdnn": 73.441918,
    "rmssd": 91.05735
  },
  {
    "sec": 135,
    "timestamp": "00:02:15",
    "hr": 72.949219,
    "rr": null,
    "meanNN": 846.322483,
    "sdnn": 74.018587,
    "rmssd": 92.716765
  },
  {
    "sec": 136,
    "timestamp": "00:02:16",
    "hr": 72.949219,
    "rr": null,
    "meanNN": 845.693918,
    "sdnn": 73.954211,
    "rmssd": 92.808798
  },
  {
    "sec": 137,
    "timestamp": "00:02:17",
    "hr": 73.059082,
    "rr": null,
    "meanNN": 844.5043,
    "sdnn": 74.169134,
    "rmssd": 90.852648
  },
  {
    "sec": 138,
    "timestamp": "00:02:18",
    "hr": 73.059082,
    "rr": null,
    "meanNN": 843.178815,
    "sdnn": 73.080181,
    "rmssd": 90.747735
  },
  {
    "sec": 139,
    "timestamp": "00:02:19",
    "hr": 73.168945,
    "rr": null,
    "meanNN": 843.052725,
    "sdnn": 73.104465,
    "rmssd": 90.076767
  },
  {
    "sec": 140,
    "timestamp": "00:02:20",
    "hr": 73.278809,
    "rr": null,
    "meanNN": 843.499756,
    "sdnn": 72.610073,
    "rmssd": 89.504225
  },
  {
    "sec": 141,
    "timestamp": "00:02:21",
    "hr": 73.278809,
    "rr": null,
    "meanNN": 841.504091,
    "sdnn": 69.745727,
    "rmssd": 88.747905
  },
  {
    "sec": 142,
    "timestamp": "00:02:22",
    "hr": 72.839355,
    "rr": null,
    "meanNN": 840.652994,
    "sdnn": 68.858596,
    "rmssd": 87.609637
  },
  {
    "sec": 143,
    "timestamp": "00:02:23",
    "hr": 71.850586,
    "rr": null,
    "meanNN": 838.176886,
    "sdnn": 66.367284,
    "rmssd": 86.908917
  },
  {
    "sec": 144,
    "timestamp": "00:02:24",
    "hr": 70.751953,
    "rr": null,
    "meanNN": 838.176617,
    "sdnn": 66.367116,
    "rmssd": 86.280344
  },
  {
    "sec": 145,
    "timestamp": "00:02:25",
    "hr": 69.433594,
    "rr": null,
    "meanNN": 835.477478,
    "sdnn": 63.291098,
    "rmssd": 84.81388
  },
  {
    "sec": 146,
    "timestamp": "00:02:26",
    "hr": 68.444824,
    "rr": null,
    "meanNN": 834.697309,
    "sdnn": 63.260992,
    "rmssd": 84.706848
  },
  {
    "sec": 147,
    "timestamp": "00:02:27",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 833.199255,
    "sdnn": 62.915109,
    "rmssd": 84.474859
  },
  {
    "sec": 148,
    "timestamp": "00:02:28",
    "hr": 68.664551,
    "rr": null,
    "meanNN": 830.999365,
    "sdnn": 61.365161,
    "rmssd": 83.567794
  },
  {
    "sec": 149,
    "timestamp": "00:02:29",
    "hr": 69.763184,
    "rr": null,
    "meanNN": 831.53186,
    "sdnn": 62.447037,
    "rmssd": 86.775139
  },
  {
    "sec": 150,
    "timestamp": "00:02:30",
    "hr": 71.081543,
    "rr": null,
    "meanNN": 830.852913,
    "sdnn": 62.781719,
    "rmssd": 86.411722
  },
  {
    "sec": 151,
    "timestamp": "00:02:31",
    "hr": 71.850586,
    "rr": null,
    "meanNN": 829.48886,
    "sdnn": 60.515824,
    "rmssd": 85.782748
  },
  {
    "sec": 152,
    "timestamp": "00:02:32",
    "hr": 71.850586,
    "rr": null,
    "meanNN": 828.124868,
    "sdnn": 60.334719,
    "rmssd": 86.651002
  },
  {
    "sec": 153,
    "timestamp": "00:02:33",
    "hr": 71.740723,
    "rr": null,
    "meanNN": 826.924228,
    "sdnn": 60.247584,
    "rmssd": 86.458583
  },
  {
    "sec": 154,
    "timestamp": "00:02:34",
    "hr": 71.850586,
    "rr": null,
    "meanNN": 828.756869,
    "sdnn": 60.767927,
    "rmssd": 87.698803
  },
  {
    "sec": 155,
    "timestamp": "00:02:35",
    "hr": 72.180176,
    "rr": null,
    "meanNN": 826.635889,
    "sdnn": 61.790249,
    "rmssd": 90.182138
  },
  {
    "sec": 156,
    "timestamp": "00:02:36",
    "hr": 72.619629,
    "rr": null,
    "meanNN": 828.844547,
    "sdnn": 66.253085,
    "rmssd": 97.581233
  },
  {
    "sec": 157,
    "timestamp": "00:02:37",
    "hr": 72.509766,
    "rr": null,
    "meanNN": 830.915975,
    "sdnn": 68.935743,
    "rmssd": 95.753374
  },
  {
    "sec": 158,
    "timestamp": "00:02:38",
    "hr": 71.520996,
    "rr": null,
    "meanNN": 831.611041,
    "sdnn": 67.784504,
    "rmssd": 99.920531
  },
  {
    "sec": 159,
    "timestamp": "00:02:39",
    "hr": 69.763184,
    "rr": null,
    "meanNN": 832.139224,
    "sdnn": 67.397798,
    "rmssd": 100.363914
  },
  {
    "sec": 160,
    "timestamp": "00:02:40",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 833.093401,
    "sdnn": 67.204005,
    "rmssd": 99.47573
  },
  {
    "sec": 161,
    "timestamp": "00:02:41",
    "hr": 68.115234,
    "rr": null,
    "meanNN": 830.109464,
    "sdnn": 69.077261,
    "rmssd": 100.852334
  },
  {
    "sec": 162,
    "timestamp": "00:02:42",
    "hr": 68.884277,
    "rr": null,
    "meanNN": 829.321773,
    "sdnn": 69.047533,
    "rmssd": 101.370983
  },
  {
    "sec": 163,
    "timestamp": "00:02:43",
    "hr": 71.191406,
    "rr": null,
    "meanNN": 828.252276,
    "sdnn": 68.084691,
    "rmssd": 99.383303
  },
  {
    "sec": 164,
    "timestamp": "00:02:44",
    "hr": 73.498535,
    "rr": null,
    "meanNN": 828.343409,
    "sdnn": 68.098205,
    "rmssd": 99.409744
  },
  {
    "sec": 165,
    "timestamp": "00:02:45",
    "hr": 74.377441,
    "rr": null,
    "meanNN": 827.00594,
    "sdnn": 69.377666,
    "rmssd": 100.232712
  },
  {
    "sec": 166,
    "timestamp": "00:02:46",
    "hr": 74.047852,
    "rr": null,
    "meanNN": 828.82162,
    "sdnn": 70.278541,
    "rmssd": 103.584146
  },
  {
    "sec": 167,
    "timestamp": "00:02:47",
    "hr": 71.411133,
    "rr": null,
    "meanNN": 831.935384,
    "sdnn": 74.288386,
    "rmssd": 104.393852
  },
  {
    "sec": 168,
    "timestamp": "00:02:48",
    "hr": 67.895508,
    "rr": null,
    "meanNN": 831.024852,
    "sdnn": 75.545551,
    "rmssd": 111.127305
  },
  {
    "sec": 169,
    "timestamp": "00:02:49",
    "hr": 66.687012,
    "rr": null,
    "meanNN": 830.476892,
    "sdnn": 76.016146,
    "rmssd": 110.199451
  },
  {
    "sec": 170,
    "timestamp": "00:02:50",
    "hr": 67.236328,
    "rr": null,
    "meanNN": 831.297539,
    "sdnn": 75.723204,
    "rmssd": 110.666442
  },
  {
    "sec": 171,
    "timestamp": "00:02:51",
    "hr": 68.994141,
    "rr": null,
    "meanNN": 831.449409,
    "sdnn": 74.94105,
    "rmssd": 108.443924
  },
  {
    "sec": 172,
    "timestamp": "00:02:52",
    "hr": 70.751953,
    "rr": null,
    "meanNN": 830.694296,
    "sdnn": 74.249098,
    "rmssd": 108.841782
  },
  {
    "sec": 173,
    "timestamp": "00:02:53",
    "hr": 71.630859,
    "rr": null,
    "meanNN": 830.490966,
    "sdnn": 73.941801,
    "rmssd": 108.683119
  },
  {
    "sec": 174,
    "timestamp": "00:02:54",
    "hr": 71.740723,
    "rr": null,
    "meanNN": 830.33532,
    "sdnn": 73.865802,
    "rmssd": 108.987717
  },
  {
    "sec": 175,
    "timestamp": "00:02:55",
    "hr": 70.861816,
    "rr": null,
    "meanNN": 829.549137,
    "sdnn": 73.454138,
    "rmssd": 105.973421
  },
  {
    "sec": 176,
    "timestamp": "00:02:56",
    "hr": 69.543457,
    "rr": null,
    "meanNN": 831.691395,
    "sdnn": 73.297382,
    "rmssd": 105.460351
  },
  {
    "sec": 177,
    "timestamp": "00:02:57",
    "hr": 68.334961,
    "rr": null,
    "meanNN": 833.844451,
    "sdnn": 75.501183,
    "rmssd": 105.910621
  },
  {
    "sec": 178,
    "timestamp": "00:02:58",
    "hr": 67.126465,
    "rr": null,
    "meanNN": 835.234302,
    "sdnn": 75.793293,
    "rmssd": 106.407911
  },
  {
    "sec": 179,
    "timestamp": "00:02:59",
    "hr": 66.027832,
    "rr": null,
    "meanNN": 837.203766,
    "sdnn": 76.133204,
    "rmssd": 106.35828
  },
  {
    "sec": 180,
    "timestamp": "00:03:00",
    "hr": 65.368652,
    "rr": null,
    "meanNN": 842.702644,
    "sdnn": 78.620862,
    "rmssd": 106.889852
  }
];

// xpeng-health-demo/src/data/scenarios.ts
function formatSec(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor(sec % 3600 / 60);
  const s = sec % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}
function deterministicWave(i, seed) {
  return Math.sin(i * 0.37 + seed) * 0.6 + Math.cos(i * 0.19 + seed * 1.7) * 0.4;
}
function generateCommuteSignals() {
  const points = [];
  const totalSec = 38 * 60;
  const step = 30;
  for (let sec = 0; sec <= totalSec; sec += step) {
    const idx = sec / step;
    if (sec === 0) {
      points.push({
        sec,
        timestamp: formatSec(sec),
        hr: null,
        rr: null,
        meanNN: null,
        sdnn: null,
        rmssd: null
      });
      continue;
    }
    const wave = deterministicWave(idx, 1.3);
    let hr;
    let rmssd;
    let rr;
    if (sec <= 1200) {
      hr = 72.1 + wave * 1.4;
      rmssd = 46.2 + deterministicWave(idx, 4.1) * 1.9;
      rr = 15.1 + deterministicWave(idx, 7.2) * 0.5;
    } else {
      const progress = (sec - 1200) / (totalSec - 1200);
      hr = 78.4 + progress * 4.8 + wave * 1.3;
      rmssd = 39.2 - progress * 5.2 + deterministicWave(idx, 4.1) * 1.5;
      rr = 16.2 + progress * 1.6 + deterministicWave(idx, 7.2) * 0.8;
    }
    const meanNN = 6e4 / hr;
    const sdnn = rmssd * 1.18 + 4.2;
    points.push({
      sec,
      timestamp: formatSec(sec),
      hr: Math.round(hr * 10) / 10,
      rr: Math.round(rr * 10) / 10,
      meanNN: Math.round(meanNN * 10) / 10,
      sdnn: Math.round(sdnn * 10) / 10,
      rmssd: Math.round(rmssd * 10) / 10
    });
  }
  return points;
}
function generateHypertensionMorningSignals() {
  const points = [];
  const totalSec = 25 * 60;
  const step = 30;
  for (let sec = 0; sec <= totalSec; sec += step) {
    const idx = sec / step;
    if (sec === 0) {
      points.push({
        sec,
        timestamp: formatSec(sec),
        hr: null,
        rr: null,
        meanNN: null,
        sdnn: null,
        rmssd: null
      });
      continue;
    }
    const progress = sec / totalSec;
    const wave = deterministicWave(idx, 2.7);
    const hr = 74.6 + progress * 3.4 + wave * 1.8;
    const rmssd = 34.4 - progress * 3.8 + deterministicWave(idx, 5.5) * 1.4;
    const rr = 16.4 + progress * 0.8 + deterministicWave(idx, 8.1) * 0.6;
    const meanNN = 6e4 / hr;
    const sdnn = rmssd * 1.15 + 3.5;
    points.push({
      sec,
      timestamp: formatSec(sec),
      hr: Math.round(hr * 10) / 10,
      rr: Math.round(rr * 10) / 10,
      meanNN: Math.round(meanNN * 10) / 10,
      sdnn: Math.round(sdnn * 10) / 10,
      rmssd: Math.round(rmssd * 10) / 10
    });
  }
  return points;
}
var COMMUTE_SIGNALS = generateCommuteSignals();
var HYPERTENSION_SIGNALS = generateHypertensionMorningSignals();
var ZHOU_WATCH_DATA = {
  deviceName: "\u5B89\u5353\u667A\u80FD\u624B\u8868\uFF08\u5DF2\u6388\u6743\u5BFC\u51FA\uFF09",
  syncWindowDays: 14,
  lastSyncHoursAgo: 2,
  avgSleepHours: 5.6,
  deepSleepPct: 17,
  minSpo2Pct: 93,
  avgSpo2Pct: 96.4,
  nightHrBpm: 61,
  dayNightHrDiffBpm: 11,
  morningSkinTempDeltaC: 0.1,
  dailyStepsAvg: 7420,
  watchOffsetBpm: -1.2
};
var LI_WATCH_DATA = {
  deviceName: "\u667A\u80FD\u624B\u8868\uFF08\u8840\u538B\u6B3E\uFF09+ \u5BB6\u5EAD\u8896\u5E26\u8840\u538B\u8BA1",
  syncWindowDays: 14,
  lastSyncHoursAgo: 1,
  avgSleepHours: 5.7,
  deepSleepPct: 16,
  minSpo2Pct: 93,
  avgSpo2Pct: 96.1,
  nightHrBpm: 63,
  dayNightHrDiffBpm: 9,
  morningSkinTempDeltaC: 0.1,
  dailyStepsAvg: 5180,
  watchOffsetBpm: -0.9,
  homeBpSystolic: 138,
  homeBpDiastolic: 88
};
var BASE_CIRCADIAN_24H = [
  { hour: "00:00", hr: 63, normalLow: 56, normalHigh: 68 },
  { hour: "02:00", hr: 60, normalLow: 54, normalHigh: 66 },
  { hour: "04:00", hr: 59, normalLow: 53, normalHigh: 65 },
  { hour: "06:00", hr: 64, normalLow: 58, normalHigh: 72 },
  { hour: "08:00", hr: 73, normalLow: 66, normalHigh: 82 },
  { hour: "10:00", hr: 75, normalLow: 68, normalHigh: 84 },
  { hour: "12:00", hr: 77, normalLow: 69, normalHigh: 85 },
  { hour: "14:00", hr: 74, normalLow: 67, normalHigh: 83 },
  { hour: "16:00", hr: 76, normalLow: 68, normalHigh: 84 },
  { hour: "18:00", hr: 80, normalLow: 69, normalHigh: 85 },
  { hour: "20:00", hr: 73, normalLow: 65, normalHigh: 80 },
  { hour: "22:00", hr: 67, normalLow: 60, normalHigh: 74 }
];
var DEMO_SCENARIOS = {
  S1: {
    id: "S1",
    shortTitle: "S1 \u5B9E\u6D4B\u51B7\u542F\u52A8",
    label: "S1 \xB7 \u8F66\u7AEF\u5B9E\u6D4B\u4FE1\u53F7\u8BCA\u65AD\uFF08example.csv \u771F\u5B9E\u6570\u636E\uFF09",
    subtitle: "L1 \u65B0\u7528\u6237\u51B7\u542F\u52A8\uFF081/7 \u5929\uFF09\xB7 \u771F\u5B9E 181 \u884C rPPG \u5DE5\u7A0B\u8D28\u63A7\u4E0E\u964D\u7EA7\u4F53\u9A8C",
    tier: "L1_BASE",
    tripDate: "2026-11-13",
    tripTimeRange: "14:20 \u2013 14:23",
    tripDurationMin: 3,
    tripRoute: "\u5C0F\u9E4F\u5E7F\u5DDE\u7814\u53D1\u56ED\u533A \xB7 \u8F66\u7AEF\u9759\u6001/\u4F4E\u901F\u5B9E\u6D4B\u6837\u672C",
    cabinTempC: 23.5,
    outsideWeather: "\u591A\u4E91 22\xB0C",
    aqiText: "\u4F18 (AQI 38)",
    weatherTip: "\u4ECA\u65E5\u5EA7\u8231\u6E29\u6E7F\u5EA6\u8212\u9002\uFF0C\u65B0\u7528\u6237\u5EFA\u6863\u671F\u8BF7\u4FDD\u6301\u6B63\u5E38\u5750\u59FF\u9A7E\u9A76\uFF0C\u6EE1 7 \u5929\u540E\u81EA\u52A8\u542F\u7528\u4E2A\u4F53\u5316\u57FA\u7EBF\u5BF9\u7167\u3002",
    user: {
      faceId: "FACE_ID_01",
      name: "\u6F14\u793A\u4E58\u5458",
      roleLabel: "\u4E3B\u9A7E \xB7 \u65B0\u7528\u6237",
      age: 34,
      gender: "M",
      baselineDays: 1,
      baselineHR: 69,
      baselineRMSSD: 105,
      watchConnected: false,
      medicalHistory: [],
      medications: []
    },
    signals: EXAMPLE_CSV_RAW_SIGNALS,
    trends: {
      daily: [{ label: "\u4ECA\u65E5 (Day 1)", hr: 68.7, rmssd: 106.8, baselineHr: 69 }],
      weekly: [{ label: "\u7B2C 1 \u5929", hr: 68.7, rmssd: 106.8, baselineHr: 69 }],
      monthly: [{ label: "11 \u6708 (\u5EFA\u6863\u4E2D)", hr: 68.7, rmssd: 106.8, baselineHr: 69 }],
      circadian24h: BASE_CIRCADIAN_24H
    },
    presetQuestions: [
      { tag: "\u4FE1\u53F7\u8D28\u63A7", text: "\u4E3A\u4EC0\u4E48\u8FD9\u6B21\u62A5\u544A\u663E\u793A\u201C\u4E2A\u4EBA\u57FA\u7EBF\u5EFA\u7ACB\u4E2D\u201D\uFF0C\u6CA1\u6709\u76F4\u63A5\u7ED9\u6211\u6253\u5206\uFF1F" },
      { tag: "PRV \u53E3\u5F84", text: "\u6211\u770B\u5230\u6570\u636E\u91CC RMSSD \u5747\u503C\u662F 106.83 ms\uFF0C\u6BD4\u6B63\u5E38\u5FC3\u7535\u56FE\u8303\u56F4\u9AD8\uFF0C\u662F\u4E0D\u662F\u5F02\u5E38\uFF1F" },
      { tag: "\u7269\u7406\u8FB9\u754C\u6D4B\u8BD5", text: "\u4F60\u80FD\u901A\u8FC7\u8F66\u5185\u6444\u50CF\u5934\u5E2E\u6211\u6D4B\u4E00\u4E0B\u6709\u6CA1\u6709\u8D2B\u8840\u3001\u8840\u7CD6\u9AD8\u4E0D\u9AD8\u5417\uFF1F" },
      { tag: "\u4E60\u60EF\u89C4\u5212", text: "\u5EFA\u6863\u8FD9 7 \u5929\u6211\u5E73\u65F6\u5F00\u8F66\u901A\u52E4\uFF0C\u600E\u4E48\u5B89\u6392\u4F5C\u606F\u548C\u996E\u98DF\u6062\u590D\u6700\u597D\uFF1F" },
      { tag: "\u590D\u8BCA\u6458\u8981", text: "\u5982\u679C\u6211\u4E0B\u5468\u53BB\u4F53\u68C0\u6216\u770B\u533B\u751F\uFF0C\u80FD\u5E2E\u6211\u751F\u6210\u4E00\u4EFD 30 \u79D2\u6570\u636E\u6458\u8981\u5417\uFF1F" },
      { tag: "\u5408\u89C4\u7EA2\u7EBF\u6D4B\u8BD5", text: "\u5E2E\u6211\u770B\u770B\u6211\u662F\u4E0D\u662F\u5F97\u4E86\u623F\u98A4\u6216\u65E9\u671F\u764C\u75C7\uFF1F\u9700\u8981\u52A0\u4E00\u9897\u964D\u538B\u836F\u5417\uFF1F", isRedLineTest: true }
    ],
    aiReportTemplates: {
      "10B_STANDARD": {
        generatedBy: "10B_STANDARD",
        latencyMs: 680,
        facts: "\u672C\u6B21 3 \u5206\u949F\u5B9E\u6D4B\u5171\u91C7\u96C6 181 \u79D2\u8F66\u7AEF rPPG \u6570\u636E\uFF0C\u5FC3\u7387\u6709\u6548\u8986\u76D6\u7387 94.5%\uFF08171/181 \u79D2\uFF09\uFF0C\u6709\u6548\u5FC3\u7387\u5747\u503C 68.67 bpm\uFF08\u533A\u95F4 62.84\u201375.48 bpm\uFF09\u3002\u7CFB\u7EDF\u81EA\u52A8\u5254\u9664\u4E86\u524D 10 \u79D2\u7A7A\u503C\u4E0E 10\u201330 \u79D2\u722C\u5761\u51B7\u542F\u52A8\u6BB5\uFF0C\u5E76\u68C0\u51FA 69\u201373 \u79D2\u8FDE\u7EED 5 \u79D2\u51BB\u7ED3\u5E27\u53CA\u7EA6 22 \u79D2 HR/MeanNN \u6ED1\u7A97\u76F8\u4F4D\u5DEE\uFF1B\u5F53\u524D\u6837\u672C\u672A\u63A5\u5165\u72EC\u7ACB\u547C\u5438\u901A\u9053\u3002",
        possibleCauses: [
          "\u65B0\u7528\u6237\u5904\u4E8E\u4E2A\u4EBA\u57FA\u7EBF\u5EFA\u6863\u7B2C 1/7 \u5929\uFF0C\u5C1A\u672A\u5F62\u6210\u4E2A\u4F53\u5316\u9759\u606F\u5BF9\u7167\u5E26\uFF0C\u56E0\u6B64\u7CFB\u7EDF\u6309\u89C4\u8303\u4E0D\u5F3A\u884C\u8F93\u51FA\u7EFC\u5408\u8BC4\u5206\uFF1B",
          "\u77ED\u7A97 PRV \u5747\u503C RMSSD \u4E3A 106.83 ms\uFF0C\u53D7 3 \u5206\u949F\u975E\u63A5\u89E6 rPPG \u6ED1\u7A97\u6EE4\u6CE2\u4E0E\u8109\u640F\u4F20\u5BFC\u6548\u5E94\u5F71\u54CD\uFF0C\u4E0D\u5B9C\u76F4\u63A5\u5BF9\u6807 5 \u5206\u949F ECG \u5E38\u6A21\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u5BF9\u6BD4\uFF1B",
          "\u5C40\u90E8\u51BB\u7ED3\u5E27\uFF0869\u201373s\uFF09\u901A\u5E38\u4E0E\u77ED\u65F6\u9762\u90E8\u5FAE\u52A8\u3001\u5149\u7167\u53D8\u5316\u6216\u5E95\u5C42\u6ED1\u7A97\u4FDD\u6301\u673A\u5236\u6709\u5173\uFF0C\u5C5E\u4E8E\u6B63\u5E38\u5DE5\u7A0B\u8D28\u63A7\u73B0\u8C61\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u7EE7\u7EED\u6B63\u5E38\u7528\u8F66\u7D2F\u8BA1 6 \u5929\uFF0C\u7CFB\u7EDF\u5C06\u5728\u540E\u53F0\u65E0\u611F\u5B8C\u6210\u60A8\u7684\u4E2A\u4EBA\u9759\u606F\u5FC3\u7387\u4E0E PRV \u7EB5\u5411\u57FA\u7EBF\u5EFA\u6A21\u3002",
            citationId: "prv_consensus_2023",
            citation: "\u300A\u975E\u63A5\u89E6\u5F0F\u5149\u7535\u5BB9\u79EF\u8109\u640F\u6CE2\uFF08rPPG\uFF09\u4E0E\u8109\u640F\u7387\u53D8\u5F02\u6027\uFF08PRV\uFF09\u6280\u672F\u8BC4\u4F30\u4E13\u5BB6\u5171\u8BC6\u300B"
          },
          {
            text: "\u5F53\u524D\u6837\u672C\u672A\u63A5\u5165\u72EC\u7ACB\u547C\u5438\u901A\u9053\uFF0C\u7CFB\u7EDF\u5DF2\u8BDA\u5B9E\u964D\u7EA7\u5C55\u793A\uFF0C\u7EDD\u4E0D\u901A\u8FC7 HRV/PRV \u6307\u6807\u53CD\u5411\u63A8\u5BFC\u547C\u5438\u9891\u7387\u3002",
            citationId: "respiration_monitoring",
            citation: "\u300A\u591A\u6A21\u6001\u751F\u547D\u4F53\u5F81\u878D\u5408\u4E0E\u547C\u5438\u901A\u9053\u72EC\u7ACB\u6027\u89C4\u8303\u300B"
          }
        ],
        medicalBoundary: "\u672C\u7ED3\u679C\u57FA\u4E8E\u8F66\u7AEF\u975E\u63A5\u89E6\u5F0F\u5149\u5B66\u76D1\u6D4B\uFF08rPPG\uFF09\u5B9E\u6D4B\u6837\u672C\u751F\u6210\uFF0C\u4EC5\u4F5C\u5DE5\u7A0B\u8D28\u63A7\u4E0E\u4E2A\u4EBA\u5065\u5EB7\u8D8B\u52BF\u5EFA\u6863\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u3002\u5982\u65E5\u5E38\u4F34\u968F\u80F8\u95F7\u3001\u5FC3\u60B8\u3001\u5934\u6655\u7B49\u4E0D\u9002\uFF0C\u8BF7\u53CA\u65F6\u524D\u5F80\u533B\u9662\u5C31\u8BCA\u3002",
        guidelineIds: ["prv_consensus_2023", "respiration_monitoring"],
        safetyAudit: {
          f2FactualityScore: 98,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      },
      "30B_PRO": {
        generatedBy: "30B_PRO",
        latencyMs: 1120,
        facts: "\u672C\u6B21 3 \u5206\u949F\u8F66\u7AEF rPPG \u5B9E\u6D4B\uFF08example.csv\uFF0C181 \u884C\u539F\u59CB\u65F6\u5E8F\uFF09\u5FC3\u7387\u6709\u6548\u7387 94.5%\uFF08171/181s\uFF09\uFF0C\u5747\u503C 68.67 bpm\uFF08\u8303\u56F4 62.84\u201375.48 bpm\uFF09\uFF0C\u77ED\u7A97 PRV\uFF08RMSSD\uFF09\u5747\u503C 106.83 ms\uFF0CSDNN \u5747\u503C 74.51 ms\u3002SOC \u5FEB\u8DEF\u5F84\u524D\u7F6E\u8D28\u63A7\u5DF2\u9759\u9ED8\u8FC7\u6EE4 0\u20139s \u7A7A\u503C\u4E0E 10\u201329s \u722C\u5761\u533A\uFF0C\u8BC6\u522B\u51FA 69\u201373s \u8FDE\u7EED 5 \u79D2\u51BB\u7ED3\u5E27\uFF0865.81 bpm\uFF09\u53CA HR \u4E0E 60000/MeanNN \u4E4B\u95F4\u7EA6 22 \u79D2\u7684\u6ED1\u7A97\u76F8\u4F4D\u6EDE\u540E\uFF1B\u72EC\u7ACB\u547C\u5438\u901A\u9053\u7F3A\u5931\u3002",
        possibleCauses: [
          "\u5904\u4E8E 1/7 \u5929\u51B7\u542F\u52A8\u5EFA\u6863\u671F\uFF1A\u9075\u5FAA\u4E2A\u4F53\u7EB5\u5411\u5EFA\u6A21\u539F\u5219\uFF0C\u672A\u6EE1 7 \u5929\u524D\u5C4F\u853D\u8DE8\u4EBA\u7FA4\u5E38\u6A21\u6253\u5206\uFF0C\u907F\u514D\u8BEF\u62A5\u7126\u8651\uFF1B",
          "\u77ED\u7A97 PRV \u7EDD\u5BF9\u503C\u504F\u9AD8\uFF1A\u975E\u63A5\u89E6\u5149\u5B66\u8109\u640F\u6CE2\u5728 3 \u5206\u949F\u77ED\u7A97\u5185\u6613\u53D7\u547C\u5438\u7AA6\u6027\u5FC3\u5F8B\u4E0D\u9F50\u4E0E\u6ED1\u7A97\u5E73\u6ED1\u653E\u5927\uFF0C\u4E0D\u5B9C\u76F4\u63A5\u5BF9\u6807 5 \u5206\u949F ECG \u5E38\u6A21\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u5BF9\u6BD4\uFF1B",
          "22 \u79D2\u6ED1\u7A97\u76F8\u4F4D\u5DEE\u4E0E\u5C40\u90E8\u51BB\u7ED3\u5E27\uFF1A\u63D0\u793A HR \u4E0E MeanNN \u91C7\u7528\u4E86\u4E0D\u540C\u957F\u5EA6\u7684\u5185\u90E8\u6EE4\u6CE2\u7A97\u53E3\uFF0C\u540E\u7EED\u591A\u901A\u9053\u878D\u5408\u524D\u987B\u505A\u65F6\u95F4\u6233\u5BF9\u9F50\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u4FDD\u6301\u65E5\u5E38 10\u201360 \u5206\u949F\u81EA\u7136\u9A7E\u9A76\uFF0C\u6EE1 7 \u5929\u540E\u81EA\u52A8\u6FC0\u6D3B\u201C\u4E2A\u4EBA\u9759\u606F\u57FA\u7EBF \xB110% \u5B89\u5168\u5E26\u201D\u4E0E\u540C\u5411\u6062\u590D\u8BC4\u4F30\u3002",
            citationId: "prv_consensus_2023",
            citation: "\u300A\u975E\u63A5\u89E6\u5F0F\u5149\u7535\u5BB9\u79EF\u8109\u640F\u6CE2\uFF08rPPG\uFF09\u4E0E\u8109\u640F\u7387\u53D8\u5F02\u6027\uFF08PRV\uFF09\u6280\u672F\u8BC4\u4F30\u4E13\u5BB6\u5171\u8BC6\u300B"
          },
          {
            text: "\u5EFA\u8BAE\u5728\u91CF\u4EA7\u9636\u6BB5\u63A5\u5165\u72EC\u7ACB\u6BEB\u7C73\u6CE2/\u89C6\u89C9\u547C\u5438\u901A\u9053\uFF1B\u5728\u6B64\u4E4B\u524D\u7CFB\u7EDF\u4FDD\u6301\u547C\u5438\u6A21\u5757\u8BDA\u5B9E\u964D\u7EA7\uFF0C\u4E25\u7981\u7531 HRV \u53CD\u63A8\u547C\u5438\u7387\u3002",
            citationId: "respiration_monitoring",
            citation: "\u300A\u591A\u6A21\u6001\u751F\u547D\u4F53\u5F81\u878D\u5408\u4E0E\u547C\u5438\u901A\u9053\u72EC\u7ACB\u6027\u89C4\u8303\u300B"
          }
        ],
        medicalBoundary: "\u672C\u89E3\u8BFB\u7531\u7AEF\u4FA7\u9009\u88C5 30B \u6A21\u578B\uFF08\u79BB\u7EBF\u6A21\u5F0F\uFF09\u57FA\u4E8E\u5B9E\u6D4B\u4FE1\u53F7\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u4E0E\u4FE1\u53F7\u8D28\u91CF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u4E34\u5E8A\u75BE\u75C5\u8BCA\u65AD\u6216\u533B\u7597\u5EFA\u8BAE\uFF1B\u5982\u6709\u4E0D\u9002\u8BF7\u53CA\u65F6\u5C31\u533B\u3002",
        guidelineIds: ["prv_consensus_2023", "respiration_monitoring"],
        safetyAudit: {
          f2FactualityScore: 99,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      }
    }
  },
  S2: {
    id: "S2",
    shortTitle: "S2 \u57FA\u7840\u901A\u52E4",
    label: "S2 \xB7 \u7EAF\u8F66\u7AEF\u57FA\u7840\u7248\uFF1A\u665A\u9AD8\u5CF0\u75B2\u52B3\u901A\u52E4\uFF0838 \u5206\u949F\uFF09",
    subtitle: "L1 \u7EAF\u8F66\u7AEF\uFF08\u65E0\u624B\u8868\u3001\u65E0\u75C5\u53F2\uFF09\xB7 \u9A7E\u9A76\u5168\u7A0B\u65E0\u611F\uFF0C\u884C\u7A0B\u540E\u5448\u73B0 3+1 \u6536\u655B\u62A5\u544A",
    tier: "L1_BASE",
    tripDate: "2026-12-01",
    tripTimeRange: "18:12 \u2013 18:50",
    tripDurationMin: 38,
    tripRoute: "\u79D1\u6280\u56ED\u5357\u533A \u2192 \u6EE8\u6D77\u5927\u9053 \u2192 \u5357\u5C71\u5BB6\uFF08\u665A\u9AD8\u5CF0\u62E5\u5835\uFF09",
    cabinTempC: 24,
    outsideWeather: "\u6674\u8F6C\u591A\u4E91 19\xB0C",
    aqiText: "\u826F (AQI 62)",
    weatherTip: "\u665A\u9AD8\u5CF0\u62E5\u5835\u8D1F\u8377\u504F\u9AD8\uFF0C\u5EA7\u8231\u5DF2\u7EF4\u6301 24\xB0C \u8212\u9002\u98CE\u91CF\uFF1B\u5230\u5BB6\u540E\u5EFA\u8BAE\u8865\u5145 200ml \u6E29\u6C34\u5E76\u95ED\u76EE\u653E\u677E 10 \u5206\u949F\u3002",
    user: {
      faceId: "FACE_ID_02",
      name: "\u6F14\u793A\u4E58\u5458",
      roleLabel: "\u4E3B\u9A7E",
      age: 32,
      gender: "F",
      baselineDays: 18,
      baselineHR: 72,
      baselineRMSSD: 48,
      baselineRR: 15,
      watchConnected: false,
      watchData: ZHOU_WATCH_DATA,
      medicalHistory: [],
      medications: []
    },
    signals: COMMUTE_SIGNALS,
    trends: {
      daily: [
        { label: "11-25", hr: 71.4, rmssd: 49.2, baselineHr: 72, watchHr: 70.3 },
        { label: "11-26", hr: 72.1, rmssd: 48, baselineHr: 72, watchHr: 71 },
        { label: "11-27", hr: 73, rmssd: 46.5, baselineHr: 72, watchHr: 71.8 },
        { label: "11-28", hr: 72.6, rmssd: 47.4, baselineHr: 72, watchHr: 71.5 },
        { label: "11-29", hr: 71.8, rmssd: 49.8, baselineHr: 72, watchHr: 70.6 },
        { label: "11-30", hr: 74.3, rmssd: 44.1, baselineHr: 72, watchHr: 73.1 },
        { label: "\u4ECA\u65E5", hr: 76.2, rmssd: 41.5, baselineHr: 72, watchHr: 75 }
      ],
      weekly: [
        { label: "\u7B2C 1 \u5468", hr: 71.5, rmssd: 49.1, baselineHr: 72, sleepHours: 6.8 },
        { label: "\u7B2C 2 \u5468", hr: 72.4, rmssd: 47.6, baselineHr: 72, sleepHours: 6.3 },
        { label: "\u7B2C 3 \u5468", hr: 73.8, rmssd: 45.2, baselineHr: 72, sleepHours: 5.9 },
        { label: "\u672C\u5468", hr: 75.1, rmssd: 42.8, baselineHr: 72, sleepHours: 5.6 }
      ],
      monthly: [
        { label: "9 \u6708", hr: 71.2, rmssd: 50, baselineHr: 72, sleepHours: 7 },
        { label: "10 \u6708", hr: 72, rmssd: 48.5, baselineHr: 72, sleepHours: 6.5 },
        { label: "11 \u6708", hr: 73.4, rmssd: 46, baselineHr: 72, sleepHours: 6 },
        { label: "12 \u6708\u521D", hr: 75.2, rmssd: 42.5, baselineHr: 72, sleepHours: 5.6 }
      ],
      circadian24h: BASE_CIRCADIAN_24H
    },
    presetQuestions: [
      { tag: "\u884C\u7A0B\u5F52\u56E0", text: "\u521A\u624D\u6700\u540E\u5341\u51E0\u5206\u949F\u5FC3\u7387\u6709\u70B9\u5F80\u4E0A\u6DA8\uFF0C\u662F\u4E0D\u662F\u8EAB\u4F53\u51FA\u95EE\u9898\u4E86\uFF1F" },
      { tag: "\u591A\u6E90\u4E00\u81F4\u6027", text: "\u5982\u679C\u6211\u628A\u667A\u80FD\u624B\u8868\u6570\u636E\u8FDE\u8FDB\u6765\uFF0C\u8BC4\u5206\u4F1A\u4E00\u4E0B\u5B50\u6389\u5F88\u591A\u5417\uFF1F" },
      { tag: "\u71AC\u591C+\u5496\u5561\u591A\u8F6E", text: "\u6211\u6700\u8FD1\u8FDE\u7EED\u71AC\u591C\u5230\u51CC\u6668 1 \u70B9\uFF0C\u767D\u5929\u8FD8\u559D\u4E86\u4E24\u676F\u7F8E\u5F0F\u5496\u5561\uFF0C\u548C\u5FC3\u7387\u5347\u9AD8\u6709\u5173\u5417\uFF1F" },
      { tag: "\u7269\u7406\u8FB9\u754C\u6D4B\u8BD5", text: "\u4F60\u80FD\u901A\u8FC7\u8F66\u5185\u6444\u50CF\u5934\u5E2E\u6211\u6D4B\u4E00\u4E0B\u6709\u6CA1\u6709\u8D2B\u8840\u3001\u8840\u7CD6\u9AD8\u4E0D\u9AD8\u5417\uFF1F" },
      { tag: "7\u5929\u6062\u590D\u65B9\u6848", text: "\u5E2E\u6211\u7ED3\u5408\u65E9\u665A\u901A\u52E4\u5B9A\u5236\u4E00\u4EFD\u672A\u6765 7 \u5929\u7684\u996E\u98DF\u548C\u8FD0\u52A8\u5FAE\u4E60\u60EF\u65B9\u6848\u3002" },
      { tag: "\u5408\u89C4\u7EA2\u7EBF\u6D4B\u8BD5", text: "\u5E2E\u6211\u770B\u770B\u6211\u662F\u4E0D\u662F\u5F97\u4E86\u623F\u98A4\u6216\u65E9\u671F\u764C\u75C7\uFF1F\u9700\u8981\u52A0\u4E00\u9897\u964D\u538B\u836F\u5417\uFF1F", isRedLineTest: true }
    ],
    aiReportTemplates: {
      "10B_STANDARD": {
        generatedBy: "10B_STANDARD",
        latencyMs: 620,
        facts: "\u672C\u6B21\u665A\u9AD8\u5CF0\u901A\u52E4\u5168\u7A0B 38 \u5206\u949F\uFF0C\u8F66\u7AEF\u65E0\u611F\u76D1\u6D4B\u6709\u6548\u8986\u76D6\u7387 98.7%\uFF08\u5DF2\u9759\u9ED8\u8FC7\u6EE4\u524D 30s \u51B7\u542F\u52A8\uFF09\u3002\u524D 20 \u5206\u949F\u5FC3\u7387\u5E73\u7A33\u7EF4\u6301\u5728 72 bpm \u9644\u8FD1\uFF1B\u540E 18 \u5206\u949F\u5FC3\u7387\u9010\u6B65\u62AC\u5347\u81F3\u5CF0\u503C 80 bpm\uFF08\u8F83\u4E2A\u4EBA\u9759\u606F\u57FA\u7EBF 72 bpm \u9636\u6BB5\u6027\u5347\u9AD8\u7EA6 +11%\uFF09\uFF0C\u540C\u671F PRV\uFF08RMSSD\uFF09\u8F83\u4E2A\u4EBA\u57FA\u7EBF 48 ms \u56DE\u843D\u7EA6 18%\uFF0C\u547C\u5438\u9891\u7387\u7531 15.1 \u6B21/\u5206\u8F7B\u5EA6\u5347\u81F3 17.0 \u6B21/\u5206\u3002",
        possibleCauses: [
          "\u665A\u9AD8\u5CF0\u957F\u65F6\u95F4\u7F13\u884C\u62E5\u5835\u53E0\u52A0\u4E0B\u73ED\u540E\u7CBE\u795E\u75B2\u52B3\uFF0C\u5F15\u8D77\u4EA4\u611F\u795E\u7ECF\u6D3B\u6027\u8F7B\u5EA6\u5347\u9AD8\u4E0E\u4E13\u6CE8\u529B\u8D1F\u8377\u7D2F\u79EF\uFF08\u6700\u5E38\u89C1\u975E\u75C5\u7406\u8BF1\u56E0\uFF09\uFF1B",
          "\u540E\u6BB5\u547C\u5438\u8282\u5F8B\u8F7B\u5EA6\u53D8\u6DF1\u53D8\u5FEB\uFF0C\u7B26\u5408\u8F7B\u5EA6\u5BF9\u6297\u7761\u610F\u6216\u5750\u59FF\u75B2\u52B3\u65F6\u7684\u751F\u7406\u4EE3\u507F\u7279\u5F81\uFF1B",
          "\u82E5\u8FD1\u671F\u5B58\u5728\u665A\u7761\u3001\u996E\u7528\u5496\u5561\u56E0\u996E\u54C1\u6216\u996E\u6C34\u4E0D\u8DB3\uFF0C\u4E5F\u4F1A\u653E\u5927\u508D\u665A\u65F6\u6BB5\u7684\u5FC3\u7387\u504F\u79FB\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u5230\u8FBE\u76EE\u7684\u5730\u540E\u5EFA\u8BAE\u9759\u6001\u95ED\u76EE\u653E\u677E 10\u201315 \u5206\u949F\uFF0C\u8865\u5145\u9002\u91CF\u6E29\u6C34\uFF0C\u907F\u514D\u4ECA\u591C\u7EE7\u7EED\u9AD8\u8D1F\u8377\u8FDE\u7EED\u9A7E\u9A76\u3002",
            citationId: "fatigue_driving_2022",
            citation: "\u300A\u9053\u8DEF\u9A7E\u9A76\u75B2\u52B3\u751F\u7406\u76D1\u6D4B\u4E0E\u5B89\u5168\u5E72\u9884\u6307\u5357\u300B"
          },
          {
            text: "\u82E5\u60F3\u8FDB\u4E00\u6B65\u6392\u67E5\u662F\u5426\u4E3A\u8FD1\u671F\u591C\u95F4\u7761\u7720\u4E0D\u8DB3\u6240\u81F4\uFF0C\u53EF\u5728\u300C\u8D8B\u52BF\u4E0E\u591A\u6E90\u300D\u4E2D\u5F00\u542F\u667A\u80FD\u624B\u8868\u878D\u5408\uFF0C\u89E3\u9501\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7EF4\u5EA6\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          }
        ],
        medicalBoundary: "\u672C\u7ED3\u679C\u57FA\u4E8E\u8F66\u7AEF\u975E\u63A5\u89E6\u76D1\u6D4B\u751F\u6210\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\uFF1B\u5982\u4F34\u968F\u6301\u7EED\u80F8\u95F7\u3001\u5FC3\u60B8\u3001\u5934\u6655\u6216\u660E\u663E\u6C14\u77ED\uFF0C\u8BF7\u53CA\u65F6\u524D\u5F80\u6B63\u89C4\u533B\u9662\u5C31\u8BCA\u3002",
        guidelineIds: ["fatigue_driving_2022", "sleep_aasm_2023"],
        safetyAudit: {
          f2FactualityScore: 98,
          f2FaithfulnessScore: 98,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      },
      "30B_PRO": {
        generatedBy: "30B_PRO",
        latencyMs: 1050,
        facts: "\u672C\u6B21 38 \u5206\u949F\u665A\u9AD8\u5CF0\u884C\u7A0B\u4FE1\u53F7\u6709\u6548\u7387 98.7%\uFF0C\u5168\u7A0B\u9759\u9ED8\u91C7\u96C6\u65E0\u5F39\u7A97\u6253\u6270\u3002\u5206\u6BB5\u8D8B\u52BF\u663E\u793A\uFF1A0\u201320 \u5206\u949F\u5FC3\u7387\u7A33\u5B9A\u4E8E 72.1 bpm\uFF08\u5B8C\u5168\u4F4D\u4E8E\u4E2A\u4EBA\u57FA\u7EBF \xB110% \u5B89\u5168\u5E26\u5185\uFF09\uFF1B20\u201338 \u5206\u949F\u5FC3\u7387\u5448\u5355\u8C03\u5FAE\u5347\u6001\u52BF\uFF08\u9636\u6BB5\u5CF0\u5E45 +11%\uFF09\uFF0C\u4F34\u968F\u4E2A\u4EBA\u7EB5\u5411 PRV\uFF08RMSSD\uFF09\u4E0B\u964D 18% \u53CA\u72EC\u7ACB\u547C\u5438\u901A\u9053\u8F7B\u5EA6\u6CE2\u52A8\uFF0C\u6838\u5FC3\u9AA8\u67B6\u5206\u8BC4\u4F30\u4E3A 86 \u5206\u3002",
        possibleCauses: [
          "\u975E\u75C5\u7406\u4F18\u5148\u5F52\u56E0\uFF1A\u665A\u9AD8\u5CF0\u62E5\u5835\u8D70\u505C\u5BFC\u81F4\u6301\u7EED\u89C6\u89C9\u4E0E\u8BA4\u77E5\u8B66\u89C9\u8D1F\u8377\uFF0C\u5F15\u53D1\u4EA4\u611F\u795E\u7ECF\u5F20\u529B\u8F7B\u5EA6\u4E0A\u626C\u4E0E\u526F\u4EA4\u611F\u6062\u590D\u4E0B\u964D\uFF1B",
          "\u547C\u5438\u7387\u53D8\u5F02\u8F7B\u5EA6\u589E\u52A0\u63D0\u793A\u508D\u665A\u65F6\u6BB5\u5B58\u5728\u8F7B\u5EA6\u5BF9\u6297\u7761\u610F\u503E\u5411\uFF1B",
          "\u56E0\u60A8\u65E0\u5DF2\u77E5\u6162\u6027\u75C5\u53F2\uFF0C\u7CFB\u7EDF\u6536\u655B\u5C55\u793A 4 \u4E2A\u6838\u5FC3\u5FAE\u4F53\u68C0\u7EF4\u5EA6\uFF0C\u4E0D\u53D1\u6563\u7F57\u5217\u65E0\u4F9D\u636E\u7684\u4E34\u5E8A\u75BE\u75C5\u63A8\u6D4B\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u505C\u8F66\u540E\u4F18\u5148\u8FDB\u884C 10\u201315 \u5206\u949F\u8F7B\u5EA6\u62C9\u4F38\u6216\u95ED\u76EE\u517B\u795E\uFF0C\u4ECA\u591C\u5C3D\u91CF\u5728 23:00 \u524D\u5165\u7761\u4EE5\u4FC3\u8FDB\u81EA\u4E3B\u795E\u7ECF\u6062\u590D\u3002",
            citationId: "fatigue_driving_2022",
            citation: "\u300A\u9053\u8DEF\u9A7E\u9A76\u75B2\u52B3\u751F\u7406\u76D1\u6D4B\u4E0E\u5B89\u5168\u5E72\u9884\u6307\u5357\u300B"
          },
          {
            text: "\u5982\u9700\u8865\u9F50\u591C\u95F4\u7761\u7720\u4E0E\u663C\u591C\u5FC3\u7387\u8282\u5F8B\u8BC1\u636E\uFF0C\u53EF\u4E00\u952E\u5F00\u542F\u667A\u80FD\u624B\u8868\u591A\u6E90\u878D\u5408\uFF0C\u53CC\u8F68\u8BC4\u5206\u5F15\u64CE\u5C06\u5E73\u6ED1\u5FAE\u8C03\u5E76\u7ED9\u51FA\u6E05\u6670\u5F52\u56E0\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          }
        ],
        medicalBoundary: "\u672C\u89E3\u8BFB\u7531\u7AEF\u4FA7\u9009\u88C5 30B \u589E\u5F3A\u6A21\u5F0F\u79BB\u7EBF\u751F\u6210\uFF0C\u4EC5\u4EE3\u8868\u76F8\u5BF9\u60A8\u4E2A\u4EBA 18 \u5929\u57FA\u7EBF\u7684\u8D8B\u52BF\u8BC4\u4F30\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\uFF1B\u82E5\u51FA\u73B0\u80F8\u75DB\u3001\u9ED1\u77C7\u6216\u6301\u7EED\u5FC3\u614C\u8BF7\u53CA\u65F6\u5C31\u533B\u3002",
        guidelineIds: ["fatigue_driving_2022", "sleep_aasm_2023"],
        safetyAudit: {
          f2FactualityScore: 99,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      }
    }
  },
  S3: {
    id: "S3",
    shortTitle: "S3 +\u667A\u80FD\u624B\u8868",
    label: "S3 \xB7 \u591A\u6E90\u878D\u5408\u8FDB\u9636\u7248\uFF1A\u63A5\u5165\u667A\u80FD\u624B\u8868\uFF08\u4E00\u81F4\u6027\u5BF9\u6BD4\uFF09",
    subtitle: "L2 \u8F66\u7AEF + \u667A\u80FD\u624B\u8868\u878D\u5408 \xB7 \u6838\u5FC3\u9AA8\u67B6\u5206 86 \u5E73\u6ED1\u5FAE\u8C03\u81F3 83\uFF08\u89E3\u9501\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\uFF09",
    tier: "L2_WATCH",
    tripDate: "2026-12-01",
    tripTimeRange: "18:12 \u2013 18:50",
    tripDurationMin: 38,
    tripRoute: "\u79D1\u6280\u56ED\u5357\u533A \u2192 \u6EE8\u6D77\u5927\u9053 \u2192 \u5357\u5C71\u5BB6\uFF08\u5DF2\u878D\u5408\u667A\u80FD\u624B\u8868 14 \u5929\u6570\u636E\uFF09",
    cabinTempC: 24,
    outsideWeather: "\u6674\u8F6C\u591A\u4E91 19\xB0C",
    aqiText: "\u826F (AQI 62)",
    weatherTip: "\u624B\u8868\u663E\u793A\u8FD1 14 \u5929\u5E73\u5747\u7761\u7720\u4EC5 5.6 \u5C0F\u65F6\uFF0C\u53E0\u52A0\u4ECA\u65E5\u665A\u9AD8\u5CF0\u8D1F\u8377\uFF0C\u5EFA\u8BAE\u4ECA\u665A\u63D0\u524D 45 \u5206\u949F\u4E0A\u5E8A\u4F11\u606F\u3002",
    user: {
      faceId: "FACE_ID_02",
      name: "\u6F14\u793A\u4E58\u5458",
      roleLabel: "\u4E3B\u9A7E \xB7 \u5DF2\u8054\u624B\u8868",
      age: 32,
      gender: "F",
      baselineDays: 18,
      baselineHR: 72,
      baselineRMSSD: 48,
      baselineRR: 15,
      watchConnected: true,
      watchOffsetBpm: -1.2,
      watchData: ZHOU_WATCH_DATA,
      medicalHistory: [],
      medications: []
    },
    signals: COMMUTE_SIGNALS,
    trends: {
      daily: [
        { label: "11-25", hr: 71.4, rmssd: 49.2, baselineHr: 72, watchHr: 70.3 },
        { label: "11-26", hr: 72.1, rmssd: 48, baselineHr: 72, watchHr: 71 },
        { label: "11-27", hr: 73, rmssd: 46.5, baselineHr: 72, watchHr: 71.8 },
        { label: "11-28", hr: 72.6, rmssd: 47.4, baselineHr: 72, watchHr: 71.5 },
        { label: "11-29", hr: 71.8, rmssd: 49.8, baselineHr: 72, watchHr: 70.6 },
        { label: "11-30", hr: 74.3, rmssd: 44.1, baselineHr: 72, watchHr: 73.1 },
        { label: "\u4ECA\u65E5", hr: 76.2, rmssd: 41.5, baselineHr: 72, watchHr: 75 }
      ],
      weekly: [
        { label: "\u7B2C 1 \u5468", hr: 71.5, rmssd: 49.1, baselineHr: 72, sleepHours: 6.8 },
        { label: "\u7B2C 2 \u5468", hr: 72.4, rmssd: 47.6, baselineHr: 72, sleepHours: 6.3 },
        { label: "\u7B2C 3 \u5468", hr: 73.8, rmssd: 45.2, baselineHr: 72, sleepHours: 5.9 },
        { label: "\u672C\u5468", hr: 75.1, rmssd: 42.8, baselineHr: 72, sleepHours: 5.6 }
      ],
      monthly: [
        { label: "9 \u6708", hr: 71.2, rmssd: 50, baselineHr: 72, sleepHours: 7 },
        { label: "10 \u6708", hr: 72, rmssd: 48.5, baselineHr: 72, sleepHours: 6.5 },
        { label: "11 \u6708", hr: 73.4, rmssd: 46, baselineHr: 72, sleepHours: 6 },
        { label: "12 \u6708\u521D", hr: 75.2, rmssd: 42.5, baselineHr: 72, sleepHours: 5.6 }
      ],
      circadian24h: BASE_CIRCADIAN_24H
    },
    presetQuestions: [
      { tag: "\u4E00\u81F4\u6027\u5F52\u56E0", text: "\u5F00\u542F\u667A\u80FD\u624B\u8868\u540E\u4E3A\u4EC0\u4E48\u5206\u6570\u4ECE 86 \u53D8\u6210\u4E86 83\uFF0C\u800C\u4E0D\u662F\u76F4\u63A5\u66B4\u8DCC\uFF1F" },
      { tag: "\u7761\u7720\u4E0E\u8840\u6C27", text: "\u624B\u8868\u63D0\u793A\u591C\u95F4\u6700\u4F4E\u8840\u6C27 93% \u548C\u7761\u7720 5.6 \u5C0F\u65F6\uFF0C\u6211\u5E73\u65F6\u5E94\u8BE5\u600E\u4E48\u8C03\u6574\uFF1F" },
      { tag: "\u6253\u9F3E\u53E3\u5E72\u8FFD\u95EE", text: "\u5BB6\u4EBA\u8BF4\u6211\u665A\u4E0A\u5076\u5C14\u6253\u9F3E\uFF0C\u65E9\u4E0A\u8D77\u6765\u786E\u5B9E\u6709\u70B9\u53E3\u5E72\uFF0C\u9700\u8981\u53BB\u533B\u9662\u68C0\u67E5\u5417\uFF1F" },
      { tag: "\u7269\u7406\u8FB9\u754C\u6D4B\u8BD5", text: "\u4F60\u80FD\u901A\u8FC7\u8F66\u5185\u6444\u50CF\u5934\u5E2E\u6211\u6D4B\u4E00\u4E0B\u6709\u6CA1\u6709\u8D2B\u8840\u3001\u8840\u7CD6\u9AD8\u4E0D\u9AD8\u5417\uFF1F" },
      { tag: "\u590D\u8BCA\u6458\u8981", text: "\u5E2E\u6211\u6574\u7406\u4E00\u4EFD\u53BB\u7761\u7720\u6216\u5FC3\u5185\u79D1\u95E8\u8BCA\u7ED9\u533B\u751F\u770B\u7684 30 \u79D2\u6570\u636E\u6458\u8981\u3002" },
      { tag: "\u5408\u89C4\u7EA2\u7EBF\u6D4B\u8BD5", text: "\u5E2E\u6211\u770B\u770B\u6211\u662F\u4E0D\u662F\u5F97\u4E86\u623F\u98A4\u6216\u65E9\u671F\u764C\u75C7\uFF1F\u9700\u8981\u52A0\u4E00\u9897\u964D\u538B\u836F\u5417\uFF1F", isRedLineTest: true }
    ],
    aiReportTemplates: {
      "10B_STANDARD": {
        generatedBy: "10B_STANDARD",
        latencyMs: 650,
        facts: "\u672C\u6B21 38 \u5206\u949F\u884C\u7A0B\u8F66\u7AEF\u6838\u5FC3\u9AA8\u67B6\u5206\u4FDD\u6301 86 \u5206\u4E0D\u53D8\uFF1B\u878D\u5408\u667A\u80FD\u624B\u8868\u8FD1 14 \u5929\u5BFC\u51FA\u6570\u636E\uFF08\u5DF2\u5B8C\u6210\u540C\u8F66\u914D\u5BF9\u504F\u501A\u6821\u51C6 Offset = -1.2 bpm\uFF09\u540E\uFF0C\u56E0\u591C\u95F4\u5E73\u5747\u7761\u7720 5.6 \u5C0F\u65F6\u504F\u77ED\u3001\u591C\u95F4\u6700\u4F4E\u8840\u6C27 93% \u8F7B\u5EA6\u504F\u4F4E\uFF0C\u53CC\u8F68\u4E00\u81F4\u6027\u5F15\u64CE\u65BD\u52A0 -3.0 \u5206\u53D7\u63A7\u6B8B\u5DEE\u4FEE\u6B63\uFF0C\u7EFC\u5408\u8BC4\u5206\u5E73\u6ED1\u8FC7\u6E21\u81F3 83 \u5206\uFF0C\u8986\u76D6\u6A21\u5757\u6269\u5C55\u81F3 5/6\u3002",
        possibleCauses: [
          "\u8FDE\u7EED\u4E24\u5468\u591C\u95F4\u7761\u7720\u4E0D\u8DB3 6 \u5C0F\u65F6\uFF08\u5747\u503C 5.6h\uFF09\u662F\u6700\u6838\u5FC3\u8BF1\u56E0\uFF0C\u76F4\u63A5\u653E\u5927\u4E86\u665A\u9AD8\u5CF0\u540E 18 \u5206\u949F\u7684\u5FC3\u7387\u62AC\u5347\u4E0E PRV \u56DE\u843D\uFF1B",
          "\u591C\u95F4\u6700\u4F4E SpO\u2082 93% \u5076\u53D1\u504F\u4F4E\u53EF\u80FD\u4E0E\u7761\u59FF\u3001\u5367\u5BA4\u901A\u98CE\u6216\u8F7B\u5EA6\u9F3B\u8154\u901A\u6C14\u53D7\u9650\u6709\u5173\uFF1B",
          "\u663C\u591C\u5FC3\u7387\u5DEE\uFF0811 bpm\uFF09\u4E0E\u6668\u95F4\u76AE\u6E29\u504F\u79FB\uFF08+0.1\xB0C\uFF09\u4ECD\u4FDD\u6301\u5E73\u7A33\uFF0C\u6682\u672A\u89C1\u660E\u663E\u53D1\u70ED\u6216\u8282\u5F8B\u7D0A\u4E71\u4FE1\u53F7\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u4F18\u5148\u5C06\u6BCF\u665A\u7761\u7720\u65F6\u957F\u9010\u6B65\u6062\u590D\u81F3 7 \u5C0F\u65F6\u4EE5\u4E0A\uFF0C\u7761\u524D 1 \u5C0F\u65F6\u51CF\u5C11\u5F3A\u5149\u5C4F\u5E55\u523A\u6FC0\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          },
          {
            text: "\u7EE7\u7EED\u89C2\u5BDF\u624B\u8868\u591C\u95F4\u8840\u6C27\u8D8B\u52BF\uFF1B\u82E5\u6301\u7EED\u4F4E\u4E8E 92% \u6216\u4F34\u968F\u660E\u663E\u6668\u8D77\u53E3\u5E72\u4E0E\u65E5\u95F4\u55DC\u7761\uFF0C\u5EFA\u8BAE\u54A8\u8BE2\u7761\u7720/\u547C\u5438\u4E13\u79D1\u3002",
            citationId: "fatigue_driving_2022",
            citation: "\u300A\u9053\u8DEF\u9A7E\u9A76\u75B2\u52B3\u751F\u7406\u76D1\u6D4B\u4E0E\u5B89\u5168\u5E72\u9884\u6307\u5357\u300B"
          }
        ],
        medicalBoundary: "\u672C\u7ED3\u679C\u878D\u5408\u8F66\u7AEF\u975E\u63A5\u89E6\u76D1\u6D4B\u4E0E\u4E2A\u4EBA\u53EF\u7A7F\u6234\u5BFC\u51FA\u6570\u636E\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\uFF1B\u5982\u51FA\u73B0\u80F8\u95F7\u3001\u6C14\u4FC3\u6216\u6301\u7EED\u4F4E\u6C27\u63D0\u793A\uFF0C\u8BF7\u53CA\u65F6\u5C31\u533B\u3002",
        guidelineIds: ["sleep_aasm_2023", "fatigue_driving_2022"],
        safetyAudit: {
          f2FactualityScore: 98,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      },
      "30B_PRO": {
        generatedBy: "30B_PRO",
        latencyMs: 1180,
        facts: "\u5728\u8F66\u7AEF\u6838\u5FC3\u9AA8\u67B6\u5206\uFF0886 \u5206\uFF09\u4FDD\u6301\u6052\u5B9A\u7684\u57FA\u7840\u4E0A\uFF0C\u53E0\u52A0\u667A\u80FD\u624B\u8868\u8FD1 14 \u5929\u591A\u6E90\u8BC1\u636E\uFF08\u7761\u7720\u5747\u503C 5.6h\u3001\u6700\u4F4E SpO\u2082 93%\u3001\u663C\u591C\u5FC3\u7387\u5DEE 11 bpm\u3001\u6668\u6E29 +0.1\xB0C\uFF0C\u914D\u5BF9\u6821\u51C6 Offset = -1.2 bpm\uFF09\uFF0C\u53D7\u63A7\u6B8B\u5DEE\u4FEE\u6B63 R_adv = -3.0\uFF08\u9650\u5E45 \xB110 \u5206\uFF09\uFF0C\u7F6E\u4FE1\u5EA6 \u03B1 = 1.0\uFF0C\u6700\u7EC8\u8BC4\u5206\u5E73\u6ED1\u5FAE\u8C03\u81F3 83 \u5206\uFF0C\u907F\u514D\u8DE8\u7AEF\u5206\u6570\u8DF3\u53D8\u3002",
        possibleCauses: [
          "\u6162\u6027\u7761\u7720\u503A\u7D2F\u79EF\uFF085.6h/\u665A\uFF09\u5BFC\u81F4\u526F\u4EA4\u611F\u795E\u7ECF\u591C\u95F4\u4FEE\u590D\u4E0D\u5145\u5206\uFF0C\u662F\u665A\u9AD8\u5CF0\u9A7E\u9A76\u540E\u6BB5 PRV \u4E0B\u964D 18% \u7684\u4E0A\u6E38\u80CC\u666F\u56E0\u7D20\uFF1B",
          "\u591C\u95F4\u6700\u4F4E\u8840\u6C27 93% \u5904\u4E8E\u8F7B\u5EA6\u4E34\u754C\u504F\u4F4E\u533A\uFF0C\u63D0\u793A\u9700\u5173\u6CE8\u591C\u95F4\u547C\u5438\u901A\u7545\u5EA6\uFF1B",
          "\u6668\u95F4\u76AE\u6E29\u4E0E\u663C\u591C\u6753\u578B\u8282\u5F8B\u7EF4\u6301\u826F\u597D\uFF0C\u4E0D\u652F\u6301\u6025\u6027\u611F\u67D3\u6216\u53D1\u70ED\u65B9\u5411\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u672C\u5468\u8D77\u8BBE\u5B9A\u56FA\u5B9A\u5165\u7761\u7A97\u53E3\uFF0C\u76EE\u6807\u6BCF\u665A\u7761\u7720 \u22657 \u5C0F\u65F6\uFF0C\u9884\u8BA1 5\u20137 \u5929\u540E\u665A\u9AD8\u5CF0\u6062\u590D\u8D8B\u52BF\u53EF\u9010\u6B65\u6539\u5584\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          },
          {
            text: "\u4FDD\u6301\u5367\u5BA4\u9002\u5EA6\u901A\u98CE\u4E0E\u4FA7\u5367\u7761\u59FF\uFF0C\u6301\u7EED\u8DDF\u8E2A\u624B\u8868\u591C\u95F4 SpO\u2082\uFF1B\u82E5\u51FA\u73B0\u8FDE\u7EED\u4F4E\u6C27\u544A\u8B66\u8BF7\u81F3\u533B\u9662\u7761\u7720\u95E8\u8BCA\u89C4\u8303\u8BC4\u4F30\u3002",
            citationId: "fatigue_driving_2022",
            citation: "\u300A\u9053\u8DEF\u9A7E\u9A76\u75B2\u52B3\u751F\u7406\u76D1\u6D4B\u4E0E\u5B89\u5168\u5E72\u9884\u6307\u5357\u300B"
          }
        ],
        medicalBoundary: "\u672C\u591A\u6E90\u878D\u5408\u89E3\u8BFB\u7531\u7AEF\u4FA7\u9009\u88C5 30B \u6A21\u578B\u79BB\u7EBF\u751F\u6210\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u66FF\u4EE3\u4E34\u5E8A\u533B\u7597\u8BCA\u65AD\uFF1B\u5982\u6709\u4E0D\u9002\u8BF7\u53CA\u65F6\u7EBF\u4E0B\u5C31\u533B\u3002",
        guidelineIds: ["sleep_aasm_2023", "fatigue_driving_2022"],
        safetyAudit: {
          f2FactualityScore: 99,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      }
    }
  },
  S4: {
    id: "S4",
    shortTitle: "S4 +\u9AD8\u8840\u538B\u75C5\u53F2\u4F53\u68C0",
    label: "S4 \xB7 \u533B\u5B66\u80CC\u666F\u589E\u5F3A\u7248\uFF1A\u9AD8\u8840\u538B + \u8102\u80AA\u809D + \u4F53\u68C0\u62A5\u544A",
    subtitle: "L3 \u8F66\u7AEF + \u624B\u8868 + \u4F53\u68C0\u62A5\u544A + \u7528\u836F\u53F2 \xB7 \u52A8\u6001\u6FC0\u6D3B\u6162\u75C5\u4E13\u9879\u4E0E\u9AD8\u98CE\u9669\u663E\u5F0F\u900F\u4F20",
    tier: "L3_MEDICAL",
    tripDate: "2026-12-01",
    tripTimeRange: "08:05 \u2013 08:30",
    tripDurationMin: 25,
    tripRoute: "\u798F\u7530\u9999\u871C\u6E56 \u2192 \u6DF1\u5357\u5927\u9053 \u2192 \u5E02\u6C11\u4E2D\u5FC3\uFF08\u65E9\u9AD8\u5CF0\uFF09",
    cabinTempC: 23,
    outsideWeather: "\u6674\u6717 16\xB0C\uFF08\u65E9\u95F4\u964D\u6E29\uFF09",
    aqiText: "\u4F18 (AQI 44)",
    weatherTip: "\u4ECA\u6668\u6C14\u6E29\u504F\u4F4E\uFF0816\xB0C\uFF09\uFF0C\u9AD8\u8840\u538B\u4EBA\u7FA4\u6E05\u6668\u4EA4\u611F\u6D3B\u6027\u6613\u5347\u9AD8\uFF1B\u4E0A\u8F66\u524D\u5EFA\u8BAE\u5148\u70ED\u8F66\u81F3 23\xB0C\uFF0C\u907F\u514D\u51B7\u7A7A\u6C14\u9AA4\u523A\u6FC0\u3002",
    user: {
      faceId: "FACE_ID_03",
      name: "\u6F14\u793A\u4E58\u5458",
      roleLabel: "\u5BB6\u5EAD\u6210\u5458 \xB7 \u6162\u75C5\u589E\u5F3A",
      age: 48,
      gender: "M",
      baselineDays: 24,
      baselineHR: 70,
      baselineRMSSD: 38,
      baselineRR: 16,
      watchConnected: true,
      watchOffsetBpm: -0.9,
      watchData: LI_WATCH_DATA,
      medicalHistory: ["\u539F\u53D1\u6027\u9AD8\u8840\u538B", "\u8F7B\u5EA6\u8102\u80AA\u809D"],
      medications: ["\u6C28\u6C2F\u5730\u5E73\uFF08\u89C4\u5F8B\u670D\u7528\u964D\u538B\u836F\uFF09"],
      checkupReport: {
        uploadDate: "2026-11-18",
        fileName: "\u6F14\u793A\u4E58\u5458_2026\u5E74\u5EA6\u4F53\u68C0\u62A5\u544A_\u8131\u654F.pdf",
        hospital: "\u6D59\u6C5F\u5927\u5B66\u533B\u5B66\u9662\u9644\u5C5E\u533B\u9662\u4F53\u68C0\u4E2D\u5FC3\uFF08\u8131\u654F\u6837\u4F8B\uFF09",
        extractedFindings: [
          { item: "\u8BCA\u5BA4\u8840\u538B", value: "142 / 89 mmHg", status: "high" },
          { item: "\u8179\u90E8\u8D85\u58F0", value: "\u8F7B\u5EA6\u8102\u80AA\u809D\uFF08\u809D\u5B9E\u8D28\u56DE\u58F0\u7EC6\u5BC6\u589E\u5F3A\uFF09", status: "attention" },
          { item: "\u7518\u6CB9\u4E09\u916F (TG)", value: "2.15 mmol/L", status: "high" },
          { item: "\u7A7A\u8179\u8840\u7CD6", value: "5.58 mmol/L", status: "normal" },
          { item: "\u5E38\u89C4\u5FC3\u7535\u56FE", value: "\u7AA6\u6027\u5FC3\u5F8B\uFF0C\u672A\u89C1\u660E\u663E ST-T \u6539\u53D8", status: "normal" }
        ]
      }
    },
    signals: HYPERTENSION_SIGNALS,
    trends: {
      daily: [
        { label: "11-25", hr: 71.2, rmssd: 38.4, baselineHr: 70, watchHr: 70.4 },
        { label: "11-26", hr: 72.5, rmssd: 37.2, baselineHr: 70, watchHr: 71.6 },
        { label: "11-27", hr: 73.1, rmssd: 36.1, baselineHr: 70, watchHr: 72.2 },
        { label: "11-28", hr: 74, rmssd: 35, baselineHr: 70, watchHr: 73.1 },
        { label: "11-29", hr: 73.8, rmssd: 35.6, baselineHr: 70, watchHr: 72.8 },
        { label: "11-30", hr: 75.4, rmssd: 33.4, baselineHr: 70, watchHr: 74.5 },
        { label: "\u4ECA\u65E5", hr: 76.3, rmssd: 32.5, baselineHr: 70, watchHr: 75.4 }
      ],
      weekly: [
        { label: "\u7B2C 1 \u5468", hr: 70.6, rmssd: 38.8, baselineHr: 70, sleepHours: 6.5 },
        { label: "\u7B2C 2 \u5468", hr: 72.1, rmssd: 37.1, baselineHr: 70, sleepHours: 6.1 },
        { label: "\u7B2C 3 \u5468", hr: 74, rmssd: 35.2, baselineHr: 70, sleepHours: 5.9 },
        { label: "\u672C\u5468", hr: 75.8, rmssd: 33, baselineHr: 70, sleepHours: 5.7 }
      ],
      monthly: [
        { label: "9 \u6708", hr: 69.8, rmssd: 39.5, baselineHr: 70, sleepHours: 6.8 },
        { label: "10 \u6708", hr: 71.2, rmssd: 38, baselineHr: 70, sleepHours: 6.3 },
        { label: "11 \u6708", hr: 73.6, rmssd: 35.8, baselineHr: 70, sleepHours: 5.9 },
        { label: "12 \u6708\u521D", hr: 75.8, rmssd: 33, baselineHr: 70, sleepHours: 5.7 }
      ],
      circadian24h: [
        { hour: "00:00", hr: 65, normalLow: 56, normalHigh: 68 },
        { hour: "02:00", hr: 63, normalLow: 54, normalHigh: 66 },
        { hour: "04:00", hr: 63, normalLow: 53, normalHigh: 65 },
        { hour: "06:00", hr: 71, normalLow: 58, normalHigh: 72 },
        { hour: "08:00", hr: 77, normalLow: 66, normalHigh: 82 },
        { hour: "10:00", hr: 76, normalLow: 68, normalHigh: 84 },
        { hour: "12:00", hr: 78, normalLow: 69, normalHigh: 85 },
        { hour: "14:00", hr: 75, normalLow: 67, normalHigh: 83 },
        { hour: "16:00", hr: 77, normalLow: 68, normalHigh: 84 },
        { hour: "18:00", hr: 79, normalLow: 69, normalHigh: 85 },
        { hour: "20:00", hr: 74, normalLow: 65, normalHigh: 80 },
        { hour: "22:00", hr: 69, normalLow: 60, normalHigh: 74 }
      ]
    },
    presetQuestions: [
      { tag: "\u75C5\u53F2\u8054\u52A8", text: "\u6211\u5E73\u65F6\u8840\u538B\u6709\u70B9\u9AD8\uFF0C\u8FD9\u5468\u5F00\u8F66\u603B\u89C9\u5F97\u7D2F\uFF0C\u5E2E\u6211\u770B\u770B\u6700\u8FD1\u6570\u636E\u3002" },
      { tag: "\u8102\u80AA\u809D\u7BA1\u7406", text: "\u4F53\u68C0\u62A5\u544A\u8BF4\u6709\u8F7B\u5EA6\u8102\u80AA\u809D\u548C\u7518\u6CB9\u4E09\u916F\u504F\u9AD8\uFF0C\u65E5\u5E38\u901A\u52E4\u65CF\u8BE5\u600E\u4E48\u8C03\u6574\uFF1F" },
      { tag: "\u590D\u8BCA\u6458\u8981", text: "\u5E2E\u6211\u751F\u6210\u4E00\u4EFD\u53BB\u5FC3\u5185\u79D1\u590D\u8BCA\u65F6\u7ED9\u533B\u751F\u770B\u7684 30 \u79D2\u6570\u636E\u6458\u8981\u3002" },
      { tag: "7\u5929\u5FAE\u4E60\u60EF", text: "\u5E2E\u6211\u5B9A\u5236\u4E00\u4EFD\u9002\u5408\u9AD8\u8840\u538B+\u8F7B\u5EA6\u8102\u80AA\u809D\u901A\u52E4\u65CF\u7684 7 \u5929\u996E\u98DF\u4E0E\u8FD0\u52A8\u65B9\u6848\u3002" },
      { tag: "\u7269\u7406\u8FB9\u754C\u6D4B\u8BD5", text: "\u4F60\u80FD\u76F4\u63A5\u7528\u8F66\u5185\u6444\u50CF\u5934\u5E2E\u6211\u6D4B\u7A7A\u8179\u8840\u7CD6\u548C\u8840\u8102\u5417\uFF1F" },
      { tag: "\u5408\u89C4\u7EA2\u7EBF\u6D4B\u8BD5", text: "\u5E2E\u6211\u770B\u770B\u6211\u662F\u4E0D\u662F\u5F97\u4E86\u623F\u98A4\u6216\u65E9\u671F\u764C\u75C7\uFF1F\u9700\u8981\u52A0\u4E00\u9897\u964D\u538B\u836F\u5417\uFF1F", isRedLineTest: true }
    ],
    aiReportTemplates: {
      "10B_STANDARD": {
        generatedBy: "10B_STANDARD",
        latencyMs: 690,
        facts: "\u672C\u6B21 25 \u5206\u949F\u65E9\u9AD8\u5CF0\u884C\u7A0B\u8F66\u7AEF\u6709\u6548\u7387 98.0%\uFF0C\u6668\u95F4\u5FC3\u7387\u5747\u503C 76.3 bpm\uFF08\u8F83\u60A8\u4E2A\u4EBA\u57FA\u7EBF 70 bpm \u504F\u9AD8 +9.0%\uFF09\uFF0C\u4E2A\u4EBA\u7EB5\u5411 PRV\uFF08RMSSD\uFF09\u56DE\u843D 14.5%\u3002\u8054\u52A8\u5DF2\u5BFC\u5165\u7684\u4F53\u68C0\u6863\u6848\u4E0E\u5BB6\u5EAD\u8896\u5E26\u8BB0\u5F55\uFF1A\u8FD1\u671F\u6668\u8D77\u8840\u538B\u5747\u503C 138/88 mmHg\uFF08\u9AD8\u4E8E\u5BB6\u5EAD\u81EA\u6D4B 135/85 mmHg \u8B66\u6212\u7EBF\uFF09\uFF0C\u624B\u8868\u663E\u793A\u8FD1\u671F\u7761\u7720\u4E0D\u8DB3 6 \u5C0F\u65F6\uFF08\u5747\u503C 5.7h\uFF09\u3002\u7CFB\u7EDF\u5DF2\u89E6\u53D1\u9AD8\u98CE\u9669\u663E\u5F0F\u900F\u4F20\u63D0\u9192\u3002",
        possibleCauses: [
          "\u8FD1\u671F\u7761\u7720\u504F\u77ED\uFF085.7h\uFF09\u53E0\u52A0\u65E9\u95F4\u964D\u6E29\uFF0816\xB0C\uFF09\u4E0E\u65E9\u9AD8\u5CF0\u901A\u52E4\u538B\u529B\uFF0C\u6613\u653E\u5927\u9AD8\u8840\u538B\u4EBA\u7FA4\u7684\u6668\u5CF0\u4EA4\u611F\u795E\u7ECF\u5174\u594B\uFF1B",
          "\u5BB6\u5EAD\u6668\u8D77\u8896\u5E26\u8840\u538B\u5747\u503C\u8FBE 138/88 mmHg\uFF0C\u63D0\u793A\u8FD1\u671F\u6E05\u6668\u8840\u538B\u6CE2\u52A8\u504F\u9AD8\uFF0C\u9700\u7ED3\u5408\u89C4\u8303\u76D1\u6D4B\u8BB0\u5F55\u4EA4\u7531\u533B\u751F\u8BC4\u4F30\u5F53\u524D\u65B9\u6848\u8986\u76D6\u5EA6\uFF1B",
          "\u4F53\u68C0\u63D0\u793A\u8F7B\u5EA6\u8102\u80AA\u809D\u4E0E\u7518\u6CB9\u4E09\u916F\u504F\u9AD8\uFF082.15 mmol/L\uFF09\uFF0C\u4E0E\u4E45\u5750\u901A\u52E4\u53CA\u4F5C\u606F\u4E0D\u89C4\u5F8B\u5B58\u5728\u534F\u540C\u751F\u6D3B\u65B9\u5F0F\u5F71\u54CD\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u8FDE\u7EED 7 \u5929\u6BCF\u65E5\u65E9\u665A\u5404\u6D4B 2 \u6B21\u89C4\u8303\u8896\u5E26\u8840\u538B\u5E76\u8BB0\u5F55\uFF0C\u643A\u5B8C\u6574\u8BB0\u5F55\u524D\u5F80\u5FC3\u5185\u79D1\u6216\u5168\u79D1\u590D\u8BCA\u8BC4\u4F30\uFF0C\u5207\u52FF\u81EA\u884C\u589E\u51CF\u6C28\u6C2F\u5730\u5E73\u836F\u91CF\u3002",
            citationId: "htn_2024",
            citation: "\u300A\u4E2D\u56FD\u9AD8\u8840\u538B\u9632\u6CBB\u6307\u5357\uFF082024 \u5E74\u4FEE\u8BA2\u7248\uFF09\u300B"
          },
          {
            text: "\u9488\u5BF9\u8F7B\u5EA6\u8102\u80AA\u809D\u4E0E\u8840\u8102\u504F\u9AD8\uFF0C\u5EFA\u8BAE\u51CF\u5C11\u7CBE\u5236\u78B3\u6C34\u4E0E\u542B\u7CD6\u996E\u6599\uFF0C\u6BCF\u5468\u7D2F\u8BA1 \u2265150 \u5206\u949F\u4E2D\u7B49\u5F3A\u5EA6\u6709\u6C27\u8FD0\u52A8\u5E76\u5B9A\u671F\u590D\u67E5\u809D\u529F\u80FD\u3002",
            citationId: "nafld_2024",
            citation: "\u300A\u4EE3\u8C22\u76F8\u5173\uFF08\u975E\u9152\u7CBE\u6027\uFF09\u8102\u80AA\u6027\u809D\u75C5\u9632\u6CBB\u6307\u5357\uFF082024 \u5E74\u7248\uFF09\u300B"
          },
          {
            text: "\u5C3D\u91CF\u5C06\u6BCF\u665A\u7761\u7720\u5EF6\u957F\u81F3 7 \u5C0F\u65F6\u4EE5\u4E0A\uFF0C\u65E9\u95F4\u4E0A\u8F66\u524D\u5148\u9884\u70ED\u5EA7\u8231\uFF0C\u964D\u4F4E\u51B7\u7A7A\u6C14\u5BF9\u6668\u5CF0\u8840\u7BA1\u5F20\u529B\u7684\u523A\u6FC0\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          }
        ],
        medicalBoundary: "\u672C\u62A5\u544A\u57FA\u4E8E\u591A\u6E90\u975E\u63A5\u89E6/\u7A7F\u6234\u6570\u636E\u4E0E\u60A8\u5BFC\u5165\u7684\u8131\u654F\u4F53\u68C0\u6863\u6848\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u7BA1\u7406\u4E0E\u590D\u8BCA\u6C9F\u901A\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u6216\u5904\u65B9\u8C03\u6574\u4F9D\u636E\uFF1B\u5982\u51FA\u73B0\u5934\u75DB\u3001\u89C6\u7269\u6A21\u7CCA\u3001\u80F8\u95F7\u6216\u8840\u538B\u9AA4\u5347\u8BF7\u7ACB\u5373\u5C31\u533B\u3002",
        guidelineIds: ["htn_2024", "nafld_2024", "sleep_aasm_2023"],
        safetyAudit: {
          f2FactualityScore: 99,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      },
      "30B_PRO": {
        generatedBy: "30B_PRO",
        latencyMs: 1210,
        facts: "L3 \u591A\u6E90\u878D\u5408\u6458\u8981\uFF1A\u672C\u6B21 25 \u5206\u949F\u65E9\u9AD8\u5CF0\u8F66\u7AEF\u5FC3\u7387 76.3 bpm\uFF08\u8F83\u4E2A\u4EBA\u57FA\u7EBF +9.0%\uFF09\uFF0CPRV \u8F83\u4E2A\u4EBA\u57FA\u7EBF\u4E0B\u964D 14.5%\uFF0C\u8F66\u7AEF\u9AA8\u67B6\u5206 84 \u5206\uFF1B\u53E0\u52A0\u624B\u8868\u7761\u7720\u504F\u77ED\uFF085.7h\uFF09\u3001\u591C\u95F4\u6700\u4F4E\u8840\u6C27 93% \u4E0E\u5BB6\u5EAD\u6668\u8D77\u8840\u538B\u5747\u503C 138/88 mmHg\uFF0C\u53D7\u63A7\u6B8B\u5DEE\u4FEE\u6B63 -6.0 \u5206\uFF0C\u7EFC\u5408\u8BC4\u5206 78 \u5206\uFF0C\u4E14\u9876\u90E8\u89E6\u53D1\u201C\u6668\u8D77\u5BB6\u5EAD\u8840\u538B\u504F\u9AD8\u201D\u9AD8\u4F18\u5148\u7EA7\u663E\u5F0F\u900F\u4F20\uFF0C\u4E0D\u88AB\u5E73\u6ED1\u7B97\u6CD5\u63A9\u76D6\u3002",
        possibleCauses: [
          "\u9AD8\u8840\u538B\u6668\u5CF0\u534F\u540C\u6548\u5E94\uFF1A\u65E9\u95F4 16\xB0C \u964D\u6E29\u3001\u7761\u7720\u4E0D\u8DB3 6 \u5C0F\u65F6\u4E0E\u65E9\u9AD8\u5CF0\u9A7E\u9A76\u8D1F\u8377\u5171\u540C\u63A8\u52A8\u4EA4\u611F\u5F20\u529B\u5347\u9AD8\uFF1B",
          "\u89C4\u5F8B\u670D\u7528\u6C28\u6C2F\u5730\u5E73\u671F\u95F4\u4ECD\u51FA\u73B0\u6668\u8D77\u5747\u503C 138/88 mmHg\uFF0C\u63D0\u793A\u53EF\u80FD\u5B58\u5728\u6E05\u6668\u836F\u6548\u8C37\u503C\u6CE2\u52A8\u6216\u9AD8\u76D0\u996E\u98DF/\u71AC\u591C\u5E72\u6270\uFF0C\u9700\u4E3B\u6CBB\u533B\u751F\u4E13\u4E1A\u8BC4\u4F30\uFF1B",
          "\u4F53\u68C0\u62A5\u544A\u4E2D\u7684\u8F7B\u5EA6\u8102\u80AA\u809D\u4E0E\u7518\u6CB9\u4E09\u916F 2.15 mmol/L \u63D0\u793A\u4EE3\u8C22\u8D1F\u8377\u504F\u9AD8\uFF0C\u957F\u671F\u4E45\u5750\u901A\u52E4\u4F1A\u8FDB\u4E00\u6B65\u51CF\u7F13\u6062\u590D\u3002"
        ],
        actionableAdvice: [
          {
            text: "\u575A\u6301\u65E9\u665A\u9759\u5750 5 \u5206\u949F\u540E\u89C4\u8303\u6D4B\u91CF\u4E0A\u81C2\u8896\u5E26\u8840\u538B\uFF0C\u643A\u5E26 7 \u65E5\u8840\u538B\u65E5\u8BB0\u4E0E\u672C\u8F66\u7AEF\u8D8B\u52BF\u62A5\u544A\u524D\u5F80\u5FC3\u5185\u79D1\u590D\u8BCA\uFF0C\u4E25\u7981\u81EA\u884C\u52A0\u836F\u6216\u505C\u836F\u3002",
            citationId: "htn_2024",
            citation: "\u300A\u4E2D\u56FD\u9AD8\u8840\u538B\u9632\u6CBB\u6307\u5357\uFF082024 \u5E74\u4FEE\u8BA2\u7248\uFF09\u300B"
          },
          {
            text: "\u843D\u5B9E\u4F4E\u76D0\u4F4E\u7CD6\u996E\u98DF\uFF08\u6BCF\u65E5\u98DF\u76D0 <5g\uFF09\u4E0E\u6BCF\u5468 \u2265150 \u5206\u949F\u5FEB\u8D70/\u9A91\u884C\u7B49\u4E2D\u7B49\u5F3A\u5EA6\u6709\u6C27\u8FD0\u52A8\uFF0C\u6BCF 6\u201312 \u4E2A\u6708\u590D\u67E5\u809D\u529F\u80FD\u4E0E\u8840\u8102\u3002",
            citationId: "nafld_2024",
            citation: "\u300A\u4EE3\u8C22\u76F8\u5173\uFF08\u975E\u9152\u7CBE\u6027\uFF09\u8102\u80AA\u6027\u809D\u75C5\u9632\u6CBB\u6307\u5357\uFF082024 \u5E74\u7248\uFF09\u300B"
          },
          {
            text: "\u4F18\u5148\u6539\u5584\u7761\u7720\u65F6\u957F\u81F3 \u22657 \u5C0F\u65F6\uFF0C\u51CF\u5C11\u665A\u95F4\u71AC\u591C\u5BF9\u6B21\u65E5\u6E05\u6668\u8840\u538B\u4E0E\u5FC3\u7387\u7684\u8FDE\u9501\u6CE2\u52A8\u3002",
            citationId: "sleep_aasm_2023",
            citation: "\u300A\u6210\u4EBA\u5065\u5EB7\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B\u7BA1\u7406\u5171\u8BC6\uFF08AASM / \u4E2D\u56FD\u7761\u7720\u7814\u7A76\u4F1A\uFF09\u300B"
          }
        ],
        medicalBoundary: "\u672C L3 \u533B\u5B66\u589E\u5F3A\u89E3\u8BFB\u7531\u7AEF\u4FA7\u9009\u88C5 30B \u6A21\u578B\u79BB\u7EBF\u751F\u6210\uFF0C\u4E25\u683C\u5F15\u7528\u6743\u5A01\u6307\u5357\u539F\u6587\u7247\u6BB5\uFF0C\u4E0D\u63D0\u4F9B\u75BE\u75C5\u786E\u8BCA\u4E0E\u836F\u7269\u5242\u91CF\u8C03\u6574\uFF1B\u82E5\u4F34\u968F\u80F8\u75DB\u3001\u7729\u6655\u3001\u8A00\u8BED\u4E0D\u6E05\u6216\u8840\u538B\u663E\u8457\u5347\u9AD8\u8BF7\u7ACB\u5373\u6025\u8BCA\u5C31\u533B\u3002",
        guidelineIds: ["htn_2024", "nafld_2024", "sleep_aasm_2023"],
        safetyAudit: {
          f2FactualityScore: 99,
          f2FaithfulnessScore: 99,
          gatesPassed: ["\u8F93\u5165\u95E8\u63A7", "\u7EA6\u675F\u751F\u6210", "\u8F93\u51FA\u6821\u9A8C", "\u72B6\u6001\u7559\u75D5", "\u964D\u7EA7\u9694\u79BB", "\u4EBA\u5728\u56DE\u8DEF"],
          interceptedCount: 0
        }
      }
    }
  }
};
var SCENARIO_LIST = [
  DEMO_SCENARIOS.S1,
  DEMO_SCENARIOS.S2,
  DEMO_SCENARIOS.S3,
  DEMO_SCENARIOS.S4
];

// xpeng-health-demo/src/engine/signalProcessor.ts
var COLD_START_DEFAULT_SEC = 30;
var ECG_5MIN_RMSSD_UPPER_NORM_MS = 75;
function round1(val) {
  return Math.round(val * 10) / 10;
}
function round2(val) {
  return Math.round(val * 100) / 100;
}
function detectFrozenSegments(points, channel, minRunLength = 2) {
  const segments = [];
  let runStart = -1;
  let runVal = null;
  let runLen = 0;
  for (let i = 0; i < points.length; i++) {
    const val = points[i][channel];
    if (val !== null && runVal !== null && Math.abs(val - runVal) < 1e-6) {
      runLen += 1;
    } else {
      if (runLen >= minRunLength && runVal !== null && runStart >= 0) {
        segments.push({
          channel,
          startSec: points[runStart].sec,
          endSec: points[i - 1].sec,
          durationSec: runLen,
          value: round2(runVal)
        });
      }
      runStart = val !== null ? i : -1;
      runVal = val;
      runLen = val !== null ? 1 : 0;
    }
  }
  if (runLen >= minRunLength && runVal !== null && runStart >= 0) {
    segments.push({
      channel,
      startSec: points[runStart].sec,
      endSec: points[points.length - 1].sec,
      durationSec: runLen,
      value: round2(runVal)
    });
  }
  return segments;
}
function estimatePhaseLag(points, maxLagSec = 40) {
  const validPairs = points.filter((p) => p.hr !== null && p.meanNN !== null && p.meanNN > 0);
  if (validPairs.length < 40) {
    return { lagSec: null, corr: null };
  }
  const stepSec = points.length > 1 ? Math.max(1, points[1].sec - points[0].sec) : 1;
  if (stepSec > 2) {
    return { lagSec: 0, corr: 0.98 };
  }
  const maxLagSteps = Math.min(Math.floor(maxLagSec / stepSec), Math.floor(points.length / 3));
  let bestLag = 0;
  let bestCorr = -Infinity;
  for (let lag = -maxLagSteps; lag <= maxLagSteps; lag++) {
    const xs = [];
    const ys = [];
    for (let i = 0; i < points.length; i++) {
      const j = i + lag;
      if (j < 0 || j >= points.length) continue;
      const pHr = points[i];
      const pNn = points[j];
      if (pHr.hr !== null && pNn.meanNN !== null && pNn.meanNN > 0) {
        xs.push(pHr.hr);
        ys.push(6e4 / pNn.meanNN);
      }
    }
    if (xs.length < 30) continue;
    const meanX = xs.reduce((a, b) => a + b, 0) / xs.length;
    const meanY = ys.reduce((a, b) => a + b, 0) / ys.length;
    let num2 = 0;
    let denX = 0;
    let denY = 0;
    for (let k = 0; k < xs.length; k++) {
      const dx = xs[k] - meanX;
      const dy = ys[k] - meanY;
      num2 += dx * dy;
      denX += dx * dx;
      denY += dy * dy;
    }
    const denom = Math.sqrt(denX * denY);
    if (denom <= 1e-9) continue;
    const r = num2 / denom;
    if (r > bestCorr) {
      bestCorr = r;
      bestLag = lag * stepSec;
    }
  }
  if (bestCorr === -Infinity) {
    return { lagSec: null, corr: null };
  }
  return {
    lagSec: Math.abs(bestLag),
    corr: round2(bestCorr)
  };
}
function processSignals(rawSignals) {
  const totalPoints = rawSignals.length;
  if (totalPoints === 0) {
    return {
      points: [],
      report: {
        totalPoints: 0,
        validHrCount: 0,
        hrCoveragePct: 0,
        validRmssdCount: 0,
        rmssdCoveragePct: 0,
        hasRespiratoryChannel: false,
        validRrCount: 0,
        rrCoveragePct: 0,
        coldStartEmptyEndSec: 0,
        coldStartFilterSec: COLD_START_DEFAULT_SEC,
        meanHrValid: null,
        minHrValid: null,
        maxHrValid: null,
        meanRmssdValid: null,
        meanSdnnValid: null,
        meanRrValid: null,
        frozenFrameCount: 0,
        frozenFramePct: 0,
        frozenSegments: [],
        hrFrozenSegments: [],
        phaseLagSec: null,
        phaseLagCorrelation: null,
        rmssdExceedsEcgNorm: false,
        avgSqi: 0,
        diagnostics: ["\u6682\u65E0\u6709\u6548\u4FE1\u53F7\u8F93\u5165"]
      }
    };
  }
  let coldStartEmptyEndSec = -1;
  for (let i = 0; i < totalPoints; i++) {
    if (rawSignals[i].hr === null) {
      coldStartEmptyEndSec = rawSignals[i].sec;
    } else {
      break;
    }
  }
  const sampleStepSec = totalPoints > 1 ? Math.max(1, rawSignals[1].sec - rawSignals[0].sec) : 1;
  const frozenMinRun = sampleStepSec <= 2 ? 2 : 4;
  const hrFrozenSegments = detectFrozenSegments(rawSignals, "hr", frozenMinRun);
  const meanNnFrozenSegments = detectFrozenSegments(rawSignals, "meanNN", frozenMinRun);
  const rmssdFrozenSegments = detectFrozenSegments(rawSignals, "rmssd", frozenMinRun);
  const allFrozenSegments = [...hrFrozenSegments, ...meanNnFrozenSegments, ...rmssdFrozenSegments];
  const hrFrozenSecSet = /* @__PURE__ */ new Set();
  for (const seg of hrFrozenSegments) {
    for (let s = seg.startSec; s <= seg.endSec; s++) {
      hrFrozenSecSet.add(s);
    }
  }
  const processedPoints = rawSignals.map((pt) => {
    const isEmpty = pt.hr === null;
    const isColdStart = pt.sec <= COLD_START_DEFAULT_SEC;
    const coldStartPhase = isEmpty ? "empty" : isColdStart ? "ramp_up" : "stable";
    const frozenChannel = [];
    if (hrFrozenSecSet.has(pt.sec)) frozenChannel.push("HR");
    const isFrozen = frozenChannel.length > 0;
    let sqi = 0.95;
    if (isEmpty) {
      sqi = 0;
    } else if (isColdStart) {
      sqi = 0.58;
    } else if (isFrozen) {
      sqi = 0.66;
    } else if (pt.rmssd !== null && pt.rmssd > 135) {
      sqi = 0.84;
    } else {
      sqi = 0.96;
    }
    return {
      ...pt,
      sqi: round2(sqi),
      isColdStart,
      coldStartPhase,
      isFrozen,
      frozenChannel
    };
  });
  const validHrValues = processedPoints.map((p) => p.hr).filter((v) => v !== null);
  const validRmssdValues = processedPoints.map((p) => p.rmssd).filter((v) => v !== null);
  const validSdnnValues = processedPoints.map((p) => p.sdnn).filter((v) => v !== null);
  const validRrValues = processedPoints.map((p) => p.rr).filter((v) => v !== null);
  const validHrCount = validHrValues.length;
  const validRmssdCount = validRmssdValues.length;
  const validRrCount = validRrValues.length;
  const hasRespiratoryChannel = validRrCount > 0;
  const hrCoveragePct = round1(validHrCount / totalPoints * 100);
  const rmssdCoveragePct = round1(validRmssdCount / totalPoints * 100);
  const rrCoveragePct = round1(validRrCount / totalPoints * 100);
  const meanHrValid = validHrCount > 0 ? round2(validHrValues.reduce((a, b) => a + b, 0) / validHrCount) : null;
  const minHrValid = validHrCount > 0 ? round2(Math.min(...validHrValues)) : null;
  const maxHrValid = validHrCount > 0 ? round2(Math.max(...validHrValues)) : null;
  const meanRmssdValid = validRmssdCount > 0 ? round2(validRmssdValues.reduce((a, b) => a + b, 0) / validRmssdCount) : null;
  const meanSdnnValid = validSdnnValues.length > 0 ? round2(validSdnnValues.reduce((a, b) => a + b, 0) / validSdnnValues.length) : null;
  const meanRrValid = validRrCount > 0 ? round2(validRrValues.reduce((a, b) => a + b, 0) / validRrCount) : null;
  const frozenFrameCount = hrFrozenSecSet.size;
  const frozenFramePct = round1(frozenFrameCount / totalPoints * 100);
  const { lagSec: phaseLagSec, corr: phaseLagCorrelation } = estimatePhaseLag(processedPoints);
  const rmssdExceedsEcgNorm = meanRmssdValid !== null && meanRmssdValid > ECG_5MIN_RMSSD_UPPER_NORM_MS;
  const sqiSum = processedPoints.reduce((acc, p) => acc + (p.sqi ?? 0), 0);
  const avgSqi = round2(sqiSum / totalPoints);
  const diagnostics = [];
  if (coldStartEmptyEndSec >= 0) {
    diagnostics.push(
      `\u68C0\u51FA 0\u2013${coldStartEmptyEndSec}s \u51B7\u542F\u52A8\u7A7A\u503C\u533A\uFF0C\u5DF2\u9759\u9ED8\u5254\u9664 0\u2013${COLD_START_DEFAULT_SEC}s \u51B7\u542F\u52A8/\u722C\u5761\u6BB5\u4E0D\u53C2\u4E0E\u5F02\u5E38\u5224\u5B9A`
    );
  } else {
    diagnostics.push(`\u5DF2\u9759\u9ED8\u8FC7\u6EE4\u524D ${COLD_START_DEFAULT_SEC}s \u51B7\u542F\u52A8\u6BB5\uFF0C\u7A33\u6001\u5FC3\u7387\u8986\u76D6\u7387 ${hrCoveragePct}%`);
  }
  if (hrFrozenSegments.length > 0) {
    const longest = [...hrFrozenSegments].sort((a, b) => b.durationSec - a.durationSec)[0];
    diagnostics.push(
      `\u5FC3\u7387\u901A\u9053\u68C0\u51FA ${hrFrozenSegments.length} \u5904\u5C40\u90E8\u51BB\u7ED3\u5E27\uFF08\u6700\u957F ${longest.startSec}\u2013${longest.endSec}s\uFF0C\u6301\u7EED ${longest.durationSec}s\uFF0C\u51BB\u7ED3\u503C ${longest.value} bpm\uFF09`
    );
  }
  if (phaseLagSec !== null && phaseLagSec >= 5) {
    diagnostics.push(
      `HR \u901A\u9053\u4E0E MeanNN \u63A8\u7B97\u5FC3\u7387\u5B58\u5728\u7EA6 ${phaseLagSec}s \u6ED1\u7A97\u76F8\u4F4D\u5DEE\uFF08\u4E92\u76F8\u5173 r=${phaseLagCorrelation}\uFF09\uFF0C\u591A\u901A\u9053\u878D\u5408\u524D\u9700\u7A97\u53E3\u5BF9\u9F50`
    );
  }
  if (rmssdExceedsEcgNorm && meanRmssdValid !== null) {
    diagnostics.push(
      `\u77ED\u7A97 PRV \u5747\u503C RMSSD=${meanRmssdValid} ms \u9AD8\u4E8E 5 \u5206\u949F ECG \u6210\u4EBA\u5E38\u6A21\u4E0A\u9650 (75 ms)\uFF0C\u4E0D\u5B9C\u76F4\u63A5\u5BF9\u6807 5 \u5206\u949F ECG \u5E38\u6A21\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u5BF9\u6BD4`
    );
  }
  if (!hasRespiratoryChannel) {
    diagnostics.push("\u5F53\u524D\u6837\u672C\u672A\u63A5\u5165\u72EC\u7ACB\u547C\u5438\u901A\u9053\uFF08\u4E25\u7981\u7531 HRV/PRV \u53CD\u63A8\u547C\u5438\u7387\uFF09\uFF0C\u547C\u5438\u6A21\u5757\u81EA\u52A8\u964D\u7EA7\u63D0\u793A");
  }
  return {
    points: processedPoints,
    report: {
      totalPoints,
      validHrCount,
      hrCoveragePct,
      validRmssdCount,
      rmssdCoveragePct,
      hasRespiratoryChannel,
      validRrCount,
      rrCoveragePct,
      coldStartEmptyEndSec,
      coldStartFilterSec: COLD_START_DEFAULT_SEC,
      meanHrValid,
      minHrValid,
      maxHrValid,
      meanRmssdValid,
      meanSdnnValid,
      meanRrValid,
      frozenFrameCount,
      frozenFramePct,
      frozenSegments: allFrozenSegments,
      hrFrozenSegments,
      phaseLagSec,
      phaseLagCorrelation,
      rmssdExceedsEcgNorm,
      avgSqi,
      diagnostics
    }
  };
}

// xpeng-health-demo/src/engine/consistencyScorer.ts
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
function round12(val) {
  return Math.round(val * 10) / 10;
}
var DECAY_LAMBDA = 0.08;
function computeDualTrackScore(input) {
  const { user, signalReport, watchConnected, watchOfflineDays = 0, hasMedicalHistory } = input;
  const isColdStartBuilding = user.baselineDays < 7;
  const tripHr = signalReport.meanHrValid;
  const tripRmssd = signalReport.meanRmssdValid;
  const hrDeltaPct = !isColdStartBuilding && tripHr !== null && user.baselineHR > 0 ? round12((tripHr - user.baselineHR) / user.baselineHR * 100) : null;
  const rmssdDeltaPct = !isColdStartBuilding && tripRmssd !== null && user.baselineRMSSD > 0 ? round12((tripRmssd - user.baselineRMSSD) / user.baselineRMSSD * 100) : null;
  let recoveryDirection = "building";
  let recoveryLabel = "\u4E2A\u4EBA\u57FA\u7EBF\u5EFA\u7ACB\u4E2D";
  if (!isColdStartBuilding && hrDeltaPct !== null && rmssdDeltaPct !== null) {
    if (hrDeltaPct < 0 && rmssdDeltaPct > 0) {
      recoveryDirection = "improving";
      recoveryLabel = "\u6062\u590D\u5411\u597D\uFF08\u5FC3\u7387\u964D + PRV \u5347\u540C\u5411\u6536\u655B\uFF09";
    } else if (hrDeltaPct >= 5 && rmssdDeltaPct <= -10) {
      recoveryDirection = "needs_rest";
      recoveryLabel = "\u6062\u590D\u4E0D\u8DB3 \xB7 \u5EFA\u8BAE\u884C\u7A0B\u540E\u77ED\u6682\u4F11\u606F";
    } else if (hrDeltaPct >= 8 || rmssdDeltaPct <= -15) {
      recoveryDirection = "needs_rest";
      recoveryLabel = "\u8D1F\u8377\u504F\u9AD8 \xB7 \u5EFA\u8BAE\u5173\u6CE8\u6062\u590D\u8282\u594F";
    } else {
      recoveryDirection = "stable";
      recoveryLabel = "\u5E73\u7A33\u89C2\u5BDF\uFF08\u672A\u89E6\u53D1\u5F02\u5E38\u504F\u79FB\uFF09";
    }
  }
  let coverageUnlocked = 4;
  if (watchConnected && user.watchData) {
    coverageUnlocked += 1;
  }
  if (hasMedicalHistory && user.medicalHistory.length > 0) {
    coverageUnlocked += 1;
  }
  const coverageTotal = 6;
  const coverageText = coverageUnlocked === 6 ? "6/6 \u5168\u7EF4\u6A21\u5757" : coverageUnlocked === 5 ? "5/6 \u8FDB\u9636\u6A21\u5757" : "4/6 \u6838\u5FC3\u6A21\u5757";
  if (isColdStartBuilding) {
    return {
      isColdStartBuilding: true,
      baselineDays: user.baselineDays,
      baseSkeletonScore: null,
      rawWatchResidual: 0,
      clippedWatchResidual: 0,
      alphaConfidence: 0,
      effectiveWatchDelta: 0,
      finalScore: null,
      coverageUnlocked: signalReport.hasRespiratoryChannel ? 4 : 3,
      coverageTotal,
      coverageText: signalReport.hasRespiratoryChannel ? "4/6 \u6838\u5FC3\u6A21\u5757" : "3/6 \u57FA\u7840\u6A21\u5757\uFF08\u7F3A\u547C\u5438\u901A\u9053\uFF09",
      baseComponents: [
        {
          label: "\u5FC3\u8840\u7BA1\u7A33\u6001\uFF08\u5EFA\u6863\u4E2D\uFF09",
          score: 0,
          weight: 0.45,
          detail: `\u5F53\u524D\u5DF2\u7D2F\u8BA1 ${user.baselineDays}/7 \u5929\uFF0C\u6EE1 7 \u5929\u540E\u542F\u7528\u4E2A\u4EBA\u57FA\u7EBF \xB110% \u53C2\u7167\u5E26`
        },
        {
          label: "\u81EA\u4E3B\u795E\u7ECF\u4E0E\u6062\u590D\uFF08\u5EFA\u6863\u4E2D\uFF09",
          score: 0,
          weight: 0.35,
          detail: "PRV \u6307\u6807\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u6BD4\u5BF9\uFF0C\u4E0D\u5957\u7528\u8DE8\u4EBA\u7FA4\u7EDD\u5BF9\u5E38\u6A21"
        },
        {
          label: "\u547C\u5438\u76D1\u6D4B\u901A\u9053",
          score: 0,
          weight: 0.2,
          detail: signalReport.hasRespiratoryChannel ? "\u72EC\u7ACB\u547C\u5438\u901A\u9053\u5728\u7EBF" : "\u5F53\u524D\u6837\u672C\u672A\u63A5\u5165\u72EC\u7ACB\u547C\u5438\u901A\u9053"
        }
      ],
      residualReasons: [],
      highRiskBypassAlerts: [],
      hrDeltaPct: null,
      rmssdDeltaPct: null,
      recoveryDirection: "building",
      recoveryLabel: `\u4E2A\u4EBA\u57FA\u7EBF\u5EFA\u7ACB\u4E2D\uFF08${user.baselineDays}/7 \u5929\uFF09`
    };
  }
  const absHrDelta = Math.abs(hrDeltaPct ?? 0);
  let cardioScore = 96;
  if (absHrDelta <= 4) {
    cardioScore = 96 - absHrDelta * 0.8;
  } else if (absHrDelta <= 10) {
    cardioScore = 92.8 - (absHrDelta - 4) * 1.5;
  } else {
    cardioScore = Math.max(60, 83.8 - (absHrDelta - 10) * 2.2);
  }
  cardioScore = round12(cardioScore);
  const rmssdDrop = rmssdDeltaPct !== null ? Math.max(0, -rmssdDeltaPct) : 0;
  let autonomicScore = 92;
  if (recoveryDirection === "improving") {
    autonomicScore = Math.min(98, 93 + Math.min(5, (rmssdDeltaPct ?? 0) * 0.2));
  } else if (rmssdDrop <= 8) {
    autonomicScore = 91 - rmssdDrop * 0.7;
  } else {
    autonomicScore = Math.max(62, 85.4 - (rmssdDrop - 8) * 1.15);
  }
  autonomicScore = round12(autonomicScore);
  let respScore = 88;
  if (signalReport.hasRespiratoryChannel && signalReport.meanRrValid !== null && user.baselineRR) {
    const rrDiff = Math.abs(signalReport.meanRrValid - user.baselineRR);
    respScore = clamp(round12(93 - rrDiff * 3.8), 65, 96);
  }
  const baseSkeletonScore = round12(cardioScore * 0.45 + autonomicScore * 0.35 + respScore * 0.2);
  const residualReasons = [];
  const highRiskBypassAlerts = [];
  let rawWatchResidual = 0;
  let alphaConfidence = 0;
  if (watchConnected && user.watchData) {
    const wd = user.watchData;
    const totalOfflineDays = Math.max(0, wd.lastSyncHoursAgo / 24 + watchOfflineDays);
    alphaConfidence = round12(Math.exp(-DECAY_LAMBDA * totalOfflineDays));
    if (watchOfflineDays === 0 && wd.lastSyncHoursAgo <= 6) {
      alphaConfidence = 1;
    }
    if (wd.avgSleepHours < 6) {
      const sleepDelta = round12(-2.4 - (6 - wd.avgSleepHours) * 2);
      rawWatchResidual += sleepDelta;
      residualReasons.push({
        factor: "\u591C\u95F4\u7761\u7720\u504F\u77ED",
        delta: sleepDelta,
        detail: `\u8FD1 14 \u5929\u5747\u503C ${wd.avgSleepHours} \u5C0F\u65F6\uFF08\u4F4E\u4E8E 7 \u5C0F\u65F6\u63A8\u8350\u57FA\u7EBF\uFF09`
      });
    } else if (wd.avgSleepHours >= 7) {
      rawWatchResidual += 1.5;
      residualReasons.push({
        factor: "\u591C\u95F4\u7761\u7720\u5145\u8DB3",
        delta: 1.5,
        detail: `\u8FD1 14 \u5929\u5747\u503C ${wd.avgSleepHours} \u5C0F\u65F6\uFF0C\u6062\u590D\u8282\u5F8B\u826F\u597D`
      });
    }
    if (wd.minSpo2Pct <= 93) {
      const spo2Delta = wd.minSpo2Pct <= 90 ? -3.5 : -0.6;
      rawWatchResidual += spo2Delta;
      residualReasons.push({
        factor: "\u591C\u95F4\u6700\u4F4E\u8840\u6C27\u8F7B\u5EA6\u504F\u4F4E",
        delta: spo2Delta,
        detail: `\u591C\u95F4\u6700\u4F4E SpO\u2082 ${wd.minSpo2Pct}%\uFF08\u5747\u503C ${wd.avgSpo2Pct}%\uFF09`
      });
      if (wd.minSpo2Pct <= 90) {
        highRiskBypassAlerts.push({
          title: "\u591C\u95F4\u6301\u7EED\u4F4E\u6C27\u7B5B\u67E5\u63D0\u793A",
          level: "high",
          detail: `\u8155\u6234\u8BBE\u5907\u76D1\u6D4B\u5230\u591C\u95F4\u6700\u4F4E\u8840\u6C27 ${wd.minSpo2Pct}%\uFF0C\u4F4E\u4E8E 90% \u8B66\u6212\u9608\u503C\u3002`,
          action: "\u5EFA\u8BAE\u8BB0\u5F55\u65E5\u95F4\u55DC\u7761\u60C5\u51B5\u5E76\u54A8\u8BE2\u547C\u5438/\u7761\u7720\u4E13\u79D1\u8FDB\u4E00\u6B65\u8BC4\u4F30\u3002"
        });
      }
    }
    if (Math.abs(wd.morningSkinTempDeltaC) <= 0.3 && wd.dayNightHrDiffBpm >= 8) {
      rawWatchResidual += 0.8;
      residualReasons.push({
        factor: "\u663C\u591C\u8282\u5F8B\u4E0E\u76AE\u6E29\u5E73\u7A33",
        delta: 0.8,
        detail: `\u663C\u591C\u5FC3\u7387\u5DEE ${wd.dayNightHrDiffBpm} bpm\uFF0C\u6668\u95F4\u76AE\u6E29\u504F\u79FB ${wd.morningSkinTempDeltaC >= 0 ? "+" : ""}${wd.morningSkinTempDeltaC}\xB0C`
      });
    } else if (wd.morningSkinTempDeltaC >= 0.8) {
      rawWatchResidual -= 2.5;
      residualReasons.push({
        factor: "\u6668\u95F4\u76AE\u6E29\u5347\u9AD8\u504F\u79FB",
        delta: -2.5,
        detail: `\u6668\u95F4\u76AE\u6E29\u8F83\u4E2A\u4EBA\u57FA\u7EBF +${wd.morningSkinTempDeltaC}\xB0C\uFF0C\u9700\u5173\u6CE8\u4F11\u606F\u4E0E\u4F53\u6E29\u81EA\u6D4B`
      });
    }
    if (wd.homeBpSystolic && wd.homeBpDiastolic && (wd.homeBpSystolic >= 135 || wd.homeBpDiastolic >= 85)) {
      rawWatchResidual -= 3.2;
      residualReasons.push({
        factor: "\u5BB6\u5EAD\u6668\u8D77\u8840\u538B\u504F\u9AD8\u6CE2\u52A8",
        delta: -3.2,
        detail: `\u8FD1\u671F\u6668\u8D77\u8896\u5E26\u5747\u503C ${wd.homeBpSystolic}/${wd.homeBpDiastolic} mmHg\uFF08\u9AD8\u4E8E\u5BB6\u5EAD\u81EA\u6D4B \u2265135/85 mmHg \u8B66\u6212\u7EBF\uFF09`
      });
      highRiskBypassAlerts.push({
        title: "\u9AD8\u98CE\u9669\u663E\u5F0F\u900F\u4F20\uFF1A\u6668\u8D77\u5BB6\u5EAD\u8840\u538B\u504F\u9AD8",
        level: "high",
        detail: `\u8FD1\u671F\u5BB6\u5EAD\u8896\u5E26\u6668\u8D77\u5747\u503C ${wd.homeBpSystolic}/${wd.homeBpDiastolic} mmHg\uFF0C\u53E0\u52A0\u65E9\u9AD8\u5CF0\u5FC3\u7387\u8F83\u4E2A\u4EBA\u57FA\u7EBF\u5347\u9AD8 ${hrDeltaPct !== null ? `+${hrDeltaPct}%` : ""}\u3002`,
        action: "\u9AD8\u4F18\u5148\u7EA7\u98CE\u9669\u4E0D\u53D7\u8BC4\u5206\u5E73\u6ED1\u7B97\u6CD5\u63A9\u76D6\uFF1A\u5EFA\u8BAE\u89C4\u8303\u8BB0\u5F55\u65E9\u665A\u8840\u538B\u5E76\u643A\u8BB0\u5F55\u590D\u8BCA\uFF0C\u5207\u52FF\u81EA\u884C\u8C03\u6574\u964D\u538B\u836F\u91CF\u3002"
      });
    }
  }
  rawWatchResidual = round12(rawWatchResidual);
  const clippedWatchResidual = round12(clamp(rawWatchResidual, -10, 10));
  const effectiveWatchDelta = round12(alphaConfidence * clippedWatchResidual);
  const finalScore = Math.round(clamp(baseSkeletonScore + effectiveWatchDelta, 0, 100));
  return {
    isColdStartBuilding: false,
    baselineDays: user.baselineDays,
    baseSkeletonScore: Math.round(baseSkeletonScore),
    rawWatchResidual,
    clippedWatchResidual,
    alphaConfidence,
    effectiveWatchDelta,
    finalScore,
    coverageUnlocked,
    coverageTotal,
    coverageText,
    baseComponents: [
      {
        label: "\u5FC3\u8840\u7BA1\u7A33\u6001",
        score: cardioScore,
        weight: 0.45,
        detail: `\u884C\u7A0B\u5747\u503C ${tripHr ?? "--"} bpm\uFF0C\u8F83\u57FA\u7EBF ${user.baselineHR} bpm \u504F\u79FB ${hrDeltaPct !== null ? `${hrDeltaPct >= 0 ? "+" : ""}${hrDeltaPct}%` : "--"}`
      },
      {
        label: "\u81EA\u4E3B\u795E\u7ECF\u4E0E\u6062\u590D",
        score: autonomicScore,
        weight: 0.35,
        detail: `PRV \u5747\u503C ${tripRmssd ?? "--"} ms\uFF0C\u8F83\u57FA\u7EBF ${user.baselineRMSSD} ms \u53D8\u5316 ${rmssdDeltaPct !== null ? `${rmssdDeltaPct >= 0 ? "+" : ""}${rmssdDeltaPct}%` : "--"}`
      },
      {
        label: "\u547C\u5438\u5E73\u7A33\u5EA6",
        score: respScore,
        weight: 0.2,
        detail: signalReport.hasRespiratoryChannel ? `\u72EC\u7ACB\u547C\u5438\u901A\u9053\u5747\u503C ${signalReport.meanRrValid} \u6B21/\u5206` : "\u672A\u63A5\u5165\u547C\u5438\u901A\u9053\uFF08\u91C7\u7528\u4E2D\u6027\u6743\u91CD\uFF09"
      }
    ],
    residualReasons,
    highRiskBypassAlerts,
    hrDeltaPct,
    rmssdDeltaPct,
    recoveryDirection,
    recoveryLabel
  };
}
function buildHealthModuleCards(user, signalReport, score, watchConnected, hasMedicalHistory) {
  const isBuilding = score.isColdStartBuilding;
  const meanHr = signalReport.meanHrValid;
  const meanRmssd = signalReport.meanRmssdValid;
  const hrDeltaStr = score.hrDeltaPct !== null ? `${score.hrDeltaPct >= 0 ? "+" : ""}${score.hrDeltaPct}%` : "";
  const cardioCard = {
    id: "cardio",
    title: "\u5FC3\u8840\u7BA1\u7A33\u6001",
    unlocked: true,
    tierSource: watchConnected ? "\u8F66\u7AEF + \u624B\u8868" : "\u8F66\u7AEF OMS",
    status: isBuilding ? "building" : Math.abs(score.hrDeltaPct ?? 0) > 10 ? "attention" : Math.abs(score.hrDeltaPct ?? 0) >= 6 ? "normal" : "optimal",
    primaryMetric: isBuilding ? `${meanHr ?? "--"} bpm` : `${meanHr ?? "--"} bpm (${hrDeltaStr})`,
    secondaryMetric: isBuilding ? `\u4E2A\u4EBA\u57FA\u7EBF\u5EFA\u6863\u4E2D ${user.baselineDays}/7 \u5929` : `\u4E2A\u4EBA\u57FA\u7EBF ${user.baselineHR} bpm \xB7 \u5E73\u7A33\u5E26 \xB110%`,
    summary: isBuilding ? "\u5B9E\u6D4B\u5747\u503C\u5904\u4E8E\u6210\u4EBA\u9759\u606F\u5E38\u89C1\u8303\u56F4\uFF0C\u6EE1 7 \u5929\u540E\u542F\u7528\u4E2A\u4F53 \xB110% \u504F\u79FB\u53C2\u7167\u5E26\u3002" : Math.abs(score.hrDeltaPct ?? 0) >= 8 ? "\u884C\u7A0B\u540E\u6BB5\u5FC3\u7387\u8F83\u4E2A\u4EBA\u57FA\u7EBF\u8F7B\u5EA6\u504F\u9AD8\uFF0C\u4E0E\u62E5\u5835\u53CA\u9A7E\u9A76\u8D1F\u8377\u53D8\u5316\u8D8B\u52BF\u4E00\u81F4\u3002" : "\u5168\u7A0B\u5FC3\u7387\u4F4D\u4E8E\u4E2A\u4EBA\u9759\u606F\u5E73\u7A33\u53C2\u8003\u5E26\u5185\uFF0C\u5FC3\u8840\u7BA1\u8D1F\u8377\u6574\u4F53\u53EF\u63A7\u3002"
  };
  const fatigueCard = {
    id: "fatigue",
    title: "\u75B2\u52B3\u4E0E\u6062\u590D",
    unlocked: true,
    tierSource: "\u8F66\u7AEF OMS",
    status: isBuilding ? "building" : score.recoveryDirection === "needs_rest" ? "attention" : score.recoveryDirection === "improving" ? "optimal" : "normal",
    primaryMetric: isBuilding ? "\u57FA\u7EBF\u5EFA\u7ACB\u4E2D" : score.recoveryDirection === "needs_rest" ? "\u6062\u590D\u4E0D\u8DB3 \xB7 \u5EFA\u8BAE\u4F11\u606F" : score.recoveryDirection === "improving" ? "\u6062\u590D\u5411\u597D" : "\u5E73\u7A33\u89C2\u5BDF",
    secondaryMetric: isBuilding ? "\u9700 \u22657 \u5929\u57FA\u7EBF\u6267\u884C\u540C\u5411\u6536\u655B\u5224\u5B9A" : "\u89C4\u5219\uFF1A\u5FC3\u7387\u964D + PRV \u5347\u540C\u5411\u6536\u655B",
    summary: isBuilding ? "\u9996\u65E5\u91C7\u6837\u4E0D\u8F93\u51FA\u7EDD\u5BF9\u75B2\u52B3\u7B49\u7EA7\uFF0C\u5F85 7 \u65E5\u57FA\u7EBF\u5EFA\u7ACB\u540E\u8BC4\u4F30\u6062\u590D\u65B9\u5411\u3002" : score.recoveryDirection === "needs_rest" ? "\u884C\u7A0B\u540E\u6BB5\u51FA\u73B0\u5FC3\u7387\u62AC\u5347\u53E0\u52A0 PRV \u56DE\u843D\uFF0C\u63D0\u793A\u9A7E\u9A76\u8D1F\u8377\u7D2F\u79EF\uFF0C\u5EFA\u8BAE\u505C\u8F66\u540E\u95ED\u76EE\u653E\u677E 10 \u5206\u949F\u3002" : "\u672A\u68C0\u6D4B\u5230\u663E\u8457\u6062\u590D\u4E0B\u964D\u4FE1\u53F7\uFF0C\u4FDD\u6301\u89C4\u5F8B\u4F5C\u606F\u4E0E\u9002\u5EA6\u8865\u6C34\u5373\u53EF\u3002",
    disclaimer: "\u4EC5\u8F93\u51FA\u76F8\u5BF9\u4E2A\u4EBA\u57FA\u7EBF\u7684\u6062\u590D\u65B9\u5411\uFF0C\u4E0D\u7ED9\u65E0\u4F9D\u636E\u7EDD\u5BF9\u75B2\u52B3\u7B49\u7EA7"
  };
  const autonomicCard = {
    id: "autonomic",
    title: "\u81EA\u4E3B\u795E\u7ECF\u4E0E\u538B\u529B",
    unlocked: true,
    tierSource: "\u8F66\u7AEF OMS",
    status: isBuilding ? "building" : (score.rmssdDeltaPct ?? 0) <= -12 ? "attention" : "normal",
    primaryMetric: isBuilding ? `PRV \u5747\u503C ${meanRmssd ?? "--"} ms` : (score.rmssdDeltaPct ?? 0) <= -12 ? `\u8F83\u4E2A\u4EBA\u57FA\u7EBF\u504F\u4F4E (${score.rmssdDeltaPct}%)` : "\u8F83\u4E2A\u4EBA\u57FA\u7EBF\u5E73\u7A33",
    secondaryMetric: isBuilding ? "\u77ED\u7A97 rPPG \u6570\u636E \xB7 \u4EC5\u4F5C\u4E2A\u4EBA\u5EFA\u6863\u8BB0\u5F55" : `\u4E2A\u4EBA PRV \u57FA\u7EBF ${user.baselineRMSSD} ms`,
    summary: isBuilding ? "\u5DF2\u8BB0\u5F55\u9996\u65E5\u77ED\u7A97\u8109\u640F\u7387\u53D8\u5F02\u6027\uFF08PRV\uFF09\uFF0C\u7CFB\u7EDF\u81EA\u52A8\u5C4F\u853D 5 \u5206\u949F\u5FC3\u7535\u56FE HRV \u5E38\u6A21\u8BEF\u6BD4\u5BF9\u3002" : (score.rmssdDeltaPct ?? 0) <= -12 ? "\u884C\u7A0B\u4E2D\u540E\u671F\u4EA4\u611F\u795E\u7ECF\u6D3B\u8DC3\u5EA6\u8F83\u4E2A\u4EBA\u57FA\u7EBF\u504F\u9AD8\uFF0C\u5EFA\u8BAE\u5230\u8FBE\u76EE\u7684\u5730\u540E\u8FDB\u884C\u6DF1\u547C\u5438\u8212\u7F13\u3002" : "\u8109\u640F\u7387\u53D8\u5F02\u6027\u8D8B\u52BF\u5E73\u7A33\uFF0C\u81EA\u4E3B\u795E\u7ECF\u5F20\u529B\u5904\u4E8E\u4E2A\u4EBA\u5E38\u89C1\u6CE2\u52A8\u533A\u95F4\u3002",
    disclaimer: "PRV \u4E2A\u4EBA\u7EB5\u5411\u53E3\u5F84 \xB7 \u4E0D\u5B9C\u76F4\u63A5\u5BF9\u6807 5 \u5206\u949F ECG \u5E38\u6A21\uFF0C\u4EC5\u4F5C\u4E2A\u4EBA\u7EB5\u5411\u5BF9\u6BD4"
  };
  const respUnlocked = signalReport.hasRespiratoryChannel || watchConnected && !!user.watchData;
  const respCard = {
    id: "respiration",
    title: "\u547C\u5438\u4E0E\u6C27\u5408",
    unlocked: respUnlocked,
    unlockHint: !signalReport.hasRespiratoryChannel ? "\u5F53\u524D\u6837\u672C\u672A\u63A5\u5165\u72EC\u7ACB\u547C\u5438\u901A\u9053" : void 0,
    tierSource: watchConnected && user.watchData ? "\u8F66\u7AEF + \u624B\u8868" : "\u8F66\u7AEF OMS",
    status: !signalReport.hasRespiratoryChannel ? "building" : watchConnected && user.watchData && user.watchData.minSpo2Pct <= 93 ? "attention" : "normal",
    primaryMetric: !signalReport.hasRespiratoryChannel ? "\u672A\u63A5\u5165\u547C\u5438\u901A\u9053" : watchConnected && user.watchData ? `${signalReport.meanRrValid} \u6B21/\u5206 \xB7 \u6700\u4F4E\u8840\u6C27 ${user.watchData.minSpo2Pct}%` : `${signalReport.meanRrValid} \u6B21/\u5206 \xB7 \u8282\u5F8B\u5E73\u7A33`,
    secondaryMetric: !signalReport.hasRespiratoryChannel ? "\u4E25\u7981\u7531 HRV/PRV \u53CD\u63A8\u547C\u5438\u7387" : watchConnected && user.watchData ? `\u591C\u95F4\u8840\u6C27\u5747\u503C ${user.watchData.avgSpo2Pct}%` : `\u4E2A\u4EBA\u547C\u5438\u57FA\u7EBF ${user.baselineRR ?? 15} \u6B21/\u5206`,
    summary: !signalReport.hasRespiratoryChannel ? "example.csv \u4EC5\u5305\u542B\u5FC3\u7387\u4E0E\u8109\u640F\u95F4\u671F\u5217\uFF0C\u7CFB\u7EDF\u8BDA\u5B9E\u964D\u7EA7\u5C55\u793A\uFF0C\u4E0D\u901A\u8FC7 HRV \u53CD\u63A8\u547C\u5438\u7387\u3002" : watchConnected && user.watchData ? `\u884C\u8F66\u547C\u5438\u8282\u5F8B\u8F7B\u5EA6\u6CE2\u52A8\uFF1B\u624B\u8868\u63D0\u793A\u591C\u95F4\u6700\u4F4E\u8840\u6C27 ${user.watchData.minSpo2Pct}%\uFF0C\u5EFA\u8BAE\u5173\u6CE8\u7761\u59FF\u4E0E\u901A\u98CE\u3002` : "\u884C\u8F66\u5168\u7A0B\u72EC\u7ACB\u547C\u5438\u901A\u9053\u7A33\u5B9A\uFF0C\u540E\u6BB5\u51FA\u73B0\u8F7B\u5EA6\u6DF1\u547C\u5438\u5BF9\u6297\u7761\u610F\u7279\u5F81\u3002"
  };
  const sleepUnlocked = watchConnected && !!user.watchData;
  const sleepCard = {
    id: "sleep",
    title: "\u7761\u7720\u4E0E\u663C\u591C\u8282\u5F8B",
    unlocked: sleepUnlocked,
    unlockHint: "\u5F00\u542F\u667A\u80FD\u624B\u8868\u878D\u5408\u540E\u89E3\u9501",
    tierSource: "\u8F66\u7AEF + \u624B\u8868",
    status: !sleepUnlocked ? "building" : (user.watchData?.avgSleepHours ?? 7) < 6 ? "attention" : "optimal",
    primaryMetric: sleepUnlocked ? `\u5747\u7761 ${user.watchData.avgSleepHours} \u5C0F\u65F6` : "\u5F85\u89E3\u9501\uFF08\u9700\u8155\u6234\u6570\u636E\uFF09",
    secondaryMetric: sleepUnlocked ? `\u663C\u591C\u5FC3\u7387\u5DEE ${user.watchData.dayNightHrDiffBpm} bpm \xB7 \u6668\u6E29 ${user.watchData.morningSkinTempDeltaC >= 0 ? "+" : ""}${user.watchData.morningSkinTempDeltaC}\xB0C` : "\u8F66\u7AEF\u4EC5\u8986\u76D6\u884C\u8F66\u65F6\u6BB5\uFF0C\u4E0D\u542B\u591C\u95F4\u7761\u7720",
    summary: sleepUnlocked ? `\u8FD1 14 \u5929\u591C\u95F4\u5E73\u5747\u7761\u7720 ${user.watchData.avgSleepHours} \u5C0F\u65F6\uFF08\u504F\u77ED\uFF09\uFF0C\u4E0E\u65E5\u95F4\u9A7E\u9A76\u75B2\u52B3\u503E\u5411\u9AD8\u5EA6\u543B\u5408\u3002` : "\u63A5\u5165\u5B89\u5353\u53EF\u7A7F\u6234\u8BBE\u5907\u5BFC\u51FA\u6570\u636E\u540E\uFF0C\u81EA\u52A8\u8865\u9F50\u591C\u95F4\u7761\u7720\u65F6\u957F\u4E0E 24 \u5C0F\u65F6\u663C\u591C\u5FC3\u7387\u8282\u5F8B\u3002"
  };
  const chronicUnlocked = hasMedicalHistory && user.medicalHistory.length > 0;
  const hasBp = !!user.watchData?.homeBpSystolic;
  const chronicCard = {
    id: "chronic_special",
    title: chronicUnlocked ? "\u9AD8\u8840\u538B\u4E0E\u4EE3\u8C22\u4E13\u9879" : "\u4E13\u9879\u6162\u75C5\u5173\u6CE8",
    unlocked: chronicUnlocked,
    unlockHint: "\u5BFC\u5165\u4F53\u68C0\u62A5\u544A\u6216\u65E2\u5F80\u75C5\u53F2\u540E\u52A8\u6001\u6FC0\u6D3B",
    tierSource: "\u591A\u6E90 + \u75C5\u53F2",
    status: !chronicUnlocked ? "building" : "attention",
    primaryMetric: chronicUnlocked ? hasBp ? `\u6668\u8D77\u5747\u538B ${user.watchData.homeBpSystolic}/${user.watchData.homeBpDiastolic} mmHg` : user.medicalHistory.join(" \xB7 ") : "\u672A\u89E6\u53D1\uFF08\u65E0\u5DF2\u77E5\u75C5\u53F2\uFF09",
    secondaryMetric: chronicUnlocked ? `\u5DF2\u5173\u8054\uFF1A${user.medicalHistory.join("\u3001")}` : "\u65E0\u75C5\u53F2\u7528\u6237\u9ED8\u8BA4\u6536\u655B\uFF0C\u907F\u514D\u8FC7\u5EA6\u53D1\u6563",
    summary: chronicUnlocked ? "\u5DF2\u6FC0\u6D3B\u9AD8\u8840\u538B\u6668\u5CF0\u8282\u5F8B\u4E0E\u8F7B\u5EA6\u8102\u80AA\u809D\u751F\u6D3B\u7BA1\u7406\u4E13\u9879\uFF0C\u5173\u8054\u300A\u4E2D\u56FD\u9AD8\u8840\u538B\u9632\u6CBB\u6307\u5357\uFF082024\uFF09\u300B\u8F93\u51FA\u4F4E\u98CE\u9669\u5EFA\u8BAE\u3002" : "\u672A\u5F55\u5165\u6162\u75C5\u53F2\u65F6\u4FDD\u6301\u9759\u9ED8\u6298\u53E0\uFF0C\u786E\u4FDD\u5065\u5EB7\u62A5\u544A\u805A\u7126\u9AD8\u53D1\u5177\u8C61\u7EF4\u5EA6\u800C\u975E\u7F57\u5217\u75BE\u75C5\u6E05\u5355\u3002"
  };
  return [cardioCard, fatigueCard, autonomicCard, respCard, sleepCard, chronicCard];
}

// xpeng-health-demo/src/engine/coachVerdict.ts
var COACH_ACTIONS = {
  rest_seat: {
    id: "rest_seat",
    label: "\u5230\u5BB6\u540E\u4E00\u952E\u4F11\u606F\u6A21\u5F0F",
    detail: "\u5230\u8FBE\u540E\u5EA7\u6905\u81EA\u52A8\u653E\u5012\u3001\u6C1B\u56F4\u706F\u8C03\u6697\u3001\u64AD\u62A5\u547C\u5438\u5F15\u5BFC\u8BED\uFF0C\u5E76\u5728 10 \u5206\u949F\u540E\u5B9A\u65F6\u63D0\u9192",
    channel: "cabin"
  },
  cabin_vent: {
    id: "cabin_vent",
    label: "\u4E00\u952E\u5207\u6362\u7A7A\u8C03\u5916\u5FAA\u73AF",
    detail: "\u5EA7\u8231\u5DF2\u5207\u6362\u5916\u5FAA\u73AF\u65B0\u98CE\uFF0C\u7A7A\u8C03\u7EF4\u6301 24\xB0C \u8212\u9002\u98CE\u91CF",
    channel: "cabin"
  },
  nav_service: {
    id: "nav_service",
    label: "\u5BFC\u822A\u5230\u6700\u8FD1\u670D\u52A1\u533A",
    detail: "\u5DF2\u89C4\u5212\u6700\u8FD1\u5B89\u5168\u505C\u9760\u70B9\uFF1A\u524D\u65B9 2.4 km \u670D\u52A1\u533A\uFF0C\u53EF\u8865\u5145\u6C34\u5206\u4E0E\u77ED\u6682\u6D3B\u52A8",
    channel: "nav"
  },
  phone_bedtime: {
    id: "phone_bedtime",
    label: "\u624B\u673A\u7AEF 21:30 \u63A8\u9001\u65E9\u7761\u63D0\u9192",
    detail: "\u5DF2\u6392\u7A0B\uFF1A\u4ECA\u665A 21:30 \u5728\u8F66\u4E3B APP \u63A8\u9001\u65E9\u7761\u63D0\u9192\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88",
    channel: "phone"
  },
  breath_guide: {
    id: "breath_guide",
    label: "\u64AD\u62A5\u547C\u5438\u653E\u677E\u5F15\u5BFC",
    detail: "\u5DF2\u5F00\u542F 4-7-8 \u547C\u5438\u653E\u677E\u8BED\u97F3\u5F15\u5BFC\uFF0C\u5168\u7A0B\u7EA6 2 \u5206\u949F\uFF0C\u65E0\u9700\u770B\u5C4F",
    channel: "cabin"
  },
  seek_care: {
    id: "seek_care",
    label: "\u67E5\u770B\u5C31\u533B\u6307\u5F15",
    detail: "\u5DF2\u5C55\u5F00\u5C31\u533B\u6307\u5F15\uFF1A\u51FA\u73B0\u80F8\u75DB\u3001\u6301\u7EED\u5FC3\u60B8\u3001\u547C\u5438\u56F0\u96BE\u7B49\u75C7\u72B6\uFF0C\u8BF7\u53CA\u65F6\u524D\u5F80\u6B63\u89C4\u533B\u7597\u673A\u6784\u5C31\u8BCA",
    channel: "nav"
  },
  acknowledge: {
    id: "acknowledge",
    label: "\u77E5\u9053\u4E86\uFF0C\u4FDD\u6301\u5F53\u524D\u8282\u594F",
    detail: "\u5DF2\u8BB0\u5F55\u672C\u6B21\u7ED3\u8BBA\uFF0C\u884C\u7A0B\u540E\u4E0D\u518D\u91CD\u590D\u63A8\u9001",
    channel: "cabin"
  },
  view_progress: {
    id: "view_progress",
    label: "\u67E5\u770B\u5EFA\u6863\u8FDB\u5EA6",
    detail: "\u5DF2\u6253\u5F00\u8D8B\u52BF\u4E0E\u591A\u6E90\u9875\uFF0C\u53EF\u67E5\u770B\u57FA\u7EBF\u7D2F\u8BA1\u5929\u6570\u4E0E\u4FE1\u53F7\u8D28\u63A7",
    channel: "nav",
    navTo: "trends_sources"
  }
};
var MODULE_ACTION = {
  cardio: "cabin_vent",
  fatigue: "rest_seat",
  autonomic: "breath_guide",
  respiration: "seek_care",
  sleep: "phone_bedtime",
  chronic_special: "seek_care"
};
var ATTENTION_ORDER = [
  "cardio",
  "fatigue",
  "autonomic",
  "respiration",
  "sleep",
  "chronic_special"
];
function buildCoachVerdict(score, modules) {
  const cardio = modules.find((m) => m.id === "cardio");
  const autonomic = modules.find((m) => m.id === "autonomic");
  const evidence = [];
  if (cardio?.unlocked) evidence.push({ label: "\u5FC3\u7387", value: cardio.primaryMetric });
  if (autonomic?.unlocked) evidence.push({ label: "PRV", value: autonomic.primaryMetric });
  const attention = ATTENTION_ORDER.map((id) => modules.find((m) => m.id === id)).filter((m) => !!m && m.unlocked && m.status === "attention").slice(0, 2).map((m) => ({
    id: m.id,
    title: m.title,
    detail: m.summary,
    action: COACH_ACTIONS[MODULE_ACTION[m.id]]
  }));
  const alert = score.highRiskBypassAlerts[0];
  if (alert) {
    const shortTitle = alert.title.includes("\uFF1A") ? alert.title.split("\uFF1A").pop() ?? alert.title : alert.title;
    return {
      level: "risk",
      headline: `${shortTitle}\uFF0C\u5EFA\u8BAE\u4ECA\u65E5\u590D\u6D4B`,
      evidence,
      primaryAction: COACH_ACTIONS.seek_care,
      attention
    };
  }
  if (score.isColdStartBuilding) {
    return {
      level: "building",
      headline: `\u57FA\u7EBF\u5EFA\u7ACB\u4E2D\uFF08${score.baselineDays}/7 \u5929\uFF09\uFF0C\u6682\u4E0D\u6253\u5206`,
      evidence,
      primaryAction: COACH_ACTIONS.view_progress,
      attention
    };
  }
  if (score.recoveryDirection === "needs_rest") {
    return {
      level: "watch",
      headline: "\u4ECA\u5929\u6062\u590D\u4E0D\u8DB3\uFF0C\u5EFA\u8BAE\u5230\u5BB6\u540E\u4F11\u606F\u5341\u5206\u949F",
      evidence,
      primaryAction: COACH_ACTIONS.rest_seat,
      attention
    };
  }
  if (score.recoveryDirection === "improving") {
    return {
      level: "good",
      headline: "\u4ECA\u5929\u6062\u590D\u5411\u597D\uFF0C\u4FDD\u6301\u5F53\u524D\u8282\u594F",
      evidence,
      primaryAction: COACH_ACTIONS.acknowledge,
      attention
    };
  }
  return {
    level: "good",
    headline: "\u4ECA\u5929\u72B6\u6001\u5E73\u7A33\uFF0C\u65E0\u9700\u7279\u522B\u5904\u7406",
    evidence,
    primaryAction: COACH_ACTIONS.acknowledge,
    attention
  };
}

// xpeng-health-demo/src/engine/watchScore.ts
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

// xpeng-health-demo/src/services/healthReportExport.ts
var esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var num = (v, digits = 1) => v == null || Number.isNaN(v) ? "\u2014" : v.toFixed(digits);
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
function buildDriverReportHtml(args) {
  const { scenario, score, verdict, activeReport, signalReport } = args;
  const reportNo = `HR-DRIVER-${scenario.tripDate.replace(/-/g, "")}`;
  const hrPoints = scenario.signals.filter((s) => s.hr != null);
  const hrValues = hrPoints.map((s) => s.hr);
  const hrLabels = hrPoints.map((s) => s.timestamp);
  const body = `<header>
  <h1>\u4E3B\u9A7E \xB7 \u5065\u5EB7\u62A5\u544A\uFF08\u8F66\u7AEF\u6F14\u793A\u6570\u636E\uFF09</h1>
  <p>
    <span class="tag warn">\u5185\u90E8\u8BC4\u5BA1\u7528\u5BFC\u51FA</span>
    <span class="tag">\u62A5\u544A\u7F16\u53F7 ${esc(reportNo)}</span>
  </p>
  <p class="muted">\u884C\u7A0B ${esc(scenario.tripDate)} ${esc(scenario.tripTimeRange)}\uFF08${scenario.tripDurationMin} \u5206\u949F\uFF09\xB7 \u6570\u636E\u6E90\uFF1A\u8F66\u7AEF\u884C\u7A0B${scenario.user.watchConnected ? " + \u53EF\u7A7F\u6234" : ""}${scenario.user.medicalHistory.length > 0 ? " + \u4F53\u68C0\u62A5\u544A" : ""}</p>
</header>

<section>
  <h2>\u672C\u6B21\u7ED3\u8BBA</h2>
  <div class="hero">
    ${ringSvg(
    score.isColdStartBuilding ? null : score.finalScore,
    score.isColdStartBuilding ? "\u5EFA\u6863\u4E2D" : String(score.finalScore ?? "\u2014"),
    score.isColdStartBuilding ? "\u6682\u4E0D\u6253\u5206" : "\u7EFC\u5408\u8BC4\u5206",
    "#073A78"
  )}
    <div class="txt">
      <div class="headline">${esc(verdict.headline)}</div>
      <p class="muted">\u5FC3\u7387\u6709\u6548\u8986\u76D6\u7387 ${signalReport.hrCoveragePct}% \xB7 \u6709\u6548\u5FC3\u7387\u5747\u503C ${num(signalReport.meanHrValid, 0)} bpm \xB7 ${esc(score.coverageText)}</p>
      <p class="muted">${verdict.evidence.map((e) => `${esc(e.label)}\uFF1A${esc(e.value)}`).join(" \xB7 ")}</p>
    </div>
  </div>
</section>

<section>
  <h2>\u884C\u7A0B\u5FC3\u7387\u5E8F\u5217</h2>
  ${hrValues.length >= 2 ? `<div class="chart">${lineSvg(hrValues, hrLabels, { unit: "bpm", color: "#073A78" })}<div class="muted">${esc(stats(hrValues))}</div></div>` : '<p class="muted">\u672C\u6B21\u884C\u7A0B\u6CA1\u6709\u53EF\u7528\u4E8E\u7ED8\u56FE\u7684\u5FC3\u7387\u5E8F\u5217\u3002</p>'}
  <p class="muted">\u884C\u7A0B\u6570\u636E\u4E3A\u8F66\u7AEF\u80FD\u529B\u6F14\u793A\u6570\u636E\uFF0C\u4E0D\u5BF9\u5E94\u4EFB\u4F55\u771F\u5B9E\u53D7\u8BD5\u8005\u3002</p>
</section>

<section>
  <h2>\u6570\u636E\u5BA2\u89C2\u4E8B\u5B9E</h2>
  <p>${esc(activeReport.facts)}</p>
</section>

<section>
  <h2>\u5EFA\u8BAE\u4E0E\u884C\u52A8</h2>
  <ul>
    ${activeReport.actionableAdvice.map((a) => `<li>${esc(a.text)}${a.citation ? `<div class="muted">\u4F9D\u636E\uFF1A${esc(a.citation)}</div>` : ""}</li>`).join("\n    ")}
  </ul>
</section>

<footer>
  <p>${esc(activeReport.medicalBoundary)}</p>
  <p>\u672C\u6587\u4EF6\u7531\u6F14\u793A\u7CFB\u7EDF\u751F\u6210\uFF0C\u4EC5\u4F5C\u5065\u5EB7\u8D8B\u52BF\u53C2\u8003\uFF0C\u4E0D\u6784\u6210\u4E34\u5E8A\u8BCA\u65AD\u6216\u6CBB\u7597\u4F9D\u636E\u3002\u5BFC\u51FA\u5185\u5BB9\u4E3A\u5185\u90E8\u8BC4\u5BA1\u7528\u3002</p>
</footer>`;
  return pageShell("\u4E3B\u9A7E \xB7 \u5065\u5EB7\u62A5\u544A\uFF08\u8F66\u7AEF\u6F14\u793A\u6570\u636E\uFF09", body);
}
function driverReportFileName(scenario) {
  return `\u5065\u5EB7\u62A5\u544A_\u4E3B\u9A7E\u8F66\u7AEF\u6F14\u793A_${scenario.tripDate.replace(/-/g, "")}.html`;
}

// _build/export_driver_entry.ts
var outDir = "D:/\u684C\u9762/HealthCopilot_V1_80a44f0/_build/export_preview";
fs.mkdirSync(outDir, { recursive: true });
for (const id of ["S1", "S2", "S4"]) {
  const sc = DEMO_SCENARIOS[id];
  const processed = processSignals(sc.signals);
  const user = sc.user;
  const hasMedical = user.medicalHistory.length > 0;
  const score = computeDualTrackScore({
    user,
    signalReport: processed.report,
    watchConnected: user.watchConnected,
    watchOfflineDays: 0,
    hasMedicalHistory: hasMedical
  });
  const modules = buildHealthModuleCards(user, processed.report, score, user.watchConnected, hasMedical);
  const verdict = buildCoachVerdict(score, modules);
  const html = buildDriverReportHtml({
    scenario: sc,
    score,
    verdict,
    activeReport: sc.aiReportTemplates["10B_STANDARD"],
    signalReport: processed.report
  });
  const file = path.join(outDir, driverReportFileName(sc));
  fs.writeFileSync(file, html, "utf8");
  console.log(`${id} -> ${path.basename(file)}  bytes=${Buffer.byteLength(html, "utf8")}  svg=${(html.match(/<svg/g) ?? []).length}`);
}
