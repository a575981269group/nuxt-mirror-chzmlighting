# chzmlighting 鈥?full static mirror

1:1 static copy of https://www.chzmlighting.com/ with the original URL structure preserved.

- Pages: 44
- Assets: 271
- Every same-origin link is rewritten to /chzmlighting/..., every image/css/js/font is stored locally
- Un-archived deep paths land on 404.html, which bounces to the closest archived section
- Pure static files: serve the repo root with any web server under the prefix /chzmlighting/

Built with mirror_site.py (crawler: sitemap + navigation BFS + link backfill).
