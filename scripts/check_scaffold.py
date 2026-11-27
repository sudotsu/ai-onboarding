"""Static scaffold check only; does not run model experiments."""
from pathlib import Path
import ast
import json

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = ["README.md", "STATUS.md", "curriculum/manifest.yaml",
            "testing/AI_Calibration_Experimental_Protocol.md",
            "testing/preregistration.yaml", "testing/harness/run.py"]
missing = [p for p in REQUIRED if not (ROOT / p).is_file()]
if missing:
    raise SystemExit(f"Missing required files: {missing}")
for path in ROOT.rglob("*.py"):
    if ".git" not in path.parts and ".venv" not in path.parts:
        ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
for path in (ROOT / "testing").rglob("*.json"):
    json.loads(path.read_text(encoding="utf-8"))
print("Static scaffold checks passed; no model experiments executed.")
