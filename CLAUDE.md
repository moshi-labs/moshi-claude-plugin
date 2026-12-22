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

Release steps are in README.md, under Repo layout.
