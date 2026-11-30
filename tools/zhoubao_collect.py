#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""采集外网 / 中文网的热点候选，输出 JSON 供 AI 筛选与写摘要。

用法：
    python tools/zhoubao_collect.py --source world
    python tools/zhoubao_collect.py --source cn
结果写在 data/zhoubao-candidates-<source>.json，字段：
    title / link / source / published / section / score
"""

import argparse
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / 'data'

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36'}

# 栏目：政治 / ai / 科技 / 文艺 / 绘画 / 社会学
CATEGORY_WORDS = {
    'politics': ['election', 'government', 'policy', 'senate', 'congress', 'parliament', 'diplomacy', 'war', 'sanction', 'minister', 'president', '政治', '政府', '选举', '外交', '政策', '立法', '制裁'],
    'ai': ['ai ', 'a.i.', 'artificial intelligence', 'llm', 'model', 'openai', 'anthropic', 'google deepmind', 'agent', '人工智能', '大模型', '智能体', '算法'],
    'tech': ['chip', 'semiconductor', 'quantum', 'robot', 'software', 'open source', 'nvidia', 'space', 'climate tech', '芯片', '半导体', '量子', '机器人', '开源', '算力'],
    'arts': ['art', 'museum', 'gallery', 'exhibition', 'novel', 'poetry', 'film', 'music', 'theatre', 'literature', '艺术', '展览', '美术馆', '文学', '小说', '电影', '戏剧'],
    'painting': ['painting', 'painter', 'drawing', 'illustration', 'canvas', '绘画', '画家', '插画', '水墨', '油画'],
    'society': ['society', 'inequality', 'demography', 'education', 'gender', 'migration', 'labour', 'labor', 'housing', 'family', '社会', '阶层', '人口', '教育', '性别', '移民', '劳动', '住房'],
}

SOURCE_SECTION = {
    'Hacker News': 'tech',
    'Ars Technica': 'tech',
    'MIT Technology Review': 'tech',
    'Wired': 'tech',
    'The Atlantic': 'society',
    'Aeon': 'society',
    'Artforum': 'arts',
    'Foreign Affairs': 'politics',
    'Nature': 'tech',
    '澎湃新闻': 'society',
    '少数派': 'tech',
    '端传媒': 'politics',
    '纽约时报中文网': 'society',
    'Solidot': 'tech',
}

WORLD_FEEDS = [
    ('Ars Technica', 'https://feeds.arstechnica.com/arstechnica/index', 3),
    ('MIT Technology Review', 'https://www.technologyreview.com/feed/', 3),
    ('Wired', 'https://www.wired.com/feed/rss', 2),
    ('The Atlantic', 'https://www.theatlantic.com/feed/all/', 3),
    ('Aeon', 'https://aeon.co/feed.rss', 3),
    ('Artforum', 'https://www.artforum.com/feed/', 2),
    ('Foreign Affairs', 'https://www.foreignaffairs.com/rss.xml', 3),
    ('Nature', 'https://www.nature.com/nature.rss', 2),
]

CN_FEEDS = [
    ('澎湃新闻', 'https://www.thepaper.cn/rss_newsDetail_25950.xml', 3),
    ('少数派', 'https://sspai.com/feed', 2),
    ('端传媒', 'https://theinitium.com/feed/', 3),
    ('纽约时报中文网', 'https://cn.nytimes.com/rss/', 3),
    ('Solidot', 'https://www.solidot.org/index.rss', 2),
]

HN_TOP = 'https://hacker-news.firebaseio.com/v0/topstories.json'
HN_ITEM = 'https://hacker-news.firebaseio.com/v0/item/%s.json'


def fetch(url, timeout=15):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as response:
        raw = response.read()
        if response.headers.get('Content-Encoding') == 'gzip':
            import gzip
            raw = gzip.decompress(raw)
        return raw


def text_of(node, names):
    for name in names:
        child = node.find(name)
        if child is not None and child.text:
            return child.text.strip()
    return ''


def parse_feed(label, url, weight):
    try:
        raw = fetch(url)
    except Exception as error:  # noqa: BLE001
        print('跳过 %s：%s' % (label, error), file=sys.stderr)
        return []
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        print('跳过 %s：不是有效 XML' % label, file=sys.stderr)
        return []
    items = root.findall('.//item') or root.findall('.//{http://www.w3.org/2005/Atom}entry')
    rows = []
    for item in items[:30]:
        title = text_of(item, ['title', '{http://www.w3.org/2005/Atom}title']).strip()
        link = text_of(item, ['link', '{http://www.w3.org/2005/Atom}link'])
        if not link:
            link_node = item.find('{http://www.w3.org/2005/Atom}link')
            if link_node is not None:
                link = link_node.get('href', '')
        published = text_of(item, ['pubDate', 'published', 'updated'])
        summary = text_of(item, ['description', 'summary'])
        if not title or not link:
            continue
        rows.append({
            'title': re.sub(r'\s+', ' ', title),
            'link': link,
            'source': label,
            'published': published,
            'summary': re.sub(r'<[^>]+>', ' ', summary)[:400].strip(),
            'weight': weight,
        })
    return rows


def parse_hn():
    try:
        ids = json.loads(fetch(HN_TOP))[:20]
    except Exception as error:  # noqa: BLE001
        print('跳过 Hacker News：%s' % error, file=sys.stderr)
        return []
    rows = []
    for item_id in ids:
        try:
            item = json.loads(fetch(HN_ITEM % item_id, timeout=10))
        except Exception:  # noqa: BLE001
            continue
        if not item.get('title') or not item.get('url'):
            continue
        rows.append({
            'title': item['title'],
            'link': item['url'],
            'source': 'Hacker News',
            'published': datetime.fromtimestamp(item.get('time', 0), timezone.utc).isoformat(),
            'summary': '',
            'weight': 2 + min(item.get('score', 0) // 200, 3),
        })
    return rows


def classify(text):
    lowered = text.lower()
    best = ('society', 0)
    for section, words in CATEGORY_WORDS.items():
        hits = sum(1 for word in words if word in lowered)
        if hits > best[1]:
            best = (section, hits)
    return best


def build(source):
    rows = parse_hn() if source == 'world' else []
    for label, url, weight in (WORLD_FEEDS if source == 'world' else CN_FEEDS):
        rows.extend(parse_feed(label, url, weight))
    seen = set()
    scored = []
    for row in rows:
        key = (row['title'].lower(), row['link'])
        if key in seen:
            continue
        seen.add(key)
        section, hits = classify(row['title'])
        if hits == 0:
            section = SOURCE_SECTION.get(row['source'], 'society')
            hits = 1
        row['section'] = section
        row['score'] = row['weight'] * 2 + hits
        row.pop('weight', None)
        row.pop('summary', None)
        scored.append(row)
    scored.sort(key=lambda item: item['score'], reverse=True)
    # 每个来源最多 8 条，并按来源轮流取，避免 Hacker News 把整版占满
    buckets = {}
    order = []
    for item in scored:
        if item['source'] not in buckets:
            buckets[item['source']] = []
            order.append(item['source'])
        if len(buckets[item['source']]) < 8:
            buckets[item['source']].append(item)
    picked = []
    round_index = 0
    while len(picked) < 40 and any(len(buckets[name]) > round_index for name in order):
        for name in order:
            if len(buckets[name]) > round_index and len(picked) < 40:
                picked.append(buckets[name][round_index])
        round_index += 1
    return picked


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', choices=['world', 'cn'], required=True)
    args = parser.parse_args()
    items = build(args.source)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / ('zhoubao-candidates-%s.json' % args.source)
    path.write_text(json.dumps({'generated': datetime.now().isoformat(timespec='seconds'), 'source': args.source, 'items': items}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('%s：%d 条候选，写入 %s' % (args.source, len(items), path.name))
    return 0


if __name__ == '__main__':
    sys.exit(main())
