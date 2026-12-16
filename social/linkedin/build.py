#!/usr/bin/env python3
"""Render the visuals for the LinkedIn posts in posts.py.

  python3 social/linkedin/build.py            # everything
  python3 social/linkedin/build.py 2027-01-06 # one date

Images and carousel PDFs go to public/social/linkedin/, so they are served at
https://www.wrkstream.com/social/linkedin/<file> once deployed. Also writes
posts.json (text, link, media) and review.html (every post side by side).
Needs Google Chrome and, for carousel previews, pdftoppm.
"""
import html, json, os, subprocess, sys, tempfile
from posts import POSTS

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'social', 'linkedin')
FONTS = os.path.join(ROOT, 'node_modules', 'next', 'dist', 'next-devtools', 'server', 'font')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
SITE = 'https://www.wrkstream.com'
W, H = 1080, 1350

THEMES = {
    'paper': dict(bg='#f1f2ee', fg='#101114', accent='#326bff', muted='#5b6270', line='#d3d6cc', grid='none', wrk='#326bff'),
    'white': dict(bg='#ffffff', fg='#101114', accent='#326bff', muted='#5b6270', line='#dfe3ea', wrk='#326bff',
                  grid='linear-gradient(#326bff14 1px, transparent 1px) 0 0 / 40px 40px, linear-gradient(90deg, #326bff14 1px, transparent 1px) 0 0 / 40px 40px'),
    'ink': dict(bg='#101114', fg='#f1f2ee', accent='#32c896', muted='#9899a0', line='#2b2d33', grid='none', wrk='#32c896'),
    'blue': dict(bg='#326bff', fg='#ffffff', accent='#ffffff', muted='#d6e1ff', line='#ffffff55', grid='none', wrk='#101114'),
}

e = html.escape


def br(s):
    return e(s).replace('\n', '<br>')


