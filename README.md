# Ma’adubatul Qur’an | Muqriy-Agiri

An independent listening site for the Qur’an recitation by Shakirulah Abdulfatai Agiri (Muqriy-Agiri). The two featured tracks use official Audiomack embeds that load only after a listener opens the player, with direct Audiomack links alongside them. The tracks are distinct from the full-recording release represented by the searchable archive.

## Run locally

No packages or build step are required:

```sh
python3 -m http.server 4177
```

Open `http://localhost:4177/`. Use the server or HTTPS to test the clipboard and share controls. Opening the file directly is sufficient to navigate and search, but it does not produce a shareable URL.

## Source and assets

- `index.html` contains the bilingual hero, public listening cards, searchable archive, recording story, reciter profile, support and footer.
- `style.css` contains the responsive navy, sky and white visual system, keyboard focus states and mobile layouts.
- `app.js` contains the 114 sūrah entries, indexed Arabic/Latin/numeric search, selected-track state, verified external audio links and share utilities.
- `hero.webp` and `archive-art.webp` are editorial images, not documentation of the recording. Use only a verified and approved reciter portrait; the site can use a neutral monogram if no approved portrait is available.
- The public site acknowledges historical influence from Markaz in text, without using the institution's crest or implying endorsement.

The full recording and payment details are not connected. For launch, approve the master recording rights and credits, prepare a reviewed track manifest and deliver audio from managed media storage rather than Git. Confirm the support recipient and payment setup before adding any contribution flow.
