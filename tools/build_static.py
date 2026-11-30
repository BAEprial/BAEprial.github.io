#!/usr/bin/env python3
"""Generate RSS, share pages, sitemap, and robots.txt from data/posts.js."""
from __future__ import annotations

import datetime as dt
import email.utils
import html
import json
import re
import urllib.parse
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://baeprial.github.io'

# 周报属于「副刊」，单独一条 RSS；判断方式暂时沿用 series 名（kind 字段落地后换成 post['kind']）
ZHOUBAO_SERIES = '戈壁滩周报汇总'
AI_TAG = 'ai生成'


# status 的旧值 'archived' 语义是「下架不公开」，现在统一叫 'hidden'，读取时兼容旧值。
HIDDEN_STATUSES = ('archived', 'hidden')


def is_hidden(post: dict) -> bool:
    return post.get('status') in HIDDEN_STATUSES


def is_zhoubao(post: dict) -> bool:
    return post.get('series') == ZHOUBAO_SERIES or post.get('kind') == 'zhoubao'

def is_ai_post(post: dict) -> bool:
    return post.get('origin') == 'ai' or AI_TAG in (post.get('tags') or [])

def is_original(post: dict) -> bool:
    """与 assets/app.js 的 isOriginalPost 一致：非周报、非 AI、非下架。"""
    return not is_hidden(post) and not is_zhoubao(post) and not is_ai_post(post)

def is_archived_post(post: dict) -> bool:
    """与 assets/app.js 的 isArchivedPost 一致：原创，且没有显式勾「不进归档」。"""
    return is_original(post) and post.get('archive') is not False


def load_array(name: str) -> list:
    filename = {'GOBI_POSTS': 'posts.js', 'GOBI_SERIES': 'series.js'}.get(name, 'posts.js')
    text = (ROOT / 'data' / filename).read_text(encoding='utf-8')
    match = re.search(r'window\.' + re.escape(name) + r'\s*=\s*(\[[\s\S]*?\])\s*;\s*$', text)
    if not match:
        raise SystemExit('cannot parse data/posts.js')
    return json.loads(match.group(1))


def plain(value: str) -> str:
    value = re.sub(r'<(script|style)[\s\S]*?</\1>', ' ', value or '', flags=re.I)
    value = re.sub(r'<[^>]+>', ' ', value)
    value = html.unescape(value)
    return re.sub(r'\s+', ' ', value).strip()


def summary_of(post: dict) -> str:
    summary = (post.get('summary') or '').strip()
    return summary or plain(post.get('body', ''))[:180]


def absolute_assets(value: str) -> str:
    def repl(match: re.Match) -> str:
        attr, quote, path = match.group('attr'), match.group('quote'), match.group('path').lstrip('/')
        return f'{attr}={quote}{SITE}/{path}{quote}'
    return re.sub(r'(?P<attr>src|href)=(?P<quote>["\'])(?P<path>/?assets/[^"\']+)(?P=quote)', repl, value or '')


def date_time(value: str, hour: int = 0) -> dt.datetime:
    try:
        day = dt.datetime.strptime(value, '%Y-%m-%d')
    except (TypeError, ValueError):
        day = dt.datetime.now()
    return day.replace(hour=hour, minute=0, second=0, tzinfo=dt.timezone(dt.timedelta(hours=8)))


def rfc822(value: str) -> str:
    return email.utils.format_datetime(date_time(value))


def iso8601(value: str) -> str:
    return date_time(value).isoformat()


def post_url(slug: str) -> str:
    return f'{SITE}/post.html?p={urllib.parse.quote(slug)}'