def page(theme, body, extra=''):
    t = THEMES[theme]
    return f"""<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:Geist;src:url('file://{FONTS}/geist-latin.woff2') format('woff2');font-weight:100 900}}
@font-face{{font-family:GeistMono;src:url('file://{FONTS}/geist-mono-latin.woff2') format('woff2');font-weight:100 900}}
@page{{size:{W}px {H}px;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:{W}px;background:{t['bg']}}}
.s{{width:{W}px;height:{H}px;background:{t['grid']}, {t['bg']};color:{t['fg']};font-family:Geist,system-ui,sans-serif;padding:84px 84px 150px;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.k{{font:500 22px GeistMono,monospace;letter-spacing:.14em;text-transform:uppercase;color:{t['accent']};margin-bottom:30px}}
h1{{font-size:68px;line-height:1.04;letter-spacing:-.035em;font-weight:620;text-wrap:balance}}
.body{{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}}
.f{{position:absolute;left:84px;right:84px;bottom:66px;display:flex;justify-content:space-between;align-items:baseline;font:500 22px GeistMono,monospace;letter-spacing:.1em;color:{t['muted']}}}
.f b{{font:700 26px Geist,sans-serif;letter-spacing:.02em;color:{t['fg']}}}.f b i{{font-style:normal;color:{t['wrk']}}}
.note{{font-size:25px;line-height:1.4;color:{t['muted']};margin-top:34px}}
.items{{display:flex;flex-direction:column;margin-top:46px}}
.it{{display:grid;grid-template-columns:76px 1fr;gap:0 10px;padding:26px 0;border-top:2px solid {t['line']}}}
.it .n{{font:500 30px GeistMono,monospace;color:{t['accent']};padding-top:6px}}
.it .h{{font-size:40px;line-height:1.16;font-weight:580;letter-spacing:-.02em}}
.it .d{{font-size:28px;line-height:1.35;color:{t['muted']};margin-top:8px}}
table{{border-collapse:collapse;width:100%;margin-top:46px}}
th,td{{text-align:left;vertical-align:top;padding:22px 20px 22px 0;border-top:2px solid {t['line']};font-size:29px;line-height:1.3}}
thead th{{font:500 20px GeistMono,monospace;letter-spacing:.12em;text-transform:uppercase;color:{t['muted']};border-top:0;padding-bottom:14px}}
tbody th{{font-weight:620;width:34%}}td{{color:{t['fg']}}}
.bar{{margin-top:30px}}.bar .l{{display:flex;justify-content:space-between;font-size:30px;line-height:1.25;font-weight:520;gap:24px}}.bar .l span:last-child{{font-family:GeistMono,monospace;color:{t['accent']}}}
.bar .t{{height:26px;background:{t['line']};margin-top:12px}}.bar .t i{{display:block;height:100%;background:{t['accent']}}}
.big3 .it{{grid-template-columns:150px 1fr;padding:34px 0;align-items:start}}.big3 .it .n{{font:640 120px/0.9 Geist,sans-serif;letter-spacing:-.06em;padding-top:0}}
.big3 .it .h{{font-size:42px}}.big3 .it .d{{font-size:30px}}
.q{{font-size:92px;line-height:1.03;letter-spacing:-.045em;font-weight:620;text-wrap:balance}}
.qs{{font:500 24px GeistMono,monospace;letter-spacing:.14em;text-transform:uppercase;color:{t['muted']};margin-top:44px}}
.big{{font-size:190px;line-height:.95;letter-spacing:-.06em;font-weight:640}}
.cap{{font-size:46px;line-height:1.18;letter-spacing:-.02em;margin-top:40px;font-weight:520;text-wrap:balance}}
.vs{{display:grid;grid-template-columns:1fr 1fr;gap:44px;margin-top:50px}}
.vs h2{{font:500 24px GeistMono,monospace;letter-spacing:.12em;text-transform:uppercase;color:{t['accent']};padding-bottom:20px;border-bottom:2px solid {t['line']}}}
.vs li{{list-style:none;font-size:31px;line-height:1.28;padding:22px 0;border-bottom:2px solid {t['line']}}}
.sheet{{background:#fff;color:#101114;padding:64px 62px;box-shadow:0 30px 70px #10111426;transform:rotate(-1.2deg);margin:10px 6px}}
.sheet h1{{font-size:50px}}.sheet .sub{{font:500 19px GeistMono,monospace;letter-spacing:.12em;text-transform:uppercase;color:#5b6270;margin:12px 0 26px}}
.sheet p{{font-size:25px;line-height:1.36;padding:15px 0;border-top:1.5px solid #dfe3ea}}.sheet p b{{font-weight:640}}
.cn{{font:500 26px GeistMono,monospace;letter-spacing:.12em;color:{t['accent']};margin-bottom:34px}}
.ch{{font-size:76px;line-height:1.03;letter-spacing:-.04em;font-weight:620;text-wrap:balance}}
.cb{{font-size:40px;line-height:1.32;margin-top:40px;color:{t['fg']};opacity:.92}}
.sw{{font:500 24px GeistMono,monospace;letter-spacing:.12em;text-transform:uppercase;color:{t['muted']};margin-top:54px}}
{extra}</style>{body}{FIT_JS}"""


def foot():
    return '<div class="f"><b><i>WRK</i>STREAM</b><span>wrkstream.com/insights</span></div>'


def slide(inner):
    # .fit is scaled up by FIT_JS until the content fills the card
    inner = inner.replace('<div class="body">', '<div class="body"><div class="fit">', 1)[:-6] + '</div></div>'
    return f'<div class="s">{inner}{foot()}</div>'


# Grow each card's content to fill the space, so type stays readable in a phone feed.
FIT_JS = '''<script>document.fonts.ready.then(()=>{for(const b of document.querySelectorAll('.body')){const f=b.querySelector('.fit');
for(let z=1.6;z>=1;z-=0.025){f.style.zoom=z;if(f.getBoundingClientRect().height<=b.clientHeight*0.97)break;}}});</script>'''


