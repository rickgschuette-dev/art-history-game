import json, sys

# Usage: python3 build_review.py SITE_DIR
site = sys.argv[1]

COMMONS = ("https://commons.wikimedia.org/wiki/File:Robert_Delaunay,_1913,_L%27%C3%89quipe_de_Cardiff,"
           "_oil_on_canvas,_326_%C3%97_208_cm,_Mus%C3%A9e_d%27Art_Moderne_de_la_ville_de_Paris.jpg")
PD = {"author": "Robert Delaunay", "license": "public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}

review = {
 "id": "REVIEW-MO",
 "title": "The Case File",
 "crumb": "Modern Period, circa 1870 C.E. – 1970 C.E.",
 "lead": "These Modern cases are closed. Across this file, you have seen artists paint the life of their own time, set color free, take the picture apart and build with iron, steel and glass. Here is what your evidence adds up to.",
 "traitsHead": "What the evidence shows",
 "traits": [
  {"id": "modernlife", "claim": "Artists turned to the life of their own time",
   "note": "A rainy street, a crowded park, a young ballet student and an all-night diner took the place of ancient heroes and saints.",
   "cases": ["MO-03", "MO-04", "MO-05", "MO-35"]},
  {"id": "color", "claim": "Color and brushwork could express what the artist felt",
   "note": "Artists chose colors and strokes for their force rather than to match nature, from a swirling night sky to blue horses and a red field.",
   "cases": ["MO-07", "MO-09", "MO-22", "MO-31", "MO-32"]},
  {"id": "rebuilt", "claim": "A picture could be taken apart and rebuilt",
   "note": "Artists flattened space, broke forms into planes and blocks, and some left recognizable subjects behind altogether.",
   "cases": ["MO-10", "MO-23", "MO-28", "MO-30", "MO-33"]},
  {"id": "materials", "claim": "New materials changed what could be built",
   "note": "Iron, steel, glass and reinforced concrete made soaring towers, skyscrapers, walls of glass and cantilevered terraces possible.",
   "cases": ["MO-06", "MO-15", "MO-26", "MO-27", "MO-29"]},
  {"id": "design", "claim": "Good design belonged in everyday objects",
   "note": "Designers brought an artist’s care to a teapot, a chair, a printed fabric, a glass window and a piece of jewelry.",
   "cases": ["MO-11", "MO-12", "MO-13", "MO-18", "MO-20"]}
 ],
 "work": {
  "head": "One last work",
  "kicker": "You have not seen this work before.",
  "lede": "Robert Delaunay painted The Cardiff Team in 1912–1913. Its title names a rugby team from Cardiff, in Wales. Look closely and test the five claims above against this painting. Which of them can you find evidence for?",
  "image": "public/images/artworks/MO-Review-Main.jpg",
  "alt": "A tall painting made of bright, overlapping patches of color. At the center, a rugby player in a dark shirt leaps to catch an oval ball while players in blue-and-white shirts and one in orange crowd around him. Above them are a yellow billboard reading ASTRA, a green sign reading DELAUNAY, a red Ferris wheel, a tall, pointed dark green tower and a pale yellow biplane in a blue sky.",
  "caption": "Robert Delaunay, The Cardiff Team (L’Équipe de Cardiff), 1912–1913; oil on canvas; Musée d’Art Moderne de Paris.",
  "credit": dict(url=COMMONS, **PD),
  "detail": {
   "image": "public/images/artworks/MO-Review-Detail1.jpg",
   "alt": "The upper right of the painting: a red Ferris wheel curves through a blue sky with small white clouds, beside a tall, pointed dark green tower. The corner of a pale yellow biplane shows at the upper left.",
   "caption": "Detail: the sky at the upper right.",
   "credit": dict(url=COMMONS, **PD)},
  "detail2": {
   "image": "public/images/artworks/MO-Review-Detail2.jpg",
   "alt": "The center of the painting: a player in a dark shirt stretches both arms overhead to catch an oval ball, between a yellow billboard with large red letters and a green sign with white letters.",
   "caption": "Detail: the leaping player at the center.",
   "credit": dict(url=COMMONS, **PD)},
  "placeholder": "I recognize…",
  "revealBtn": "Show what an art historian would say",
  "reveal": [
   "Delaunay based the leaping players on a newspaper photograph of a rugby match between Cardiff and Paris. Around them he placed sights of the newest Paris: the city’s famous Ferris wheel, a biplane and a billboard for Astra, a company that built aircraft. The green sign at the right carries his own name.",
   "Delaunay saw the Eiffel Tower as the great symbol of modern life and painted it many times. It remained the tallest structure in the world until New York’s Chrysler Building rose. Compare it with the Eiffel Tower and the Chrysler Building in this file, and compare the leaping players with Boccioni’s Unique Forms of Continuity in Space, made the same year to show a body in motion.",
   "The broken, overlapping planes recall Picasso’s Les Demoiselles d’Avignon and Gris’s Portrait of Pablo Picasso, but Delaunay filled them with strong colors set side by side, as Matisse did in Dance (II). He took the idea of “simultaneous contrasts” from an 1839 book on how colors change one another, and the poet Guillaume Apollinaire named his style Orphism. By 1913 he was painting rings of pure color, moving toward abstraction as Kandinsky did."
  ],
  "closing": "A case file is not just a list of works. It is evidence you can use to make connections and ask new questions."
 },
 "sourceNums": [571, 572, 573, 574]
}

sources = [
 {"n": 571, "type": "Museum record", "cite": "Robert Delaunay, “L’équipe de Cardiff,” 1912–1913, AMVP 1115. Musée d’Art Moderne de Paris, Paris Musées Collections.",
  "url": "https://www.parismuseescollections.paris.fr/fr/musee-d-art-moderne/oeuvres/l-equipe-de-cardiff"},
 {"n": 572, "type": "Museum record", "cite": "Robert Delaunay, “L’Équipe de Cardiff [The Cardiff Team],” 1922–1923. National Galleries of Scotland, collection record.",
  "url": "https://www.nationalgalleries.org/art-and-artists/472/l%C3%A9quipe-de-cardiff-cardiff-team"},
 {"n": 573, "type": "Museum collection", "cite": "Robert Delaunay, “Simultaneous Contrasts: Sun and Moon,” Paris, 1913. The Museum of Modern Art, New York.",
  "url": "https://www.moma.org/collection/works/78302"},
 {"n": 574, "type": "Museum record", "cite": "Robert Delaunay, “The Eiffel Tower and Curtain,” 1910. The Metropolitan Museum of Art, New York.",
  "url": "https://www.metmuseum.org/art/collection/search/490568"}
]

# cards.js: append the review after the last line
cp = site + "/content/cards.js"
s = open(cp, encoding="utf-8").read()
assert "REVIEW-MO" not in s
assert s.rstrip().endswith("})();")
s = s.rstrip("\n") + "\nwindow.DECKS[5].review=" + json.dumps(review, ensure_ascii=False, indent=1) + ";\n"
open(cp, "w", encoding="utf-8", newline="\n").write(s)

# sources.js: append compact entries before the closing bracket
sp = site + "/content/sources.js"
t = open(sp, encoding="utf-8").read()
assert '"n":571' not in t and t.rstrip().endswith("];")
body = ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in sources)
i = t.rstrip().rfind("\n];")
t = t[:i] + ",\n" + body + t[i:]
open(sp, "w", encoding="utf-8", newline="\n").write(t)

# app.js: the Modern review uses the same 50-word submission as the other Novice reviews
ap = site + "/app.js"
a = open(ap, encoding="utf-8").read()
old = "d.id==='neoclassical-romantic',canReveal"
assert a.count(old) == 1
a = a.replace(old, "d.id==='neoclassical-romantic'||d.id==='modern',canReveal")
open(ap, "w", encoding="utf-8", newline="\n").write(a)
css = site + "/styles.css"
c = open(css, encoding="utf-8").read()
old = ".revdets{display:grid;gap:1rem;grid-template-columns:1fr 1fr;align-items:start}"
assert c.count(old) == 1 and ".revdet img{width:auto}" not in c
c = c.replace(old, old + "\n.revdet img{width:auto}")
open(css, "w", encoding="utf-8", newline="\n").write(c)
print("ok")
