# Omkar Mortale — AI / ML & Data Science Portfolio

A custom React + Vite portfolio with a dark editorial visual direction, responsive layouts, animated sections, filterable project cards, interactive case-study modals, internship and education timeline, certificates, contact links and downloadable resume.

## Run locally

1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Production build

Run `npm run build`. Vite creates the production website in `dist/`.

## Deploy to GitHub Pages

The repository deploys automatically through `.github/workflows/deploy.yml` whenever `main` is updated.

1. In the GitHub repository, open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Commit and push this project to `main`.

The public URL will be: `https://omkar19960.github.io/omkar_portfolio/`

## Deploy to Vercel

Import this repository into Vercel and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Included assets

`public/assets/` contains the supplied profile photo, resume PDF and two certificate PDFs. The profile image is used as provided; the website does not generate or substitute a face.

## Accuracy notes before publishing

- Check the content in each project case study against the current GitHub repository.
- Confirm the education graduation year and CGPA before adding them; neither is displayed as a guessed value.
- Confirm that the LinkedIn URL is correct and that the resume is the version you want public.
- Skills shown are taken from the resume and project details shared for this portfolio. Remove any technology you do not feel comfortable discussing.
