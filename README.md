# RITX 2.0 — Ritesh Yadav

A responsive, AI-futuristic personal portfolio with a premium minimalist layout and a developer-OS-inspired interactive lab.

## Run locally

No dependencies, API keys or build step are required.

```sh
python -m http.server 8000
```

Open http://localhost:8000. The site uses standard HTML, CSS and JavaScript, so it also works on static hosts.

## Features

- Responsive hero, featured project filters, case-study dialogs and original project screenshots.
- Bento profile, categorized skill stack, learning timeline and certificate previews.
- Interactive K-nearest neighbors demo (illustrative sample data) and developer terminal.
- Local portfolio assistant with keyword retrieval; it is not a generative AI chatbot and sends no chats to a server.
- Theme switch, recruiter mode and keyboard command menu (Ctrl/Command + K).
- Public GitHub profile data with a graceful fallback when network access or rate limits prevent loading.
- Printable portfolio résumé summary (not an official uploaded résumé).
- Contact form opens a prefilled email draft; the visitor must send it.

## Customize

- Profile content and section structure: `index.html`
- Colors, responsive styles and layouts: `style.css`
- Projects, skill categories, certificate labels, assistant knowledge: `app.js`
- Existing project pictures, portrait and certificate images: `assets/`

Project descriptions come from Ritesh's existing public repositories. Screenshots are original project assets; workflow illustrations are labeled. The site avoids fabricated project metrics, claims of live AI inference, and unsupported certification of safe drinking water.

## Publish with GitHub Pages

In repository **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. GitHub will display the published URL after deployment. A custom domain can be configured there later.

## Future integrations

Add a real résumé PDF, verified LeetCode profile, hosted RAG service with server-side secrets and contact submission service when the relevant information/accounts are supplied. Do not commit API keys.
