# VocalVista website

Static pages for the Android app VocalVista, made for GitHub Pages at
https://immaulik.github.io/VocalVista-Web/

| Page | Used for |
|---|---|
| `index.html` | Start page, with the dot singer to play with |
| `help.html` | Help and contact, opened from Settings in the app |
| `privacy.html` | Privacy policy, for Settings in the app and the Play Console |
| `terms.html` | Terms of use, opened from Settings in the app |
| `404.html` | Wrong addresses |

There is no build step: edit the HTML and push to `main`.

- The app opens the pages with `?app` at the end of the address. That hides the top menu and
  the footer, because the app has its own title bar.
- Change the date in the privacy policy or the terms whenever their text changes.
- **The policy describes the app without Firebase and without purchases.** Add Firebase
  (Analytics, Crashlytics, Remote Config) or Google Play purchases to it before a version
  with them is released.
- The Google Play button in `index.html` works once the app is live.
- `app-ads.txt` has to be at the top of the domain, so it belongs in the
  `immaulik.github.io` repository.

`assets/dots.bin` is a copy of the app's own dots. The Plus Jakarta Sans font is under the
SIL Open Font License, see `assets/PlusJakartaSans-OFL.txt`.
