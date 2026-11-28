#!/usr/bin/env python3
"""Assemble the game from src/ into two single-file pages.

index.html      a complete page: open it over http(s), or serve the repo root (it loads audio/ beside it)
dist/game.html  the same game as a page fragment, for publishing as a Claude Artifact with audio/ as supporting files
"""
import os
ROOT = os.path.dirname(os.path.abspath(__file__))
THREE = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
PARTS = ["pre.js", "rules.js", "scene.js", "glue.js", "fx.js", "title.js", "app.js", "tail.js"]  # order matters: one shared scope


def read(name):
    with open(os.path.join(ROOT, "src", name), encoding="utf-8") as f:
        return f.read()


def main():
    head = read("head.html")
    script = "\n".join(read(p) for p in PARTS)
    tail = '\n<script src="%s"></script>\n<script>\n(function(){\n%s\n})();\n</script>\n' % (THREE, script)
    os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
    with open(os.path.join(ROOT, "dist", "game.html"), "w", encoding="utf-8") as f:
        f.write(head + tail)
    cut = head.index("</style>") + len("</style>")
    page = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            + head[:cut] + "\n</head>\n<body style=\"margin:0\">" + head[cut:] + tail + "</body>\n</html>\n")
    with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
        f.write(page)
    print("index.html %d bytes, dist/game.html %d bytes" % (len(page), len(head + tail)))


if __name__ == "__main__":
    main()
