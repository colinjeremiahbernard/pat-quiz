# For Pat 👀 — Inside-Joke Quiz

A tiny, mobile-first static quiz app made for Pat. Zero build step, no dependencies, and ready to deploy anywhere.

## 1. Customize Your Inside Jokes

Open [`quiz-config.js`](./quiz-config.js) and edit:
- `senderName` & `intro` text
- `questions` (supports `"choice"`, `"who"`, and `"slider"` question types, with custom reactions per answer)
- `results.tiers` & `results.scratchCard` (the thumb-scratch prize card at the end)

## 2. Publish a Live Link

### Option A: GitHub Pages (recommended)
1. Create a new repository on GitHub (e.g. `pat-quiz`).
2. Push this folder to `main`:
   ```bash
   git remote add origin https://github.com/<your-username>/pat-quiz.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**:
   - Under **Build and deployment → Source**, pick **GitHub Actions** (uses `.github/workflows/deploy-pages.yml`) **or** **Deploy from a branch** (`main`, `/ (root)`).
4. Your live link will be `https://<your-username>.github.io/pat-quiz/`.

### Option B: Deploy Anywhere Else
Because this is pure static HTML/CSS/JS with no build step, you can also drag-and-drop this folder directly into **Netlify Drop**, **Cloudflare Pages**, or **Vercel**.
