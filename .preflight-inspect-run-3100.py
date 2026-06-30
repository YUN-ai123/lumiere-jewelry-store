from pathlib import Path

script_path = Path(__file__).with_name(".preflight-inspect.py")
source = script_path.read_text(encoding="utf-8").replace(
    "http://127.0.0.1:3000", "http://127.0.0.1:3100"
)
exec(compile(source, str(script_path), "exec"))
