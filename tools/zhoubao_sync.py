#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 Obsidian 论文笔记同步成「戈壁滩周报」一期，并备份到周报仓库。"""

import argparse
import hashlib
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NOTES = Path(r'D:\obsidian总仓库\每日自动化任务')
BACKUP = Path(r'C:\Users\15308\Desktop\实习安排\戈壁滩周报')
SERIES = '戈壁滩周报汇总'
MATERIALS = Path(r'D:\obsidian总仓库\周报素材')
PAPERS = Path(r'D:\obsidian总仓库\每日自动化任务')
BLOCKS = {'论文笔记': 'paper', '外网': 'world', '中文': 'cn'}
EPOCH = date(2026, 12, 1)
SECTION_CN = {'politics': '政治', 'society': '社会', 'arts': '文化', 'tech': '科技', 'ai': 'AI'}


def zh(value):
    value = str(value or '').strip()
    return SECTION_CN.get(value, value)


def read_front_matter(text):
    if not text.startswith('---'):
        return {}, text
    parts = text.split('---', 2)
    if len(parts) < 3:
        return {}, text
    raw, body = parts[1], parts[2]
    data = {}
    for line in raw.splitlines():
        if ':' not in line:
            continue
        key, value = line.split(':', 1)
        key = key.strip()
        value = value.strip()
        if value.startswith('[') and value.endswith(']'):
            value = [item.strip().strip('",') for item in value[1:-1].split(',') if item.strip()]
        else:
            value = value.strip('",')
        data[key] = value
    return data, body


