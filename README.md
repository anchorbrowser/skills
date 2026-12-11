# Anchor Browser skills

[![skills.sh](https://skills.sh/b/anchorbrowser/skills)](https://skills.sh/anchorbrowser/skills)

Agent skills for [Anchor Browser](https://anchorbrowser.io), cloud browsers for AI agents. Skills follow the [Agent Skills](https://agentskills.io) format.

## Why this exists

Stale docs were one of the biggest blockers for agents using Anchor. So the docs and these skills are maintained together. The skills point at the live docs for request bodies, defaults and limits instead of copying them, so they stay correct when the product changes. What the skills add is the judgment that spans pages: start with the lightest setup, move up one step at a time, end every session.

## Install

With the [skills CLI](https://skills.sh):

```bash
npx skills add anchorbrowser/skills --skill anchorbrowser
```

To see every skill in the repo first:

```bash
npx skills add anchorbrowser/skills --list
```

You also need an Anchor API key. Create one at [app.anchorbrowser.io/api-keys](https://app.anchorbrowser.io/api-keys).

## Skills

| Skill | Use when |
| --- | --- |
| [`anchorbrowser`](anchorbrowser/SKILL.md) | Cloud browser work with Anchor Browser, through its MCP tools, SDKs or REST API. Use when a task needs a real browser, a site blocks automation, a login is needed, a page must be fetched or captured, or the user asks how to configure Anchor for a site. |

`SKILL.md` is a short router. It tells the agent how to look things up in the docs, then sends it to one reference file for the job:

| File | Covers |
| --- | --- |
| [`configuration.md`](anchorbrowser/references/configuration.md) | Session settings for a site: proxies, stealth, captcha solving, Mac hardware, timeouts |
| [`blocked.md`](anchorbrowser/references/blocked.md) | Why a run was blocked and what to change |
| [`logins.md`](anchorbrowser/references/logins.md) | Identities, applications, sign-in links, MFA |
| [`tasks.md`](anchorbrowser/references/tasks.md) | Saved tasks, the action index, plain-language web tasks |
| [`extraction.md`](anchorbrowser/references/extraction.md) | One page fetched, captured or printed in a single call |
| [`mcp.md`](anchorbrowser/references/mcp.md) | The three MCP servers and which tool to call |
| [`sdk.md`](anchorbrowser/references/sdk.md) | Calling Anchor from TypeScript or Python |

## What's next

Auto-generated skills, built from the docs, so they stay in sync on their own.

## Links

- [Anchor docs](https://docs.anchorbrowser.io)
- [Docs for agents](https://docs.anchorbrowser.io/for-agents): authentication and the first API calls
- [Anchor MCP server](https://docs.anchorbrowser.io/advanced/mcp)
- [SDK quick start](https://docs.anchorbrowser.io/quickstart/use-via-sdk)
- [Docs index for LLMs](https://docs.anchorbrowser.io/llms.txt)

## Note

The old `anchorbrowser-cli` skill was removed. The CLI it covered cannot be installed: `npm i @anchor-browser/cli` and the Homebrew formula both download a release file that returns 404.

## License

[MIT](LICENSE)
