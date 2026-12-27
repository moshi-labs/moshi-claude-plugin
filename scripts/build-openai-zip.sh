#!/usr/bin/env bash
# Builds the OpenAI (ChatGPT / Codex) plugin archive for upload at
# chatgpt.com/plugins or submission at platform.openai.com/plugins.
# plugin.json sits at the archive root. Claude-only files (.claude-plugin/,
# .mcp.json) are left out; skills/ is shared by both packages.
# The icon is added here, not kept in plugins/moshi: the Claude directory
# refuses a text change in a plugin folder that holds an image or a font.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cp -R "$root/plugins/moshi/mcp.json" "$root/plugins/moshi/skills" "$stage"
mkdir "$stage/assets"
cp "$root/openai/icon.png" "$stage/assets/icon.png"
version=$(python3 - "$root/plugins/moshi/plugin.json" "$stage/plugin.json" <<'PY'
import json, sys
manifest = json.load(open(sys.argv[1]))
interface = manifest["extensions"]["com.openai"]["interface"]
interface["composerIcon"] = interface["logo"] = "./assets/icon.png"
json.dump(manifest, open(sys.argv[2], "w"), indent=2, ensure_ascii=False)
print(manifest["version"])
PY
)
out="$root/dist/moshi-openai-${version}.zip"
mkdir -p "$root/dist"
rm -f "$out"
(cd "$stage" && zip -qrX "$out" plugin.json mcp.json skills assets -x '*.DS_Store')
echo "$out"
