<!--
  Sarah's Art Gallery
  A soft, pink README for a personal interactive portfolio.
-->

<div align="center">

  <h1>୨୧ Sarah's Art Gallery ୨୧</h1>
  <p><strong>A little corner of the internet where art, code, music, and imagination meet.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Made%20with-Love-ff8fbd?style=for-the-badge" alt="Made with love" />
    <img src="https://img.shields.io/badge/Experience-Interactive-f7b2d9?style=for-the-badge" alt="Interactive experience" />
    <img src="https://img.shields.io/badge/Hosted%20on-Vercel-222222?style=for-the-badge&logo=vercel&logoColor=white" alt="Hosted on Vercel" />
  </p>

  <p><em>♡ Explore the gallery. Enjoy the little details. Leave a note. Make yourself at home. ♡</em></p>

</div>

---

## 🌷 About the project

**Sarah's Art Gallery** is a personal, interactive portfolio designed as more than a traditional collection of project links. It brings together a playful digital art space and a portfolio experience, inviting visitors to explore, look around, and discover creative work.

The experience combines a walkable 3D gallery, an animated eye-tracking avatar, a sketchbook, digital artwork displayed on a 3D iPad, music, and a shared visitor-notes feature.

The project is built as a lightweight static website with a small serverless API for visitor notes. There is no traditional frontend build pipeline.

## 🎀 Experience highlights

| Feature | What it does |
| --- | --- |
| **Interactive 3D gallery** | Explore a virtual gallery space and discover the artwork in an immersive way. |
| **Eye-tracking avatar** | A character with animated eyes that follow the visitor's pointer, adding personality to the page. |
| **Sketchbook** | A dedicated space for showcasing sketches and creative work. |
| **3D iPad display** | A stylized 3D iPad presents digital artwork as part of the gallery experience. |
| **Music experience** | Music accompanies the visit and adds atmosphere to the space. |
| **Visitor notes** | Visitors can leave a short message. When the shared storage is configured, notes are available across devices. |

## 🩷 Tech stack

The project keeps its frontend simple and direct:

- **HTML** for the page structure and application markup.
- **CSS** for styling, layout, and visual presentation.
- **Vanilla JavaScript** for interactions and application behavior.
- **Three.js** for the 3D gallery experience.
- **Google Fonts** for typography.
- **Vercel Functions** for the visitor-notes API.
- **Upstash Redis** for shared note storage.

Three.js and Google Fonts are loaded from CDNs at runtime. The project does not require a frontend framework, package installation, or a compilation step.

## 📁 Project structure

```text
sarahs-art-gallery/
├── api/
│   └── notes.js          # Serverless API for shared visitor notes
├── index.fixed.html      # Main self-contained website
├── vercel.json           # Vercel routing and cache configuration
├── .gitignore
└── README.md
```

The main website is contained in `index.fixed.html`. The artwork, images, and audio assets are embedded in the page, which makes the main HTML file relatively large.

> **Note:** The repository currently contains `index.fixed.html` rather than a file named `index.html`. For a standard Vercel static deployment, make sure the deployed entry point is named `index.html` or configure the project so that requests to the root serve `index.fixed.html`.

## ✉️ Shared visitor notes

The visitor-notes feature is powered by the serverless function in `api/notes.js`. It uses the Upstash Redis REST API directly, so an additional npm package is not needed.

### How it works

- **GET `/api/notes`** retrieves the latest saved notes.
- **POST `/api/notes`** validates and saves a new note.
- Notes are stored in a Redis list under the key `notes`.
- Each note is limited to **400 characters**.
- The API retains up to **200 notes**, with the newest notes first.
- The API responds with `Cache-Control: no-store` so note requests are not cached.

### Configure Upstash Redis

To make notes visible to visitors across different devices, connect a Redis database to your Vercel project.

1. Deploy the repository to Vercel.
2. Open the project in the Vercel dashboard.
3. Open **Storage** and connect an Upstash Redis database, or connect an existing Upstash database.
4. Make sure the project has the following environment variables:

   | Variable | Purpose |
   | --- | --- |
   | `KV_REST_API_URL` | Upstash Redis REST endpoint |
   | `KV_REST_API_TOKEN` | Token used to authenticate Redis requests |

   The API also accepts the equivalent `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` variable names.

5. Redeploy the project after configuring the environment variables.

If Redis is not configured or temporarily unavailable, the API returns an error response. The page may provide a browser-local fallback depending on its current client-side behavior. Browser-local notes are not shared between devices.

### Managing notes

Notes are stored in the Redis list named `notes`. To remove a note, you can manage the list from your Upstash Redis dashboard. Take care when editing the list directly.

## 🚀 Run locally

Because the frontend is static, you can preview the main page using any local static HTTP server.

For example, with Python installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.fixed.html
```

The static preview is suitable for exploring the frontend. The visitor-notes API is a Vercel serverless function, so its shared-storage behavior requires a compatible deployment or local function environment with the Redis environment variables configured.

## ☁️ Deploy to Vercel

This repository is designed for Vercel.

1. Push the repository to GitHub.
2. Open [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import `doctorocty/sarahs-art-gallery`.
4. Select **Other** as the framework preset.
5. Configure the project so the root URL serves the main page. The current main file is `index.fixed.html`, so ensure it is served as `index.html` in the deployment output.
6. Add the Upstash environment variables described above if you want shared visitor notes.
7. Deploy the project.

The repository includes a `vercel.json` file that sets cache headers for static content and disables caching for API routes.

## 🛠️ Configuration and maintenance

- **Main page:** Update the content and experience in `index.fixed.html`.
- **Visitor notes:** Review `api/notes.js` to change validation, storage behavior, or note limits.
- **Deployment headers:** Update `vercel.json` if caching behavior needs to change.
- **External assets:** Three.js and Google Fonts are loaded from external CDNs, so visitors need an internet connection for those resources.

## 🎨 Design philosophy

The project is meant to feel personal, playful, and exploratory. Rather than presenting everything as a conventional portfolio grid, it uses a gallery-inspired environment to make browsing feel like a small digital visit.

A little pink, a little creativity, and lots of attention to the details. ♡

## 📌 Important notes

- The main HTML file is large because artwork, images, and audio are embedded directly in it.
- The music experience may include copyrighted commercial tracks. Make sure you have the appropriate rights or replace those tracks with audio you are permitted to distribute before making the site public.
- Shared visitor notes require valid Upstash Redis credentials in the Vercel environment.
- Do not commit database tokens or other secrets to the repository.
- The repository currently uses `index.fixed.html` as its main page filename. Confirm the Vercel entry-point configuration before deploying.

## 💌 Credits

Created with care by **[Sarah Fatima Lari](https://github.com/doctorocty)**.

Thanks for stopping by. Have a lovely time exploring! 🌸

<div align="center">
  <sub>Made with ♡, creativity, and a little bit of pink magic.</sub>
</div>
