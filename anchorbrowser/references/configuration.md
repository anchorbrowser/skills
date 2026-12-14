# Configuration

Which session settings to use for a site. The exact request bodies, in curl, Node.js and Python, are in the docs. Read them there and copy from there:

- The ladder, with each rung's body and measured results: https://docs.anchorbrowser.io/use-cases/bot-detection.md
- The full recommended configuration for cloud and Mac sessions, option by option: https://docs.anchorbrowser.io/essentials/stealth.md
- Every session option and its default: https://docs.anchorbrowser.io/api-reference/browser-sessions/start-browser-session.md

## The ladder

Apply required settings before the first request. For a specified location, set the proxy country up front without adding unrelated options. Otherwise start on rung 1. Escalate only for a confirmed bot wall (see [blocked.md](blocked.md)).

1. **Default session.** An empty body. No proxy, no extra stealth, no captcha solving. Works on the Free plan.
2. **Stealth.** Anchor proxy with a country, extra stealth, captcha solving. The usual answer for a site that checks for bots.
3. **Residential.** Rung 2 with a residential proxy. For a site that scores datacenter addresses badly.
4. **Mac hardware.** A session on real Apple hardware. The strongest single setup in Anchor's published runs.

A rung is settled after **three runs** of a read-only step. Results move between visits, so one pass or one block proves little. Never repeat a write to test a rung.

## Couplings the docs state, gathered in one place

- Extra stealth stays on only while the proxy is active. Turn the two on together.
- Captcha solving needs an active proxy or a browser profile.
- Plans gate options: the proxy and captcha solving need Starter, extra stealth needs Growth. Plans: https://docs.anchorbrowser.io/pricing.md. If a required option is unavailable, stop and explain the constraint. Drop only optional settings and disclose the change.
- The recommended cloud configuration also turns `keep_http_cache` on and `adblock` and `popup_blocker` off. With `keep_http_cache` on, a request answered from cache never reaches request interception such as Playwright `page.route`, so leave it off when the script must see every request.
- On a Mac session `adblock`, `popup_blocker` and `keep_http_cache` have no effect. Mac sessions have their own limits on concurrency and duration; read them in the stealth page before planning parallel work.
- A site that shows a login or sign-up wall to a browser it has never seen: `browser.warm_up`, described under "Session warm-up" in the stealth page.

## Location

- A geo-fenced site: `country_code` on the proxy. Region and city targeting exist for the default proxy type only. Details and the country list: https://docs.anchorbrowser.io/advanced/proxy.md
- A site that must allowlist one address: https://docs.anchorbrowser.io/advanced/dedicated-sticky-ip.md
- A proxy provider the user already pays for: https://docs.anchorbrowser.io/advanced/bring-your-own-proxy.md
- Region-locked content: https://docs.anchorbrowser.io/advanced/anchor-vpn.md
- Cloudflare-protected sites that accept verified bots: https://docs.anchorbrowser.io/advanced/cloudflare-web-bot-auth.md

## Lifetime

A session ends on `max_duration` or on `idle_timeout`, whichever comes first, and Mac sessions have different defaults. Set both to fit the job, so a forgotten session ends itself: https://docs.anchorbrowser.io/advanced/session-timeout.md

## Done when

The chosen rung is the lowest one that passed three read-only runs and meets the requested constraints, or the user knows what prevented it.
