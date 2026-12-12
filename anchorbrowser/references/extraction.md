# One page, one call

Use one call when the URL alone reproduces the requested state. After login, navigation or filtering, capture the current tab in the same session instead.

| Need | Use | Docs |
| --- | --- | --- |
| The rendered page of a site that blocks plain HTTP | Web Unlocker (`POST /v1/tools/fetch/webpage`) | https://docs.anchorbrowser.io/advanced/web-unlocker.md |
| A screenshot of a URL | Screenshot Webpage | https://docs.anchorbrowser.io/tools/screenshot-webpage.md |
| A PDF of a URL | Get Page PDF | https://docs.anchorbrowser.io/api-reference/tools/get-page-pdf.md |
| Run a snippet of browser code and return its output | Execute Code Snippet | https://docs.anchorbrowser.io/tools/execute-code-snippet.md |

## When to leave this path

- The page needs clicks, typing or scrolling before the data appears: a web task (see [tasks.md](tasks.md)).
- The page sits behind a login: a session with an identity (see [logins.md](logins.md)).
- Many pages from one site, with state kept between them: one session driven step by step, so the site sees one visitor.

## Files

For a site's own export, download the original in the working session, not a printout. Wait for completion and retrieve files before closing. Check contents and type (a login page isn't a document), requested date range and file count. Resolve authentication or report gaps; a click or link isn't delivery.

- Downloads a session makes: https://docs.anchorbrowser.io/advanced/file-download.md
- Uploading a file into a page: https://docs.anchorbrowser.io/advanced/file-upload.md

## Done when

The content or file is in hand and its source URL is reported with it. An empty or challenge page is reported as one, and the next step is [blocked.md](blocked.md).
