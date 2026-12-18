# backlit (agent notes)

Next.js App Router. Landing at `/` (components/landing), the app at `/app` (components/Backlit.tsx), open to everyone: no sign-in, no accounts, no telemetry.
The look: components/Stage.tsx (`Glow` = screen-edge light from three blurred, masked conic-gradient rings driven by `--lvl`; `Lyrics` = bubbles or one big line, word by word).
Lyrics + art lookups run in the browser (lib/client.ts): LRCLIB v2 search → /api/get/{id} (word timing from its `lyricsfile` YAML, else LRC, else plain text spread out), iTunes Search for covers (shown with an Apple Music link).
Timing: lib/lrc.ts (pure, tested). Colours: lib/palette.ts (pure, tested). Tests: `npm test` (node --test, runs before `next build`).
The "follow your player" helpers are plain scripts served from public/link (mac.sh: osascript JXA + nc on 127.0.0.1:47817; windows.ps1: Windows media controls + HttpListener on localhost:47817). They answer GET /now with {player,title,artist,album,duration,position,playing,at}.
No AI, no database, no environment variables. The only server code is `app/api/video/route.ts` (finds a song's YouTube upload).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