def build_feed(posts: list[dict], *, title: str, description: str, link: str, feed_name: str) -> str:
    posts = sorted(
        [post for post in posts if not is_hidden(post)],
        key=lambda item: item.get('date', ''), reverse=True,
    )
    latest = posts[0]['date'] if posts else dt.date.today().isoformat()
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
        '<channel>',
        f'<title>{xml_escape(title)}</title>',
        f'<link>{link}</link>',
        f'<description>{xml_escape(description)}</description>',
        '<language>zh-CN</language>',
        f'<lastBuildDate>{rfc822(latest)}</lastBuildDate>',
        f'<atom:link href="{SITE}/{feed_name}" rel="self" type="application/rss+xml"/>',
    ]
    for post in posts[:30]:
        body = absolute_assets(post.get('body', '')).replace(']]>', ']]]]><![CDATA[>')
        lines.extend([
            '<item>',
            f'<title>{xml_escape(post.get("title", ""))}</title>',
            f'<link>{xml_escape(post_url(post.get("slug", "")))}</link>',
            f'<guid isPermaLink="true">{xml_escape(post_url(post.get("slug", "")))}</guid>',
            f'<pubDate>{rfc822(post.get("date", ""))}</pubDate>',
            f'<description>{xml_escape(summary_of(post))}</description>',
            f'<content:encoded><![CDATA[{body}]]></content:encoded>',
        ])
        if post.get('series'):
            lines.append(f'<category>{xml_escape(post["series"])}</category>')
        for tag in post.get('tags', []):
            lines.append(f'<category>{xml_escape(tag)}</category>')
        lines.append('</item>')
    lines.extend(['</channel>', '</rss>', ''])
    return '\n'.join(lines)


def build_share(post: dict) -> str:
    slug = post.get('slug', '')
    title = post.get('title', '无标题')
    desc = summary_of(post)
    url = post_url(slug)
    target = f'../post.html?p={urllib.parse.quote(slug)}'
    image = f'{SITE}/assets/og-image.png'
    return f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} · 戈壁滩</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="{html.escape(post_url(slug))}">
