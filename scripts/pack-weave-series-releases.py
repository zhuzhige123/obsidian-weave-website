# -*- coding: utf-8 -*-
"""兼容入口：真实脚本已迁到系列开发目录 Weave-Release-Hub/app/。"""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

TARGET = (
	Path(__file__).resolve().parents[2]
	/ "Weave-Release-Hub"
	/ "app"
	/ "pack-weave-series-releases.py"
)
if not TARGET.is_file():
	sys.stderr.write(f"找不到迁移后的打包脚本: {TARGET}\n")
	raise SystemExit(1)
runpy.run_path(str(TARGET), run_name="__main__")
