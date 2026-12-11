# Anchor Browser skills

Agent skills for [Anchor Browser](https://anchorbrowser.io): cloud browsers for AI agents.

| Skill | Use it when | Needs |
| --- | --- | --- |
| [`anchorbrowser-mcp`](anchorbrowser-mcp/SKILL.md) | The agent has the Anchor MCP tools and a task needs a real browser. | The MCP server `https://api.anchorbrowser.io/v1/mcp`, connected in your client. |
| [`anchorbrowser`](anchorbrowser/SKILL.md) | The agent should write and run code with the TypeScript SDK. | `ANCHORBROWSER_API_KEY` in the environment. |

Pick one per agent. Both cover the same jobs, so installing both gives the agent two ways to do everything.

## Install

With the [skills CLI](https://skills.sh):

```bash
npx skills add anchorbrowser/skills --skill anchorbrowser-mcp
npx skills add anchorbrowser/skills --skill anchorbrowser
```

List what this repo offers:

```bash
npx skills add anchorbrowser/skills --list
```

The skills also ship inside Anchor's plugins, where they install with the plugin:

- `anchorbrowser-mcp` comes with the hosted MCP plugins in [anchor-mcp-plugin](https://github.com/anchorbrowser/anchor-mcp-plugin).
- `anchorbrowser` comes with the SDK plugin in [anchorbrowser-plugin](https://github.com/anchorbrowser/anchorbrowser-plugin).

## Where each skill is maintained

The files here are copies. Change a skill at its source, then copy it here, so every install gets the same text.

- `anchorbrowser`: `skills/anchorbrowser/SKILL.md` in [anchorbrowser-plugin](https://github.com/anchorbrowser/anchorbrowser-plugin).
- `anchorbrowser-mcp`: `hermes-mcp/skills/anchorbrowser-mcp/SKILL.md` in [anchorbrowser-plugin](https://github.com/anchorbrowser/anchorbrowser-plugin).

## Removed: `anchorbrowser-cli`

This repo used to hold a skill for the `anchorbrowser` command-line tool. It was removed because the tool cannot be installed: `npm i @anchor-browser/cli` and the Homebrew formula both download a release file that returns 404.
