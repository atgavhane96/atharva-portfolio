# Atharva Gavhane Portfolio

Live site: https://atharva-portfolio-fawn.vercel.app

A responsive static portfolio with selected projects, a searchable GitHub
repository index, a public resume and links to GitHub and LinkedIn.

## Run locally

From this directory, serve the public folder:

```sh
python3 -m http.server 8000 --directory public
```

Open http://localhost:8000.

## Update content

The page content and repository list live in `public/index.html`. Project
briefs and repository filters live in `public/app.js`. Styles are in
`public/styles.css`, with images and the public resume in `public/assets`.

The public resume omits the phone number and street address from the source
resume. The original private file is not included in this repository.

## Deploy

The Vercel configuration serves the `public` directory as a static site.
This directory is linked locally to the Vercel project. To publish an update
from this directory, run `vercel deploy --prod`. GitHub and Vercel currently
receive updates separately.
