# Ma’adubatul Qur’an | Muqriy-Agiri

An independent listening site for the complete Qur’an recitation by Shakirulah Abdulfatai Agiri. The 114-sūrah index and individually published Audiomack recordings are presented separately.

## Run locally
No packages or build step are required:
```sh
python3 -m http.server 4177
```
Open `http://localhost:4177/`. Internet access is needed only when launching an Audiomack player or visiting an outbound link.

## Source and assets
- `index.html` includes the manual full-bleed hero slides, a labeled prototype countdown, selected recitations, recording story, archive, reciter profile, and donation information.
- `about.html` contains the reciter’s biography, his studies at Markaz, Shaykh Adam’s influence, and project credits.
- `style.css` defines the ink, stone and muted-blue visual system, responsive layout, keyboard focus, and reduced-motion support.
- `app.js` contains the bilingual 114-sūrah index, 15 public Audiomack tracks, search and player controls. The published Juz 28 album has a direct Audiomack link. The site does not preload players or autoplay audio.
- The three editorial images are illustrative, not documentation of the recording session. The profile photo is from the reciter’s own Audiomack profile, credited on the page. No institutional crest is used.
- Noto Naskh Arabic Bold and Fraunces Bold are self-hosted under the included SIL Open Font Licenses.
- **Visual reference:** large, clearly separated Arabic type and disciplined exhibition photography, informed by the Saudi cultural work of Diriyah and AlUla and the Arabic editorial layout studies reviewed for the design. No third-party template or asset was copied.

The prototype timer counts down to the fixed date in the time element, formatted in WAT, and stops at zero. This is not a confirmed release date. Unlinked archive rows are informational. The donation section explains what contributions could support, but does not accept payments or collect personal data. Add approved release files, recipient and payment configuration only when they are supplied and authorized.
