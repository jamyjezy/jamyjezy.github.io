# Video Editing Portfolio

A static portfolio site for GitHub Pages. Videos and images stream from Google Drive and play **inside the page**: a lightbox with Drive's embedded player, no redirect.

## Add or change work

Edit `projects.js`:

1. Upload the file to the Drive portfolio folder (it inherits "Anyone with the link → Viewer").
2. Copy its ID from the share link: `drive.google.com/file/d/<ID>/view`.
3. Add a line under the right category:
   ```js
   { id: "<ID>", title: "My new edit", type: "video" },
   ```
4. Commit and push. GitHub Pages updates in about a minute.

Your name, tagline, about text, contact email/links and the hero video are in the `SITE` block at the top of the same file.

## Preview locally

```bash
python3 -m http.server 5173
```
Then open http://localhost:5173.