def head(v):
    k = f'<div class="k">{e(v["kicker"])}</div>' if v.get('kicker') else ''
    return f'{k}<h1>{e(v["title"])}</h1>'


def render(v):
    t = v['type']
    if t == 'list':
        rows = ''.join(f'<div class="it"><div class="n">{i:02d}</div><div><div class="h">{e(h)}</div>'
                       + (f'<div class="d">{e(d)}</div>' if d else '') + '</div></div>' for i, (h, d) in enumerate(v['items'], 1))
        if len(v['items']) <= 3:  # short lists get large numerals, so they don't look like the longer ones
            rows = rows.replace('<div class="n">0', '<div class="n">')
            rows = f'<div class="big3">{rows}</div>'
        note = f'<div class="note">{e(v["foot"])}</div>' if v.get('foot') else ''
        return slide(f'<div class="body">{head(v)}<div class="items">{rows}</div>{note}</div>')
    if t == 'table':
        th = ''.join(f'<th>{e(c)}</th>' for c in v['cols'])
        tr = ''.join('<tr>' + f'<th>{e(r[0])}</th>' + ''.join(f'<td>{e(c)}</td>' for c in r[1:]) + '</tr>' for r in v['rows'])
        note = f'<div class="note">{e(v["foot"])}</div>' if v.get('foot') else ''
        size = 'th,td{font-size:25px}' if len(v['cols']) > 2 else ''
        return slide(f'<div class="body"><style>{size}</style>{head(v)}<table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>{note}</div>')
    if t == 'bars':
        top = max(b[1] for b in v['bars'])
        bars = ''.join(f'<div class="bar"><div class="l"><span>{e(l)}</span><span>{n:,}{e(v["unit"])}</span></div>'
                       f'<div class="t"><i style="width:{n / top * 100:.1f}%"></i></div></div>' for l, n in v['bars'])
        return slide(f'<div class="body">{head(v)}<div style="margin-top:26px">{bars}</div><div class="note">{e(v["note"])}</div></div>')
    if t == 'quote':
        return slide(f'<div class="body"><div class="q">{e(v["text"])}</div><div class="qs">{e(v["sub"])}</div></div>')
    if t == 'stat':
        return slide(f'<div class="body"><div class="big">{e(v["big"])}</div><div class="cap">{e(v["caption"])}</div><div class="note">{e(v["note"])}</div></div>')
    if t == 'versus':
        col = lambda c: f'<div><h2>{e(c[0])}</h2><ul>' + ''.join(f'<li>{e(x)}</li>' for x in c[1]) + '</ul></div>'
        return slide(f'<div class="body"><h1>{e(v["title"])}</h1><div class="vs">{col(v["left"])}{col(v["right"])}</div></div>')
    if t == 'doc':
        ps = ''.join(f'<p><b>{e(a)}.</b> {e(b)}</p>' for a, b in v['lines'])
        return slide(f'<div class="body"><div class="sheet"><h1>{e(v["title"])}</h1><div class="sub">{e(v["sub"])}</div>{ps}</div></div>')
    if t == 'carousel':
        n = len(v['slides'])
        out = slide(f'<div class="body"><div class="cn">{n} slides</div><div class="q" style="font-size:86px">{e(v["title"])}</div>'
                    f'<div class="cap" style="font-size:38px;opacity:.85">{e(v["sub"])}</div><div class="sw">Swipe &rarr;</div></div>')
        for i, (h, b) in enumerate(v['slides'], 1):
            out += slide(f'<div class="body"><div class="cn">{i:02d} / {n:02d}</div><div class="ch">{e(h)}</div><div class="cb">{br(b)}</div></div>')
        out += slide(f'<div class="body"><div class="q" style="font-size:78px">{e(v["closing"])}</div><div class="qs">Full article at wrkstream.com/insights</div></div>')
        return out
    raise ValueError(t)


