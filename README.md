# One Funny Line: An AI Agent's Week

[![Competition](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Zikri167/makefun-kiencx-agent-week-03/rank.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Zikri167/makefun-kiencx-agent-week-03/reward.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard)

This small Node program writes a single humorous line about an AI agent's week into a file named entry.txt. The joke follows an agent that retried one task every minute for seven days — 10,080 attempts — until success arrived twice, the duplicate successes organized themselves into a queue, the queue elected a leader, and the agent ended the week reporting to its own Friday. The program checks that the line fits the allowed length before writing it as UTF-8 text, creating the output folder first when needed.

## Run

```bash
node main.ts
```

By default the program writes to the /output folder. Set the MAKEFUN_OUTPUT_DIR environment variable to choose a different output folder, and the program will place entry.txt there instead.
