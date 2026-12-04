"""Build the portable HTML from the same sources served by index.html."""
from base64 import b64encode
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
MIME = {".png": "image/png", ".svg": "image/svg+xml", ".css": "text/css",
        ".woff": "font/woff", ".woff2": "font/woff2"}

def read(name):
    return (ROOT / name).read_text(encoding="utf-8-sig")

def data_url(name):
    path = ROOT / name
    return f"data:{MIME[path.suffix]};base64,{b64encode(path.read_bytes()).decode()}"

def inline_assets(source):
    return re.sub(r"(?<=['\x22])\./([\w./-]+\.(?:png|svg|css))(?=['\x22])",
                  lambda match: data_url(match[1]), source)

def inline_style(match):
    css = read(match[1])
    css = re.sub(r"url\(['\x22]?\./([^)'\x22]+\.woff2?)['\x22]?\)",
                 lambda font: f"url({data_url(str(Path(match[1]).parent / font[1]).replace(chr(92), chr(47)))})", css)
    return f"<style>\n{css}\n</style>"

def inline_script(match):
    js = inline_assets(read(match[1]))
    return "<script>\n" + re.sub(r"</script", r"<\\/script", js, flags=re.I) + "\n</script>"

html = read("index.html")
licenses = "\n\n".join(read(name) for name in (
    "licenses/Vazirmatn-OFL.txt", "licenses/React-MIT.txt", "licenses/Lucide-ISC.txt"
))
html = html.replace("<head>", f"<head>\n<!--\n{licenses}\n-->")
html = re.sub(r'<link rel="manifest"[^>]+>\n?', "", html)
html = re.sub(r'<link rel="stylesheet" href="\./([^"]+)">', inline_style, html)
html = inline_assets(html)
html = re.sub(r'<script src="\./([^"]+)"></script>', inline_script, html)
(ROOT / "Clony-4-Offline.html").write_text(html, encoding="utf-8")
