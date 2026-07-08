window.BENCHMARK_DATA = {
  "lastUpdate": 1783523004927,
  "repoUrl": "https://github.com/codehornets/repomix",
  "entries": {
    "Repomix Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8d3f65fda5baa9d0feb05fc5fdd289669da70b5",
          "message": "Merge pull request #1706 from yamadashy/fix/website-ssrf-lfi-clone-url-validation",
          "timestamp": "2026-07-06T01:09:36+09:00",
          "tree_id": "6ea66f8a426dbf10298a99821d705d261dc27581",
          "url": "https://github.com/codehornets/repomix/commit/d8d3f65fda5baa9d0feb05fc5fdd289669da70b5"
        },
        "date": 1783523004260,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 602,
            "range": "±95",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 551ms, Q3: 646ms\nAll times: 526, 530, 533, 536, 541, 550, 551, 551, 555, 556, 559, 562, 563, 569, 594, 602, 612, 621, 625, 627, 638, 642, 646, 648, 697, 720, 822, 830, 833, 1221ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 881,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 868ms, Q3: 889ms\nAll times: 856, 857, 861, 862, 865, 868, 869, 873, 873, 878, 881, 881, 883, 885, 889, 889, 890, 891, 893, 897ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 661,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 651ms, Q3: 666ms\nAll times: 644, 646, 646, 647, 648, 651, 654, 654, 657, 659, 661, 662, 663, 664, 664, 666, 668, 670, 671, 674ms"
          }
        ]
      }
    ]
  }
}