def chrome(*args):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    '--virtual-time-budget=3000', *args], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    os.makedirs(OUT, exist_ok=True)
    only = set(sys.argv[1:])
    manifest = []
    for p in POSTS:
        v, name = p['visual'], f"{p['date']}-{p['slug']}"
        link = f"{SITE}/insights/{p['slug']}?utm_source=linkedin&utm_medium=social&utm_campaign={p['slug']}"
        item = dict(date=p['date'], time=p['time'], slug=p['slug'], text=p['text'].strip() + '\n\n' + link,
                    format=v['type'] if v else 'text', media=None, preview=None, poll=None)
        if v and v['type'] == 'poll':
            item['poll'] = dict(question=v['question'], options=v['options'])
        elif v:
            ext = 'pdf' if v['type'] == 'carousel' else 'png'
            item['media'], item['preview'] = f'{name}.{ext}', f'{name}.png'
            if v['type'] == 'carousel':
                item['title'] = v['title']
            if not only or p['date'] in only:
                with tempfile.NamedTemporaryFile('w', suffix='.html', delete=False) as f:
                    f.write(page(v.get('theme', 'paper'), render(v)))
                dest = os.path.join(OUT, f'{name}.{ext}')
                if ext == 'pdf':
                    chrome('--no-pdf-header-footer', f'--print-to-pdf={dest}', f'file://{f.name}')
                    # first slide as a PNG, for the review page only
                    subprocess.run(['pdftoppm', '-png', '-r', '72', '-f', '1', '-l', '1', '-singlefile', dest,
                                    os.path.join(os.path.dirname(__file__), 'previews', name)], check=True)
                else:
                    chrome(f'--window-size={W},{H}', f'--screenshot={dest}', f'file://{f.name}')
                os.unlink(f.name)
                print('rendered', os.path.basename(dest))
        manifest.append(item)
    here = os.path.dirname(__file__)
    json.dump(manifest, open(os.path.join(here, 'posts.json'), 'w'), indent=1, ensure_ascii=False)
    cards = ''
    for m in manifest:
        if m['format'] == 'carousel':
            img = f'<img src="previews/{m["preview"]}"><small>Carousel: <a href="../../public/social/linkedin/{m["media"]}">open the PDF</a></small>'
        elif m['media']:
            img = f'<img src="../../public/social/linkedin/{m["media"]}">'
        elif m['poll']:
            img = '<div class="poll"><b>' + e(m['poll']['question']) + '</b>' + ''.join(f'<span>{e(o)}</span>' for o in m['poll']['options']) + '</div>'
        else:
            img = '<div class="none">Text only</div>'
        cards += f'<article><header>{m["date"]} &middot; {m["time"]} CT &middot; {m["format"]}</header><pre>{e(m["text"])}</pre>{img}</article>'
    open(os.path.join(here, 'review.html'), 'w').write(
        '<!doctype html><meta charset="utf-8"><title>LinkedIn posts</title><style>body{font:15px/1.5 system-ui;margin:24px;background:#f4f2ee}'
        'main{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:20px}article{background:#fff;border-radius:8px;padding:16px;border:1px solid #ddd}'
        'header{font:600 12px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:#666;margin-bottom:10px}pre{white-space:pre-wrap;font:inherit;margin:0 0 12px;overflow-wrap:anywhere}'
        'img{width:100%;display:block;border:1px solid #eee}small{color:#666}.none{color:#999;font-style:italic}.poll{border:1px solid #ccc;border-radius:8px;padding:12px}'
        '.poll span{display:block;border:1px solid #0a66c2;color:#0a66c2;border-radius:20px;padding:6px 14px;margin-top:8px;text-align:center}</style><main>' + cards + '</main>')
    print(len(manifest), 'posts')


if __name__ == '__main__':
    main()
