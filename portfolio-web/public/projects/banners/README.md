# Project banners and link icons

Add banner images here for each project. The project data in `lib/projects.ts` references these paths.

**Banner on each project card:** Each project’s `banner` image is shown at the top of its card. The card banner area is **full width × 160px height** (aspect ~2 : 1). For best quality, use at least **680×320px** (2x) or the same ratio. Cards without a `banner` show the gradient bar instead.

**Expected filenames** (you can rename to match your files):

- `commentmail.png` – CommentMail for LinkedIn
- `link-extractor.png` – Link Extractor to CSV
- `web2pdf-github.png` – Web2PDF GitHub link icon
- `web2pdf-page.png` – Web2PDF live page
- `charlotte-tableau.png` – Charlotte Tableau dashboard
- `3mt-dashboard.png` – 3MT Participation Dashboard (Tableau)
- `powerbi-hr-dashboard.png` – Dynamic HR Dashboard Power BI

**Update links:** In `lib/projects.ts`, replace any `url: "#"` with the real Chrome Web Store, GitHub, Tableau Public, or other URLs for each project’s `links` array.
