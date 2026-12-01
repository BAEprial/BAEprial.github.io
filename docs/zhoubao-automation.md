# 戈壁滩周报 · 采集与出刊

## 一、节奏

- **每天 21:00**：外网、中文两个采集器各跑一次，把候选写进 Obsidian 同一仓库，供 AI 筛选。
- **每天 23:30**：兜底任务把当天写好的素材同步进实验站（`zhoubao_sync.py --push` + 重建静态产物），接着同步进 blog 并推送线上站（`zhoubao_publish_online.py --push`）。
- **每周二 21:30**：出刊任务重跑同步并提交；本周（周二起算）的稿子归入当期，目标 12 条：论文 4 + 外网 4 + 中文 4。
- 期号：第 001 期 = 2026-11-26–11-30（12 篇，已冻结，不再追加）；此后每 7 天一期，第 002 期从 2026-12-01 起算、2026-12-08 出刊。`edition_of(day) = (day − 2026-12-01) // 7 + 2`，与 `zhoubao.html?e=N` 对应。
- 论文推送同步改成每周 4 篇，与外网、中文同一批出刊。

## 二、来源（已实测）

### 外网（world）

| 来源 | 入口 | 状态 | 主要栏目 |
| --- | --- | --- | --- |
| Hacker News | Firebase topstories + item | 可用 | ai / tech |
| Ars Technica | RSS | 可用 | tech |
| MIT Technology Review | RSS | 可用 | ai / tech |
| Wired | RSS | 可用 | tech |
| The Atlantic | RSS | 可用 | society / politics |
| Aeon | RSS | 可用 | society / arts |
| Artforum | RSS | 可用 | arts / painting |
| Foreign Affairs | RSS | 可用 | politics |
| Nature | RSS | 可用 | tech / society |

### 中文网（cn）

| 来源 | 入口 | 状态 | 主要栏目 |
| --- | --- | --- | --- |
| 澎湃新闻 | RSS | 可用 | society / politics |
| 端传媒 | RSS | 可用 | politics / society |
| 纽约时报中文网 | RSS | 可用 | politics / society |
| Solidot | RSS | 可用 | tech / ai |
| 少数派 | RSS | 可用 | tech |

不可用：36氪 RSS（返回的不是 XML）、虎嗅（超时）、知乎热榜 RSSHub（403）、The Guardian / Politico / Reddit（本机 403）。

## 三、目录约定（Obsidian 同一仓库）

```
D:\obsidian总仓库\每日自动化任务\
├─ 论文笔记\              # 已有，按日期分目录
└─ 周报素材\
   ├─ 外网\YYYY-MM-DD-<slug>.md
   └─ 中文\YYYY-MM-DD-<slug>.md
```

素材 md 的 front matter：

```yaml
---
title: 中文标题（AI 改写，不照抄）
source: Ars Technica
url: https://…
published: 2026-12-01
section: politics | ai | tech | arts | painting | society
tags: [ai生成, 外网热点, 政治]
summary: 100–200 字中文摘要，说清发生了什么、为什么值得看
score: 7
---
```

## 四、脚本

1. `tools/zhoubao_collect.py --source world|cn`
   拉取上表来源，按栏目关键词打分、去重，写 `data/zhoubao-candidates-<source>.json`（每边约 40 条）。
2. AI 读取候选 JSON，按栏目平衡挑 4 条，写素材 md（含摘要）。
3. `tools/zhoubao_sync.py --push`
   读素材 md + 论文笔记，生成 `posts/*.md`、`data/posts.js`、`data/zhoubao-editions.js`，期号 JSON 写回备份仓库；`--push` 时提交推送实验站与备份仓库。
4. `tools/zhoubao_publish_online.py --push`
   把周报正文（`paper-` / `w-` / `c-` 前缀的 `posts/*.md`）与 `data/zhoubao-editions.js` 同步进 blog 仓库，重建静态产物（feed / sitemap / share / zhoubao.xml）后提交推送线上站；blog 自有文章与系列不受影响，无改动时跳过提交。

## 五、页面

- `zhoubao.html` 每期三块：论文 / 外网 / 中文，各 4 条；头条从本期分数最高的一条里选。
- 文章页的周报内容都「← 返回周报」回到本期。
- 「文章」列表不展示周报内容，只在周报页与系列页出现。

## 六、发布与备份

- 备份仓库：<https://github.com/BAEprial/zhoubao>（`latest.json` + `editions/NNN.json` + `candidates/YYYY-MM-DD-*.json`）。
- 发布链路三处：实验站 `BAEprial/gobi-lab`（8772）、备份仓库 `BAEprial/zhoubao`、线上站 `baeprial.github.io`（由 blog 仓库推送；本地不再起 8768 预览）。
- 计划任务：采集 每天 21:00；出刊 每周二 21:30（首次 2026-12-08）；兜底 每天 23:30。出刊与兜底都会把本期推到线上站。

## 七、内容口径

- 只做摘要 + 原文链接 + 来源署名，不整篇转载。
- 政治、社会类只陈述事实与背景，不做立场输出；敏感内容宁可不上。
- 同一事件多源命中时只保留一条，并注明多源。

## 版式轮换（zhoubao.js）

- 常规期：A（头条 + 三板块）/ B（左头条 + 右简讯）/ E（杂志封面式），按「期号 + 日期」的种子在三种里选，同一期刷新不变。
- 特别版：每 4 期（第 004、008…期）改用 C（四栏密排）/ F（五栏文字报）/ G（目录式头版）。
- 调试：URL 加 `?layout=a|b|c|e|f|g` 可强制某一种版式，用于预览与排错。
- 版式字母会显示在期号行（A 版不显示，保持干净）。
