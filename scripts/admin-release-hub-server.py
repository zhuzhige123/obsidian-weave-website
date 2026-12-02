# -*- coding: utf-8 -*-
"""兼容入口：真实服务已迁到系列开发目录 Weave-Release-Hub/app/。"""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

TARGET = (
	Path(__file__).resolve().parents[2]
	/ "Weave-Release-Hub"
	/ "app"
	/ "admin-release-hub-server.py"
)
if not TARGET.is_file():
	sys.stderr.write(f"找不到迁移后的后台服务: {TARGET}\n")
	raise SystemExit(1)
runpy.run_path(str(TARGET), run_name="__main__")
