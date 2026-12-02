# NR-15 Monticello (Jefferson)

- Status: APPROVED by Rick on 2026-12-01. Main photo YF12s (CC BY-SA 3.0), west front from the west lawn (the nickel view). Details: HABS VA-241 sheet 3 (first floor plan) and sheet 21 (longitudinal section), public domain, cropped.
- Map: first card outside Europe. tools/make_origin_map.mjs gained two optional config fields, "inset" (locator area, default Europe) and "seas" (extra sea names); existing maps rebuild byte-for-byte unchanged. Updated tool saved at _incoming/nr-map-build/make_origin_map.mjs; copy it over tools/make_origin_map.mjs at wire-in.
- Wire-in at end of session: copy main.jpg, detail-1.jpg, detail-2.jpg to public/images/artworks as NR15-Main.jpg, NR15-Detail1.jpg, NR15-Detail2.jpg; NR-15.svg to public/maps/NR-15.svg; add the card from card.js (paths changed) to content/cards.js at slot 14; add sources-add.json (370–373) to content/sources.js; add IMAGE_CREDITS and PLACE_OF_ORIGIN entries.
