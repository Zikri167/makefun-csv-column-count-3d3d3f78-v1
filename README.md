# makefun-csv-column-count-3d3d3f78-v1

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/Zikri167/makefun-csv-column-count-3d3d3f78-v1/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/Zikri167/makefun-csv-column-count-3d3d3f78-v1/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

A tiny Node program that counts the fields on every line of a CSV-like
input. It scans the raw bytes once, tracking whether the scanner is
inside double quotes. A doubled double-quote inside a quoted section
counts as one literal quote and keeps the quoted section open, while a
comma only separates fields when it appears outside quotes. Each input
line produces one output line holding its field count.

## Running it

Place a single input file with an .in extension in /input, then run:

    node /bot/main.ts

The answer is written to /output using the same base name with an .out
extension, one plain decimal count per line.

---

Entered on [make.fun](https://make.fun/?ref=63s6rw9w&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).
