# moshi-claude-plugin

One plugin, two packages, shared skills:

- Claude: `.claude-plugin/`, `plugins/moshi/.claude-plugin/`, `plugins/moshi/.mcp.json`
- ChatGPT and Codex: `.agents/plugins/`, `plugins/moshi/plugin.json`, `plugins/moshi/mcp.json`
- Shared: `plugins/moshi/skills/`

## Skill rules

- Frontmatter holds only `name` and `description`. OpenAI's validator rejects `when_to_use`.
  Put the trigger phrases first in `description`. The limit is 1,024 characters.
- Every skill has an `agents/openai.yaml` that declares the `moshi` MCP server.
- Do not depend on a feature only one client has, such as artifacts, Cowork or slash commands.
  Give a fallback. Name other skills by name.
- Never tell the model to paste a page's HTML into the chat.
- A skill that writes asks the merchant first.
- Keep image and font files out of `plugins/moshi/`. The Claude directory refuses every text
  change in a plugin that ships one. The OpenAI icon is `openai/icon.png`, and
  `scripts/build-openai-zip.sh` adds it to that package.
  Codex installs from this repo show no icon, because Codex reads icons only from the plugin folder.
- Keep the text in `plugins/moshi/` below the size of the last version the directory accepted, because it refuses a plugin that has
  too much text to scan. That version is 0.15.1: 33,537 words and 286,509 bytes. 0.18.1 has 32,107 words and 271,983 bytes.

Release steps are in README.md, under Repo layout.
