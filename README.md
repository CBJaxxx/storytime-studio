# StoryTime Studio — website

Static download site for StoryTime Studio. No build step: plain HTML, CSS and JavaScript.

## Publish on GitHub Pages

1. Create a GitHub repository (for example `storytime-studio`) and push the **contents of this folder** to it:
   ```
   git init
   git add .
   git commit -m "StoryTime Studio website"
   git branch -M main
   git remote add origin https://github.com/<your-user>/<repo>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Your site will be live at `https://<your-user>.github.io/<repo>/` within a minute or two.

## The download file

`downloads/StoryTimeStudio.exe` (~60 MB) is served straight from the repository. GitHub warns about files over
50 MB but accepts them up to 100 MB, so this works as-is.

**Recommended for future versions:** attach the exe to a GitHub Release instead (Releases → Draft a new release →
upload `StoryTimeStudio.exe`), delete `downloads/`, and set in `assets/js/main.js`:

```js
downloadUrl: "https://github.com/<your-user>/<repo>/releases/latest/download/StoryTimeStudio.exe",
```

## Updating for a new version

Edit the `RELEASE` block at the top of `assets/js/main.js` (version, size, download URL, SHA-256).
Get the checksum in PowerShell with:

```
Get-FileHash .\StoryTimeStudio.exe -Algorithm SHA256
```