def plain(md):
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', md)
    text = re.sub(r'[#>*`_]', '', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()


def first_sentence(text, limit=120):
    sentence = re.split(r'(?<=[。！？.!?])', text.strip())[0] if text.strip() else ''
    sentence = sentence.strip()
    return sentence if len(sentence) <= limit else sentence[:limit].rstrip('，,、 ') + '…'


def slug_for(note, arxiv):
    if arxiv:
        return 'paper-' + re.sub(r'[^0-9]', '-', arxiv).strip('-').replace('--', '-')
    digest = hashlib.sha1(str(note).encode('utf-8')).hexdigest()[:6]
    return 'paper-' + digest


def block_of(path):
    for part in path.parts:
        if part in BLOCKS:
            return BLOCKS[part]
        if part == '论文笔记':
            return 'paper'
    return 'paper'


def edition_of(day):
    try:
        current = date.fromisoformat(day)
    except ValueError:
        return 1
    if current < EPOCH:
        return 1
    return (current - EPOCH).days // 7 + 2


def collect(day):
    files = []
    files += sorted((PAPERS / '论文笔记').rglob('*.md'))
    if MATERIALS.exists():
        files += sorted(MATERIALS.rglob('*.md'))
    picked = []
    for path in files:
        meta, body = read_front_matter(path.read_text(encoding='utf-8', errors='ignore'))
        when = str(meta.get('date') or meta.get('recommended') or '').strip()
        if day and when != day:
            continue
        picked.append((path, meta, body))
    return picked


def html_for(meta, body):
    title = plain(str(meta.get('title') or '未命名论文'))
    abstract = ''
    note = ''
    match = re.search(r'> \[!abstract\]\s*(.+?)(?:\n\n|\Z)', body, re.S)
    if match:
        abstract = plain(match.group(1))
    note_match = re.search(r'##\s*我的笔记(.+)', body, re.S)
    if note_match:
        note = plain(note_match.group(1))
    lead = first_sentence(note) or first_sentence(abstract)
    bullets = []
    for line in body.splitlines():
        line = line.strip()
        if line.startswith('- ') and len(bullets) < 4:
            bullets.append(plain(line[2:]))
    links = []
    for key, label in (('url', 'arXiv'), ('huggingface', 'Hugging Face'), ('github', 'GitHub'), ('project', '项目页')):
        value = str(meta.get(key) or '').strip()
        if value.startswith('http'):
            links.append('<li><a href="%s" target="_blank" rel="noopener">%s</a></li>' % (value, label))
    authors = str(meta.get('authors') or '').replace('|', ', ').strip()
    parts = ['<p class="article-lead">%s</p>' % lead] if lead else []
    parts.append('<h2>这篇在做什么</h2><p>%s</p>' % (abstract or '见原文摘要。'))
    if bullets:
        parts.append('<h2>关键结论</h2><ul>%s</ul>' % ''.join('<li>%s</li>' % item for item in bullets))
    if note:
        parts.append('<h2>为什么值得看</h2><p>%s</p>' % note)
    if links:
        parts.append('<h2>原文与资源</h2><ul class="paper-links">%s</ul>' % ''.join(links))
    footer = '作者：%s' % (authors or '—')
    footer += '<br>发布于 %s · 推荐于 %s · %s ↑' % (meta.get('published') or '—', meta.get('recommended') or '—', meta.get('upvotes') or '—')
    parts.append('<p class="paper-source">%s</p>' % footer)
    return title, ''.join(parts)


def story_of(post):
    body = post.get('body') or ''
    text = plain(re.sub(r'<[^>]+>', ' ', body))
    lead = re.search(r'<p class="article-lead">(.*?)</p>', body, re.S)
    dek = plain(lead.group(1)) if lead else first_sentence(text)
    arxiv = (re.search(r'arxiv\.org/abs/([0-9.]+)', body) or [None, ''])[1]
    excerpt = text
    if dek and excerpt.startswith(dek[:10]):
        excerpt = excerpt[len(dek):].strip()
    excerpt = excerpt[:240]
    stop = max(excerpt.rfind('。'), excerpt.rfind('！'), excerpt.rfind('？'))
    if stop > 70:
        excerpt = excerpt[:stop + 1]
    tags = [t for t in (post.get('tags') or []) if t not in ('ai生成', '论文')]
    return {
        'slug': post['slug'],
        'title': post['title'],
        'dek': dek,
        'excerpt': excerpt,
        'date': post.get('date', ''),
        'section': tags[0] if tags else '综合',
        'arxiv': arxiv,
        'tags': post.get('tags') or [],
    }


def load_posts():
    text = (ROOT / 'data' / 'posts.js').read_text(encoding='utf-8')
    return json.loads(text[text.index('['): text.rindex(']') + 1])


def write_posts(posts):
    (ROOT / 'data' / 'posts.js').write_text('window.GOBI_POSTS = ' + json.dumps(posts, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')


def write_editions(posts):
    picked = [p for p in posts if p.get('series') == SERIES and p.get('status') not in ('archived', 'hidden')]
    picked.sort(key=lambda p: (p.get('date', ''), p.get('slug', '')))
    numbers = sorted({int(p['edition']) if p.get('edition') is not None else 1 for p in picked if (int(p['edition']) if p.get('edition') is not None else 1) >= 1})
    editions = []
    for number in numbers:
        chunk = [p for p in picked if (int(p['edition']) if p.get('edition') is not None else 1) == number]
        editions.append({
            'issue': number,
            'date': max((p.get('date', '') for p in chunk), default=''),
            'range': [chunk[0].get('date', ''), chunk[-1].get('date', '')],
            'stories': [story_of(post) for post in chunk],
        })
    payload = json.dumps(editions, ensure_ascii=False, indent=2)
    (ROOT / 'data' / 'zhoubao-editions.js').write_text('window.GOBI_ZHOUBAO = ' + payload + ';\n', encoding='utf-8')
    backup_dir = BACKUP / 'editions'
    backup_dir.mkdir(parents=True, exist_ok=True)
    for edition in editions:
        (backup_dir / ('%03d.json' % edition['issue'])).write_text(json.dumps(edition, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    (BACKUP / 'latest.json').write_text(json.dumps(editions[-1] if editions else {}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return editions


def git(repo, message):
    for cmd in (['git', 'add', '-A'], ['git', 'commit', '-m', message], ['git', 'push']):
        subprocess.run(cmd, cwd=str(repo), check=False)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--date', default='', help='只取 recommended 等于该日期的笔记，如 2026-11-29')
    parser.add_argument('--push', action='store_true', help='同步后提交并推送两个仓库')
    args = parser.parse_args()
    day = args.date.strip()
    if not day:
        day = str(date.today())
    if edition_of(day) <= 1:
        print('第 001 期已冻结，%s 不再追加到 001。' % day)
        return 0
    picked = collect(day)
    if not picked:
        print('没有找到 %s 的笔记，不更新。' % day)
        return 1
    posts = load_posts()
    known = {post['slug'] for post in posts}
    added = 0
    for path, meta, body in picked:
        arxiv = str(meta.get('arxiv') or '').strip()
        block = block_of(path)
        slug = slug_for(path.stem, arxiv) if block == 'paper' else block[0] + '-' + Path(path.stem).stem
        if slug in known:
            continue
        title, html = html_for(meta, body)
        tags = ['ai生成', '论文' if block == 'paper' else ('外网热点' if block == 'world' else '中文热点')]
        for tag in (meta.get('tags') or []):
            tag = zh(tag)
            if tag and tag not in tags:
                tags.append(tag)
        posts.insert(0, {
            'slug': slug,
            'title': title,
            'date': day,
            'series': SERIES,
            'block': block,
            'edition': edition_of(day),
            'section': zh(meta.get('section')) or (tags[2] if len(tags) > 2 else '综合'),
            'source': str(meta.get('source') or ''),
            'url': str(meta.get('url') or ''),
            'tags': tags,
            'summary': first_sentence(plain(str(meta.get('title') or ''))),
            'body': html,
        })
        (ROOT / 'posts' / (slug + '.md')).write_text('---\ntitle: %s\ndate: %s\nseries: %s\ntags: %s\n---\n\n%s\n' % (title, day, SERIES, json.dumps(tags, ensure_ascii=False), html), encoding='utf-8')
        known.add(slug)
        added += 1
    if added:
        write_posts(posts)
    editions = write_editions(posts)
    print('新增 %d 篇，共 %d 期周报。' % (added, len(editions)))
    if args.push:
        git(ROOT, '周报：%s 新增 %d 篇' % (day, added))
        if (BACKUP / '.git').exists():
            git(BACKUP, '周报备份：%s' % day)
    return 0


if __name__ == '__main__':
    sys.exit(main())