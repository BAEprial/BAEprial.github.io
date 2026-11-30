# -*- coding: utf-8 -*-
"""构建产物自检：RSS、sitemap、noscript 索引。本地和 CI 共用。"""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ATOM = 'http://www.w3.org/2005/Atom'
SITEMAP = 'http://www.sitemaps.org/schemas/sitemap/0.9'

errors = []


def check_feed(name: str) -> list[str]:
    path = ROOT / name
    if not path.exists():
        errors.append(f'{name} 不存在')
        return []
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as exc:
        errors.append(f'{name} 解析失败：{exc}')
        return []
    channel = root.find('channel')
    if channel is None:
        errors.append(f'{name} 缺 channel')
        return []
    items = channel.findall('item')
    if not items:
        errors.append(f'{name} 没有任何条目')
    if channel.find(f'{{{ATOM}}}link') is None:
        errors.append(f'{name} 缺 atom:link self')
    guids = []
    for item in items:
        for tag in ('title', 'link', 'pubDate', 'guid'):
            if item.find(tag) is None:
                errors.append(f'{name} 条目缺 {tag}')
        guid = item.findtext('guid') or item.findtext('link') or ''
        guids.append(guid)
    return guids


def main() -> int:
    feed = check_feed('feed.xml')
    zhoubao = check_feed('zhoubao.xml')
    overlap = set(feed) & set(zhoubao)
    if overlap:
        errors.append(f'feed.xml 与 zhoubao.xml 有 {len(overlap)} 条重复')

    sitemap_path = ROOT / 'sitemap.xml'
    if not sitemap_path.exists():
        errors.append('sitemap.xml 不存在')
    else:
        try:
            root = ET.parse(sitemap_path).getroot()
            if len(root.findall(f'{{{SITEMAP}}}url')) == 0:
                errors.append('sitemap.xml 没有 url')
        except ET.ParseError as exc:
            errors.append(f'sitemap.xml 解析失败：{exc}')

    for name in ('archive.html', 'tags.html'):
        text = (ROOT / name).read_text(encoding='utf-8') if (ROOT / name).exists() else ''
        if '<!-- static-index -->' not in text:
            errors.append(f'{name} 缺 static-index 标记')
        elif '<li>' not in text.split('<!-- static-index -->', 1)[1]:
            errors.append(f'{name} 的 noscript 目录是空的')

    print(f'feed.xml {len(feed)} 条 · zhoubao.xml {len(zhoubao)} 条（无重叠）')
    if errors:
        for item in errors:
            print('FAIL ' + item)
        return 1
    print('静态产物自检通过')
    return 0


if __name__ == '__main__':
    sys.exit(main())
