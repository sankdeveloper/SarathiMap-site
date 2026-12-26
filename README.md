# Sarathi Map product website

**Privacy First. AI Integrated.**

Public product website: https://sankdeveloper.github.io/SarathiMap-site/

This repository contains the product website, public images and GitHub Pages
workflow. Signed Android APKs are distributed as release assets. The Android app
source, signing keys and credentials are not part of this repository.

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
the Pages artifact. Each deployment downloads the latest public signed APK,
checksum and metadata into `site/assets/downloads/`, verifies its checksum, then
deploys the complete site. The Android app does not need to rebuild for website changes.

Publishing a new APK release in this repository also deploys the site automatically.
The download button always points to:

https://sankdeveloper.github.io/SarathiMap-site/assets/downloads/sarathi-map.apk

The alternative download is a permanent public release-asset URL:

https://github.com/sankdeveloper/SarathiMap-site/releases/latest/download/sarathi-map.apk

The local copy in the private Android repository is under `website/`. This public
repository mirrors that directory's contents, with `site/` and `.github/` at its root.

## Product claims and downloads

Feature descriptions follow the Android project's documented behavior. The Google
Maps comparison includes links to Google's current help pages and a review date.
Keep those claims current as either product changes. Existing app screenshots are
demonstrations using simulated trips; they are not promises of live traffic data.

The private Android project's **Publish public signed APK** workflow publishes only
the signed APK, `SHA256SUMS.txt` and `latest.json` here after each successful
**Build APKs** run. A fine-grained token restricted to this website repository
with Contents: read/write is stored in the private repository as
`SARATHI_SITE_PUBLISH_TOKEN`. It is never included in website files.

APK binaries are not committed to Git: their size exceeds GitHub's normal file
limit. The generated `site/assets/downloads/` directory is ignored by Git and is
populated by the deployment workflow. Public releases retain older builds. Replaying
an older Android build cannot replace a newer build as the public latest release.

The manual **Import verified signed APK** workflow is available for migration or
recovery. It accepts a temporary GitHub asset URL and previously verified metadata,
checks the downloaded file and signing certificate, then publishes and deploys it.
It does not require or store a credential for the private Android repository.

When previewing locally, the APK and metadata paths are populated only if you first
download a public release into `site/assets/downloads/`. The page's alternative
download link works without a local APK file.

Images are Sarathi Map's existing brand and app screenshots. Map data in screenshots
is © OpenStreetMap contributors; attribution is retained on the site and images.
