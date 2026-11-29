window.GOBI_POSTS = [
  {
    "slug": "field-notes",
    "title": "把博客当成一块试验田",
    "date": "2026-11-30",
    "series": "站务",
    "tags": [
      "写作",
      "博客"
    ],
    "summary": "戈壁滩的第一篇文章，顺便记录这次改版想留下的东西。",
    "body": "<p>换一个地方写字，先不急着把它做成“正式博客”。这里更像一块试验田：版式、筛选、阅读节奏，都可以先在这里跑一遍。</p><h2>先留下能看懂的东西</h2><p>页面不需要证明自己很复杂。标题、日期、标签、简介，能让人决定读不读，就够了。剩下的空间留给正文。</p><blockquote><p>页面不需要证明自己很复杂。它只需要诚实，能随时推倒重来。</p></blockquote><h2>接下来</h2><p>把文章总览、阅读页和筛选真的用起来，再决定哪些东西值得长期留下。现在先写，先读。</p>"
  },
  {
    "slug": "11-29-blog",
    "title": "11.29，第一篇blog日记",
    "date": "2026-11-29",
    "series": "写作散文",
    "tags": [
      "随笔",
      "日记"
    ],
    "summary": "1234567",
    "body": "<p class=\"article-lead\">1234567</p><p>今天，我设计了我的blog网站，目前仍然是半成品。</p>\n<aside class=\"author-note\"><p><strong>作者的话</strong></p><p>看看成不成</p></aside>"
  },
  {
    "slug": "python-notes",
    "title": "用 Python 整理我的读书笔记",
    "date": "2026-11-18",
    "series": "Python",
    "tags": [
      "Python",
      "工具",
      "笔记"
    ],
    "summary": "一个很小的脚本，把散在不同文件里的摘录收进一张表。",
    "body": "<p>读书笔记最大的麻烦不是写，是之后找不到。文件名一变，摘录就散在几个文件夹里。写个脚本把它们收在一处，至少能先看见全貌。</p><h2>只做三件事</h2><p>遍历目录、读取文本、输出 CSV。暂时不需要数据库，也不需要界面。</p><pre><code>from pathlib import Path\nimport csv\n\nrows = []\nfor path in Path('notes').glob('*.md'):\n    rows.append({'file': path.name, 'text': path.read_text()[:80]})\n\nwith open('index.csv', 'w', newline='') as f:\n    writer = csv.DictWriter(f, fieldnames=['file', 'text'])\n    writer.writeheader()\n    writer.writerows(rows)</code></pre><p>先把流程跑通，再谈整理得漂不漂亮。工具的价值是减少一次打开文件夹的动作，而不是多一个需要维护的系统。</p>"
  },
  {
    "slug": "october-rain",
    "title": "十月的雨",
    "date": "2026-10-12",
    "series": "生活",
    "tags": [
      "随笔",
      "天气"
    ],
    "summary": "下雨天适合把没做完的事往后挪一点。",
    "body": "<p>十月的雨下得很慢。窗外的声音被雨分成很多层，隔着玻璃听，像有人在很远的地方翻纸。</p><p>这种天气不适合做决定。适合把水烧开，把没读完的那几页读完，然后承认今天只完成了这么多。</p><blockquote><p>雨没有催我。它只是把时间拉长了一点。</p></blockquote><p>晚上雨停，路面还亮着。明天再出门。</p>"
  },
  {
    "slug": "slow-reading",
    "title": "慢读一本书",
    "date": "2026-09-28",
    "series": "阅读",
    "tags": [
      "阅读",
      "笔记"
    ],
    "summary": "不追进度以后，读书才重新变成一件可以停下来的事。",
    "body": "<p>以前读书总想“读完”。页数变成进度条，读到一半就开始计算还剩多少。后来干脆不设目标，一次只读一章。</p><h2>留下痕迹</h2><p>在页边写日期，在空白处记下当时在想什么。过几个月再翻，能看见自己是怎么变的。</p><p>读得慢不等于读得少。它只是把一本书从“已读”变回一段经历。</p>"
  },
  {
    "slug": "css-index-card",
    "title": "用 CSS 做一张索引卡",
    "date": "2026-09-17",
    "series": "前端",
    "tags": [
      "CSS",
      "设计"
    ],
    "summary": "不用图片，只用网格、边框和一点点留白。",
    "body": "<p>索引卡的好处是信息有固定的位置：标题在上，日期在下，标签靠边。版式一旦固定，读起来就不需要重新适应。</p><h2>网格比绝对定位可靠</h2><p>用两列网格把日期和正文分开，行高交给内容决定。窗口变窄时只改列数，不重写整个布局。</p><pre><code>.entry {\n  display: grid;\n  grid-template-columns: 5rem minmax(0, 1fr);\n  gap: 1.25rem;\n  border-bottom: 1px solid var(--line);\n}</code></pre><p>最后只保留一条分隔线。卡片本身不需要阴影，边界已经足够清楚。</p>"
  }
];
