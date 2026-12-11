# REVIEW-MO — Modern Case Review

**Status:** APPROVED by Rick on 2026-12-11 (mock-up v3).

**Final work:** Robert Delaunay, *The Cardiff Team (L'Équipe de Cardiff)*, 1912–1913; Musée d'Art Moderne de Paris (AMVP 1115).
Image: Wikimedia Commons, "Robert Delaunay, 1913, L'Équipe de Cardiff, oil on canvas, 326 × 208 cm, Musée d'Art Moderne de la ville de Paris.jpg" (public domain); 1920-pixel copy in `src/`.

**Game files changed**
- `content/cards.js` — `window.DECKS[5].review` added at the end of the file.
- `content/sources.js` — sources 571–574 (see `sources-add.json`).
- `app.js` — the Modern review uses the 50-word response before the answer opens, like the other Novice reviews.
- `styles.css` — `.revdet img{width:auto}` keeps detail photos in proportion on every Case Review.
- `public/images/artworks/MO-Review-Main.jpg`, `MO-Review-Detail1.jpg`, `MO-Review-Detail2.jpg`.

**Decisions:** the introduction ends "Look closely and test the five claims above against this painting. Which of them can you find evidence for?"; no closing line after the answer; detail captions do not name what is shown.

`build_review.py` holds the approved text and the exact edits.
