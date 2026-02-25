# Fix "missing required error components" / ENOENT app-paths-manifest.json

Your `.next` folder can get **corrupt or incomplete**, or the project path can cause issues. Try these in order.

## 1. Full clean rebuild (do this first)

1. **Stop the dev server** – In the terminal where `npm run dev` is running, press **Ctrl+C** and wait until it fully stops.

2. **Delete the cache**
   - Run: `npm run clean`
   - If you see "operation not permitted" or "EPERM", try: `npm run clean:win` (PowerShell)
   - If that still fails: **close Cursor/VS Code**, then in File Explorer delete the **`.next`** folder inside your project, then reopen the project.

3. **Start the dev server again**  
   Run: `npm run dev`  
   Or: `npm run fresh` (clean + dev – only after the server is stopped).

4. **Hard refresh the browser** – Open http://localhost:3000 and press **Ctrl+Shift+R**.

## 2. If the error persists: move project to a path without spaces

Next.js on Windows can misbehave when the project path has **spaces** (e.g. `recent projects`, `urvan os`).

- Copy or clone the project to a short path **without spaces**, e.g. `C:\dev\urvan-os` or `C:\projects\urvanos`.
- Open that folder in Cursor, run `npm install`, then `npm run dev`.
- If the app works there, keep using that path for development.

## 3. What was changed in the app to reduce errors

- **Root layout** – The animated background was removed from the root layout so the app doesn’t rely on a dynamic chunk that can fail to load. The page background still uses the gradient from CSS.
- **Next config** – Simplified so it’s less likely to trigger path/manifest issues.
- Use **clean + fresh start** after any "missing required error components" or ENOENT errors.
