# Sarah Fatima Lari — Portfolio

A one-page interactive portfolio: an eye-tracking avatar, a walkable 3D art gallery with music, a sketchbook, and a 3D iPad with digital art.

It is a single static file (`index.html`). There is no build step and no dependencies to install.
Three.js and the Google Fonts load from CDNs at runtime.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

## Push to GitHub
```
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## Visitor notes (shared across all visitors)
**Required for letters to be visible on every device.** The "Leave a note" feature saves notes through `api/notes.js`, which needs a small free database. Do this once:
1. In your Vercel project open **Storage** and add **Upstash Redis** (or Vercel KV) from the Marketplace, then connect it to the project.
2. Redeploy. The environment variables are added automatically.

Until storage is connected, a letter is only kept in the browser of the person who wrote it (the page tells them so). Notes are capped at 400 characters and the newest 200 are kept.
To remove a note, delete the entry from the `notes` list in your Redis dashboard.

## Notes
- `index.html` is about 13 MB because all artwork, songs and images are embedded in it.
- The playlist uses commercial songs. Swap in music you have the rights to before sharing the site publicly.
