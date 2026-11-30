# 站点内容规则（实验站）

这篇文档记录「哪篇文章出现在哪」的判定，页面脚本 `assets/app.js` 与构建脚本 `tools/build_static.py` 必须保持一致。

## 三个正交的开关

| 字段 | 取值 | 含义 |
| --- | --- | --- |
| `status` | `serial` / `done` / `hidden` | 连载中 / 已完结 / 下架（不公开）。旧值 `archived` 仍可读，等同 `hidden` |
| `archive` | `false` | 不进归档页；`true` 或缺省表示进归档 |
| `hideHome` / `hideList` | `true` | 从首页最近更新 / 文章列表撤下 |
| `origin` | `ai` | AI 生成；`ai生成` 标签是存量数据的兜底 |

## 判定函数

- `isZhoubao(post)`：`series === '戈壁滩周报汇总'` 或 `kind === 'zhoubao'`。周报不参与常规列表、首页、归档。
- `isAiPost(post)`：`origin === 'ai'` 或含 `ai生成` 标签。
- `isOriginalPost(post)`：非周报、非 AI。**首页最近更新与编年归档只收这类。**
- `isArchivedPost(post)`：`isOriginalPost` 且 `archive !== false`。

## 每个页面的取数

- 首页最近更新：`publicPosts()` → `isOriginalPost` → 系列 `home !== false` → `!hideHome`，取最新 3 篇。
- 文章列表 / 系列页 / 搜索：`listPosts()`（去掉有独立页面的系列与 `hideList`）。
- 系列页：普通系列列文章链接；周报这类带独立页面的系列只渲染一个栏目入口，链接到 `column.html?s=戈壁滩周报汇总`（往期全部稿件），不展开文章。
- 栏目页 `column.html?s=戈壁滩周报汇总`：只列周报文章，按期号排序（默认「按期号」），带期号/标签筛选与排序模块；周报页的「全部稿件 →」指向这里。周报文章只在这两个页面出现。
- 归档页：`publicPosts()` → `isArchivedPost`（静态 noscript 索引同规则）。
- `feed.xml`：非周报、非下架（AI 文章仍在 RSS 里，若要收窄改这里）。
- `zhoubao.xml`：周报子集。

## 写作台

- 发布面板的「不进归档页」勾选写入 `archive: false`；设置面板的「展示位置」可以分别控制 首页 / 文章列表 / 归档页。
- 「状态」下拉里的「下架」写入 `status: hidden`。

```bash
# 改完规则后在本机验证
cd C:/Users/15308/Desktop/实习安排/戈壁滩-实验
python tools/build_static.py && python tools/check_static.py
```