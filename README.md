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

## Interface rules

- Navy is the brand color. Pale blue marks hover and selected states. White and gray establish reading surfaces.
- Georgia headings and system sans UI use a small type scale; the Arabic content uses Arabic-capable fallback fonts. The 4/8px rhythm and single 4px control radius apply throughout.
- All navigation icons share a 24px outline system drawn at 20px. No gradient, glow, emoji, decorative status dot, or nested card is used.
- The archive has a visible field label, match count, empty results and a clear control. The Audiomack player offers loading, timeout, retry and a direct link. Copy has a success message and a manual fallback. No submission form or payment workflow is connected.
- Vercel serves the favicon and Open Graph preview at the public hostname; it keeps this preview out of search via a noindex header.