<meta property="og:site_name" content="戈壁滩">
<meta property="og:type" content="article">
<meta property="og:title" content="{html.escape(title)} · 戈壁滩">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{html.escape(url)}">
<meta property="og:image" content="{image}">
<meta property="article:published_time" content="{iso8601(post.get('date', ''))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(title)} · 戈壁滩">
<meta name="twitter:description" content="{html.escape(desc)}">
<meta name="twitter:image" content="{image}">
<meta http-equiv="refresh" content="0; url={html.escape(target)}">
<style>body{{max-width:720px;margin:16vh auto;padding:0 28px;background:#f7f3ea;color:#181818;font-family:"Noto Serif SC","Songti SC",serif;line-height:1.8}}h1{{font-size:2.3rem;line-height:1.15;letter-spacing:-.04em;margin:0 0 1rem}}p{{color:#6a5f58}}a{{color:#9f2b23}}</style>
</head>
<body>
<h1>{html.escape(title)}</h1>
<p>{html.escape(desc)}</p>
<p><a href="{html.escape(target)}">正在打开文章 ↗</a></p>
<script>location.replace({json.dumps(target)});</script>
</body>
</html>
'''


def build_sitemap(posts: list[dict]) -> str:
    # 固定页的 lastmod 取最新文章日期，避免写死日期后不再更新
    latest = max((post.get('date', '') for post in posts), default='') or '2026-11-30'
    urls = [
        (f'{SITE}/', latest),
        (f'{SITE}/articles.html', latest),
        (f'{SITE}/series.html', latest),
        (f'{SITE}/about.html', latest),
        (f'{SITE}/archive.html', latest),
        (f'{SITE}/tags.html', latest),
        (f'{SITE}/zhoubao.html', latest),
    ] + [(post_url(post.get('slug', '')), post.get('date', latest)) for post in posts]
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url, lastmod in urls:
        lines += ['  <url>', f'    <loc>{xml_escape(url)}</loc>', f'    <lastmod>{lastmod}</lastmod>', '  </url>']
    lines += ['</urlset>', '']
    return '\n'.join(lines)


def build_papers_index(posts: list[dict]) -> str:
    series = load_array('GOBI_SERIES')
    name = ''
    for item in series:
        if isinstance(item, dict) and item.get('page') == 'papers.html':
            name = item.get('name', '')
            break
    items = []
    count = 0
    for post in posts:
        if not name or post.get('series') != name:
            continue
        count += 1
        date = post.get('date', '').replace('-', '.')
        title = html.escape(post.get('title', ''))
        href = 'post.html?p=' + urllib.parse.quote(post.get('slug', ''))
        items.append(f'<a href="{href}">{date} · {title}</a>')
    return _noscript_box(f'共 {count} 篇，按日期倒序。', items)



INDEX_START = '<!-- static-index -->'
INDEX_END = '<!-- /static-index -->'


def _noscript_box(lead: str, items: list[str]) -> str:
    rows = ''.join(f'<li>{item}</li>' for item in items)
    return ('<noscript><div class="static-index">'
            f'<p class="static-note">{html.escape(lead)}</p>'
            f'<ul>{rows}</ul></div></noscript>')


def build_archive_index(posts: list[dict]) -> str:
    posts = [post for post in posts if is_archived_post(post)]
    items = []
    for post in posts:
        date = post.get('date', '').replace('-', '.')
        title = html.escape(post.get('title', ''))
        href = 'post.html?p=' + urllib.parse.quote(post.get('slug', ''))
        extra = [post.get('series') or '散篇'] + list(post.get('tags', []))
        meta = ' / '.join(html.escape(value) for value in extra if value)
        items.append(f'<a href="{href}">{html.escape(date)} · {title}</a> <span class="static-tags">{meta}</span>')
    return _noscript_box(f'共 {len(posts)} 篇，按日期倒序，下面是不需要 JavaScript 的目录。', items)


def build_tag_index(posts: list[dict]) -> str:
    # 与 assets/app.js 的 listPosts() 保持一致：带 page 的系列（周报）和 hideList 不进标签目录
    series = {item.get('name'): item for item in load_array('GOBI_SERIES') if isinstance(item, dict)}
    posts = [
        post for post in posts
        if not (series.get(post.get('series')) or {}).get('page') and not post.get('hideList')
    ]
    counts: dict[str, int] = {}
    for post in posts:
        for tag in post.get('tags', []):
            counts[tag] = counts.get(tag, 0) + 1
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    items = [
        f'<a href="articles.html?incTags={urllib.parse.quote(tag)}">{html.escape(tag)}</a> <span class="static-tags">{count} 篇</span>'
        for tag, count in ordered
    ]
    return _noscript_box(f'共 {len(ordered)} 个标签，按篇数倒序，下面是不需要 JavaScript 的目录。', items)


def inject_index(name: str, block: str) -> None:
    path = ROOT / name
    text = path.read_text(encoding='utf-8')
    pattern = re.compile(re.escape(INDEX_START) + r'[\s\S]*?' + re.escape(INDEX_END))
    if not pattern.search(text):
        return
    text = pattern.sub(lambda _: INDEX_START + block + INDEX_END, text, count=1)
    path.write_text(text, encoding='utf-8')


def main() -> None:
    posts = load_array('GOBI_POSTS')
    posts.sort(key=lambda item: item.get('date', ''), reverse=True)
    (ROOT / 'feed.xml').write_text(build_feed(
        [post for post in posts if not is_zhoubao(post)],
        title='戈壁滩',
        description='写点东西，学点 Python。',
        link=SITE + '/',
        feed_name='feed.xml',
    ), encoding='utf-8')
    (ROOT / 'zhoubao.xml').write_text(build_feed(
        [post for post in posts if is_zhoubao(post)],
        title='戈壁滩周报',
        description='把值得看的论文、外网与中文报道，印成一期报纸。',
        link=SITE + '/zhoubao.html',
        feed_name='zhoubao.xml',
    ), encoding='utf-8')
    (ROOT / 'sitemap.xml').write_text(build_sitemap(posts), encoding='utf-8')
    (ROOT / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: ' + SITE + '/sitemap.xml\n', encoding='utf-8')
    share_dir = ROOT / 'share'
    share_dir.mkdir(exist_ok=True)
    valid = {post.get('slug') for post in posts}
    for old in share_dir.glob('*.html'):
        if old.stem not in valid:
            old.unlink()
    for post in posts:
        (share_dir / (post.get('slug', '') + '.html')).write_text(build_share(post), encoding='utf-8')
    inject_index('archive.html', build_archive_index(posts))
    inject_index('tags.html', build_tag_index(posts))
    print(f'built feed.xml, zhoubao.xml, sitemap.xml, robots.txt, {len(posts)} share pages')
    print('built static indexes for archive.html and tags.html')


if __name__ == '__main__':
    main()
