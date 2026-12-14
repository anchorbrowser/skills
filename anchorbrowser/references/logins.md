# Logins

An **identity** is a saved login for one site, kept in Anchor's vault. An **application** is the site, and it groups that site's identities. A session created with an identity starts signed in. How it works, end to end: https://docs.anchorbrowser.io/essentials/managed-authentication.md

Credentials travel by link. The user signs in on Anchor's page, so the conversation and the code stay free of passwords and MFA codes.

## Pick the case

For a status check, inspect the existing session for signed-in account evidence without changing it. A ready identity alone doesn't prove that tab is signed in. If several accounts or records match, ask for a distinguishing identifier before accessing private data.

1. **A login for this site already exists.** List applications, list that application's identities, and pass the identity when creating the session: `identities: [{ "id": "<identity id>" }]`. Applications and identities: https://docs.anchorbrowser.io/essentials/applications.md
2. **No login yet, and the account is the user's own.** Create an identity for the site URL without credentials, create a sign-in link for it, and hand the user the link. Done when the identity's status is ready.
3. **Many end users each connect their own account.** One application, one sign-in link per person: https://docs.anchorbrowser.io/essentials/authenticated-applications.md and https://docs.anchorbrowser.io/essentials/omniconnect.md
4. **The site signed the identity out.** Reauthenticate it if authorized. Over REST the call waits by default and returns the result. Over MCP, or with `sync: false`, it returns `pending` at once: poll `get_identity` within a time limit instead of starting another login. `active` or `validated` means ready; for `failed` or `agent_failed`, report failure and offer a fresh sign-in link.

## Second factors

- Authenticator apps and passkeys: https://docs.anchorbrowser.io/advanced/mfa.md
- Codes sent by email: https://docs.anchorbrowser.io/advanced/email-otp.md
- A step only a person can do during a task: https://docs.anchorbrowser.io/agentic-browser-control/human-in-the-loop.md

## Secrets inside a task

A value the agent must type but should never see, such as a card number the user supplied for a purchase they asked for: https://docs.anchorbrowser.io/agentic-browser-control/secret-values.md

## Tool and method names

Over MCP: `list_applications`, `list_application_identities`, `create_identity`, `create_reauth_link`, `create_identity_link`, `reauthenticate_identity`, `get_identity`. Each tool's description carries its inputs. In code: see [sdk.md](sdk.md).

## Done when

The session opened signed in, or the user holds a sign-in link and knows what it is for. An identity status of `failed` is reported as failed.
