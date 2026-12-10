#!/usr/bin/env python3
"""STEP 21 — turn an owner-approved legal Markdown file (app repo docs/legal/*.md) into the JSX body of a LegalPage.
Supports the subset the legal texts use: ## / ### headings, paragraphs, '- ' lists (with indented continuation
lines), pipe tables, **bold**, and e-mail addresses / https links. Refuses to run while any [OWNER/COUNSEL/PENDING]
marker is left in the text.
Usage: python3 scripts/md-to-legal.py <in.md>  > body.tsx-fragment"""
import html
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()
src = re.sub(r'<!--.*?-->', '', src, flags=re.S)
if re.search(r'\[(OWNER|COUNSEL|PENDING)', src):
    sys.exit('refused: open [OWNER/COUNSEL/PENDING] marker in ' + sys.argv[1])

lines = [l.rstrip() for l in src.split('\n')]
# drop the title and the "Last updated" line (LegalPage renders both)
lines = [l for l in lines if not l.startswith('# ') and not l.startswith('**Last updated:**')]


def esc(t: str) -> str:
    t = t.replace('{', '&#123;').replace('}', '&#125;').replace('<', '&lt;').replace('>', '&gt;')
    return t


def inline(t: str) -> str:
    t = esc(t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\w@/.])([a-z0-9._-]+@stoicum\.net)', r'<a href="mailto:\1">\1</a>', t)
    t = re.sub(r'(?<!["/])\b(reportaproblem\.apple\.com)\b', r'<a href="https://\1">\1</a>', t)
    return t


out = []
i = 0
para = []


def flush():
    global para
    if para:
        out.append('<p>' + inline(' '.join(para)) + '</p>')
        para = []


while i < len(lines):
    l = lines[i]
    if not l.strip() or l.strip() == '---':
        flush(); i += 1; continue
    if l.startswith('## '):
        flush(); out.append('<h2>' + inline(l[3:]) + '</h2>'); i += 1; continue
    if l.startswith('### '):
        flush(); out.append('<h3>' + inline(l[4:]) + '</h3>'); i += 1; continue
    if l.startswith('|'):
        flush()
        rows = []
        while i < len(lines) and lines[i].startswith('|'):
            rows.append([c.strip() for c in lines[i].strip('|').split('|')]); i += 1
        head, body = rows[0], [r for r in rows[1:] if not re.fullmatch(r'-+', r[0].replace(':', ''))]
        t = ['<div className="legal-table"><table>', '<thead><tr>' + ''.join('<th>' + inline(c) + '</th>' for c in head) + '</tr></thead>', '<tbody>']
        t += ['<tr>' + ''.join('<td>' + inline(c) + '</td>' for c in r) + '</tr>' for r in body]
        t += ['</tbody></table></div>']
        out.append('\n'.join(t)); continue
    if l.startswith('- '):
        flush()
        items = []
        while i < len(lines) and (lines[i].startswith('- ') or (lines[i].startswith('  ') and items)):
            if lines[i].startswith('- '):
                items.append(lines[i][2:].strip())
            else:
                items[-1] += ' ' + lines[i].strip()
            i += 1
        out.append('<ul>\n' + '\n'.join('<li>' + inline(it) + '</li>' for it in items) + '\n</ul>'); continue
    para.append(l.strip()); i += 1
flush()
print('\n'.join(out))
