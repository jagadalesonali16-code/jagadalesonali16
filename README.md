# Sonali Jagadale — Portfolio

A responsive, single-page portfolio for Sonali Jagadale, a Senior Frontend Developer and UI/UX Designer.

## Run locally

1. Open a terminal in this folder.
2. Start a local web server:

   ```powershell
   py -m http.server 8000
   ```

   If `py` is unavailable, use `python -m http.server 8000`.
3. Visit [http://localhost:8000](http://localhost:8000) in a browser.
4. Stop the server with `Ctrl+C`.

## Project structure

```text
index.html
styles.css
script.js
assets/
  Sonali-Jagadale-Resume.txt
  sonali-profile.jpg
sections/
  home/styles.css
  about/styles.css
  certificates/styles.css
  projects/styles.css
  contact/styles.css
```

The page uses native HTML, CSS, and JavaScript without a build step or third-party libraries. Each section's styles are kept in its own folder; shared layout, navigation, and interaction styles live at the project root.
