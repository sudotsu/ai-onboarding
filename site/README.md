# Participant website

A dependency-free static experience for curriculum V1.3. Build from repository root with `npm run build` (requires Node 18+). Serve `site/public` with a local static server for preview. Vercel publishes only that directory. The build verifies all canonical prompt files against the standalone guide and generates `content.js` from the curriculum. Keep design and navigation in `site/public/app.js` and `styles.css`. When editing curriculum structure, update the build and view mapping deliberately.

No server-side storage, analytics, API calls or participant accounts. The browser stores only progress, selected variant and numeric scores; actual conversations stay in the participant's AI application. The site is a pilot, not a validated efficacy claim. No model configuration is applied automatically. User copies prompts and completes settings manually.
