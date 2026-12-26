# Sarathi Map product website

**Privacy First. AI Integrated.**

Public product website: https://sankdeveloper.github.io/SarathiMap-site/

This repository contains only the product website, its public images and its
GitHub Pages workflow. The Android app source, signing keys and credentials are
not part of this repository.

## Preview

No build tools or package installation are required:

```sh
python -m http.server 8080 --directory site
```

Open http://localhost:8080. The site uses local images, system fonts and vanilla
JavaScript. It loads no analytics, third-party fonts, live map tiles or AI SDKs.

## Publish

GitHub Pages is configured to use **GitHub Actions**. Push changes to `site/` on
`main`, or run **Publish product website** manually. Only `site/` is uploaded as
the Pages artifact. The Android app does not need to build for the website to deploy.

The local copy in the private Android repository is under `website/`. This public
repository mirrors that directory's contents, with `site/` and `.github/` at its root.

## Product claims and downloads

Feature descriptions follow the Android project's documented behavior. The Google
Maps comparison includes links to Google's current help pages and a review date.
Keep those claims current as either product changes. Existing app screenshots are
demonstrations using simulated trips; they are not promises of live traffic data.

Android releases are currently private and have not been published for public
download. The website states that repository access is required. When a public
download channel is ready, update the release links and availability text in
`site/index.html` and `site/privacy.html` together.

Images are Sarathi Map's existing brand and app screenshots. Map data in screenshots
is © OpenStreetMap contributors; attribution is retained on the site and images.
