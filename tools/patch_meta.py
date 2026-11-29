#!/usr/bin/env python3
"""Add site-level OG/Twitter/RSS metadata and a footer RSS link."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://baeprial.github.io'
PAGES = {
    'index.html': ('戈壁滩', '戈壁滩，憬刀的博客。', '/', 'website'),
    'articles.html': ('文章 · 戈壁滩', '按时间排列的戈壁滩文章。', '/articles.html', 'website'),
    'series.html': ('系列 · 戈壁滩', '按系列归档的戈壁滩文章。', '/series.html', 'website'),
    'about.html': ('个人 · 戈壁滩', '关于憬刀。', '/about.html', 'website'),
    'post.html': ('阅读 · 戈壁滩', '戈壁滩的文章阅读页。', '/post.html', 'article'),
}


def block(title: str, description: str, path: str, kind: str) -> str:
    image = SITE + '/assets/og-image.png'
    url = SITE + path
    lines = [
        '<!-- og-share -->',
        f'<meta property="og:site_name" content="戈壁滩">',
        f'<meta property="og:type" content="{kind}">',
        f'<meta property="og:title" content="{title}">',
        f'<meta property="og:description" content="{description}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{image}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{title}">',
        f'<meta name="twitter:description" content="{description}">',
        f'<meta name="twitter:image" content="{image}">',
        f'<link rel="canonical" href="{url}">',
        f'<link rel="alternate" type="application/rss+xml" title="戈壁滩 RSS" href="{SITE}/feed.xml">',
    ]
    if kind == 'article':
        lines.insert(7, '<meta property="article:published_time" content="">')
    lines.append('<!-- /og-share -->')
    return '\n'.join(lines)


def main() -> None:
    for filename, (title, description, path, kind) in PAGES.items():
        file = ROOT / filename
        text = file.read_text(encoding='utf-8')
        if '<!-- og-share -->' not in text:
            text = text.replace('</head>', '\n'.join([block(title, description, path, kind), '</head>']))
        old_footer = '<span><a href="articles.html">文章</a> · <a href="about.html">个人</a></span>'
        new_footer = '<span><a href="articles.html">文章</a> · <a href="about.html">个人</a> · <a href="feed.xml">RSS</a></span>'
        text = text.replace(old_footer, new_footer)
        file.write_text(text, encoding='utf-8')
        print('patched', filename)


if __name__ == '__main__':
    main()
