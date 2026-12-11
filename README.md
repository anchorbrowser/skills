# Anchor Browser skills

Agent skills for [Anchor Browser](https://anchorbrowser.io): cloud browsers for AI agents.

## Install

With the [skills CLI](https://skills.sh):

```bash
npx skills add anchorbrowser/skills --skill anchorbrowser
```

## `anchorbrowser`

One skill that teaches an agent to use Anchor well, whichever way it reaches Anchor: the MCP tools, the TypeScript or Python SDK, or the REST API.

[`SKILL.md`](anchorbrowser/SKILL.md) is a short router. It tells the agent how to look things up in the Anchor docs and API reference, then sends it to one reference file for the job at hand:

| File | Covers |
| --- | --- |
| [`references/configuration.md`](anchorbrowser/references/configuration.md) | Which session settings for which site: the ladder from a default session to Mac hardware, proxies, location, timeouts |
| [`references/blocked.md`](anchorbrowser/references/blocked.md) | Working out why a run was blocked and what to change |
| [`references/logins.md`](anchorbrowser/references/logins.md) | Identities, applications, sign-in links, MFA |
| [`references/tasks.md`](anchorbrowser/references/tasks.md) | Saved tasks, the action index, plain-language web tasks |
| [`references/extraction.md`](anchorbrowser/references/extraction.md) | One page fetched, captured or printed in a single call |
| [`references/mcp.md`](anchorbrowser/references/mcp.md) | The three MCP servers and which tool to call |
| [`references/sdk.md`](anchorbrowser/references/sdk.md) | Calling Anchor from TypeScript or Python |

The files point at the docs for request bodies, defaults and limits instead of repeating them, so they stay correct when the product changes. What they add is the judgment that spans pages: start with the lightest setup, move up one step at a time, end every session.

## Removed: `anchorbrowser-cli`

This repo used to hold a skill for the `anchorbrowser` command-line tool. It was removed because the tool cannot be installed: `npm i @anchor-browser/cli` and the Homebrew formula both download a release file that returns 404.
