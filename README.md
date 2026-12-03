# NimblCut website

Static files for [nimblcut.com](https://nimblcut.com), ready to publish on **free GitHub Pages**. This repository is **website files only**: no app source, no Xcode project, no signing certificates, no secrets, and no App Store Connect credentials.

Vid will create the GitHub repository and push this folder. Do not change DNS, buy a plan, sign up, or push from this working copy until he does.

## What is here

- `index.html` — home page (listing pitch, a text “Coming soon on the App Store” badge, not Apple’s badge artwork)
- `support/index.html` and `privacy/index.html` — Support and Privacy, at `/support` and `/privacy`
- `music-preview/index.html` — unlisted preview of the eight CC0 launch tracks (`noindex`, disallowed in `robots.txt`, not linked in the nav)
- `assets/music/` — those eight HoliznaCC0 MP3s (CC0 1.0; about 49.8 MiB total). Rights register is in the launch drafts, not in this repo
- `assets/site.css` and self-hosted Poppins (`assets/fonts/`, SIL Open Font License, `OFL.txt`)
- `CNAME` — exactly `nimblcut.com` (GitHub Pages custom domain)
- `robots.txt`, `404.html`, and favicon files from the R5 brand icon

Contact on the site is support@nimblcut.com. The privacy policy effective date is a placeholder: “Effective on the 1.0 release date.” A mailing address is not listed on this website.

## Publish (for Vid)

1. Create a public GitHub repository under the `viddysoftware` account (the `www` CNAME in the DNS note points at `viddysoftware.github.io`).
2. Push these files to the default branch.
3. In the repository: Settings → Pages → Deploy from a branch → `/` (root).
4. **Before pointing DNS at Pages**, verify `nimblcut.com` under GitHub account Settings → Pages (a TXT record). Then set the custom domain to `nimblcut.com` in the repository Pages settings. Exact records are in `../site/DNS-porkbun.md` in the launch drafts (not in this website repo). Do not change DNS until you are ready.

GitHub will issue an HTTPS certificate after the records resolve. Enable “Enforce HTTPS” when the checkbox becomes available.

Mail records for support@nimblcut.com must be left in place when the website records are added.

## Brand

Colors and the wordmark follow the locked R5 / round 6 brand: ink `#111827`, sky-blue accent `#38BDF8`, speed-zone green / orange / red `#22C55E` `#F59E0B` `#EF4444`, and red “mbl” in the wordmark. Body text uses the system UI font. Headings and the wordmark use self-hosted Poppins.
