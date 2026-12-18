# Card Standard: Story Text and Footnotes

**Project:** Case Files: Art History (arthistorygame.netlify.app)
**Established:** 2026-12-12, from the NR-23 pilot (Courbet, *The Stone Breakers*)
**Applies to:** every card in every deck, and to the Classical Primer.

This governs **what a card may claim and how every claim is documented.**
`DESIGN_RULES.md` remains authoritative for format conventions — intro length, Words to Know
pronunciation rules, detail-image cropping, zone keys.

---

## 1. The governing principle

> **The Story text carries only what the student cannot see. The footnotes carry the evidence.
> The observation exercise carries the looking.**

A student spends the first part of every card looking at the image and writing down what they see.
The Story text must not do that work for them. It supplies what no amount of looking can supply:
history, circumstance, intention, reception, and the fate of the object.

---

## 2. The level ladder

Footnotes are written **once, at the highest level the sources support** — Master level. Card text is
drawn upward from them as the decks ascend. Nothing is researched twice.

| Level | What the card text carries |
|---|---|
| **Novice** | History and story only. Who made it, when, where, under what circumstances. What the artist or contemporaries said and did. What became of the object. Nothing observable. |
| **Apprentice** | Adds the documentary record: what catalogues, letters and inventories say about the object; the physical facts attested from the canvas. |
| **Journeyman / Artisan** | Adds reception, provenance, exhibition history, and the places where accounts conflict. |
| **Master** | Adds historiography, source criticism, the state of the literature, and what remains unresolved. |

---

## 3. What is forbidden in Novice Story text

Cut anything a student could write down by looking:

- Pose, gesture, direction of gaze, what fills the background, where a figure stands.
- Colour, light, brushwork, surface, texture.
- Clothing, objects, inscriptions and their placement.
- Composition and its effects.
- Anything beginning "Notice...", "Look at...", "You can see...".

Keep, because none of it is visible:

- Dates, places, names, circumstances of making.
- What the artist wrote or said, and to whom.
- Who sat for it, who commissioned it, who paid, how much.
- How contemporaries reacted, and who disagreed with whom.
- Where it went afterwards, and what happened to it.
- Why the artist did something — intention, stated in a document.

**No academic phrasing in Novice Story text (Rick, 2026-12-15).** Do not write that a work or a
scene "is read as", "has been read as", or that a "reading" of it is uncertain, and avoid academic
phrasing of the same kind. Say plainly who thinks what: "Some scholars think…", "Most experts think…",
"No one can be sure." Footnotes may keep the scholarly wording, because they are written at Master level.

**Keep the Novice Story short; provenance and dating debates go in the footnotes (Rick, 2026-12-15).** Write the Story for a 9th to 11th grade student: what the work is, where it is, what is unusual about how it was made, and why it matters, in a few short paragraphs. Who first recorded a work, how it changed hands, and arguments over its date or inscriptions go in the footnotes, kept complete with their sources, so they can be used as student expectations rise at the higher levels.

**Write Novice Stories at a 9th to 11th grade level of sentence structure, not only vocabulary (Rick, 2026-12-15).** Avoid strings of short, simple sentences, which read at a 7th or 8th grade level. Vary sentence length, join related ideas with subordinate clauses and transitions (although, when, while, because), and let each paragraph build from one point to the next. Keep the words plain and the Story short.

**Each Novice deck ascends, and brings the student along (Rick, 2026-12-15).** In Rick's words: "I want these decks at the Novice level to ascend in intellectual observation... Each deck has been built to 'bring the student along' to a higher level, including the WTK vocabulary." Earlier cards describe a practice or feature in plain words and leave its term for the card that teaches it (for example, Santa Sabina, EM card 5, says the columns were "taken from older buildings and reused," and the word spolia waits for EM card 27). The card that teaches a term uses it in its Story. Later cards in a deck may carry harder terms and more demanding questions than earlier ones.

**Borderline test:** a physical fact of the object that is *documented* but not legible at the card's
image resolution (a signature's position, a pigment name, exact dimensions) belongs in the
object-notes panel or a footnote, not in the Story.

---

## 4. Fixed card structure

Set in `app.js`, applies to all 204 playable cards:

1. Story paragraphs
2. **Be An Art Historian** — always the last element of the Story section
3. "Click here for more notes about the work" dropdown

**Nothing is ever placed between Be An Art Historian and the dropdown.** New material goes above it.

**Be An Art Historian at Novice level (Rick, 2026-12-13, updated 2026-12-14).** The closing
(`closing`) holds one question only, in plain high-school wording (ages 14 to 17), with at most one
review link to an earlier card through `closingRefs`. A link is added only where the earlier card
offers a real compare-or-contrast; early in the Early Medieval deck, links go to Classical Primer
cards only. The question asks about real art-historical substance (how the work was made, what the
evidence shows), never preference or appreciation, and it must not open by describing what the
student can already see. It may rely on religious or Bible knowledge only when the Story explains
that background as history. Where no strong question about the composition exists, look for one
about the production process grounded in the Story's facts before dropping the question. A card
with no strong question drops the Be An Art Historian heading but always keeps the optional
observations box, which sits directly under the question.

**No two-part questions at Novice level (Rick, 2026-12-15).** The question asks one thing. Do not
join two questions with "and" or "or" (for example, "What did they gain, and what did they risk?" or
"What problems did each solve, and what new problems did each create?"), and do not ask for an
answer plus a reason ("Which ..., and why?"). Two-part questions are saved for the higher levels.

**The question must not contain the clues that answer it (Rick, 2026-12-15).** Do not build the
reasons into the wording of the question (for example, "Why might painters working high on
scaffolding under a long, curved ceiling have switched methods?" hands the student the answer).
Ask the bare question and leave the reasoning to the student. The Story must not spell out those
reasons either; if they are needed for the record, they go in a footnote.

**The Story uses a Words to Know term without defining it again (Rick, 2026-12-15).** The Words to
Know box already gives the definition, so the Story simply uses the term (for example, "the book
holds more than four hundred bas-de-page scenes," not "bas-de-page scenes, small pictures painted
along the bottom of the pages"). Do not add a gloss, an "or" phrase or an appositive that repeats
the box's definition.

**At Novice level the student need not be able to reach the answer (Rick, 2026-12-15).** "We don't
need the student to actually HAVE the answer. In the Novice level, want them thinking about the
question." A good Novice question sets the student thinking about a real art-historical problem,
such as how something was made; the card does not have to supply every fact needed to solve it.
Keep the Story free of the answer, and put the answer and its sources in a footnote.

Below the card navigation sits the **Footnotes** button — a collapsed `<details>` block. It appears
only once the three observations are complete. Clicking any superscript marker opens the box and
jumps to that note; each note carries a back-arrow to its sentence.

### Mechanism (cards)

- Card data: a `footnotes` array of `{anchor, note}` objects, plus an optional `footnoteNote` header.
- `anchor` is exact text from the Story or the object notes; the renderer finds it after the page is
  drawn and inserts the marker. Choose anchors without apostrophes or typographic quotes.
- `note` is authored HTML — italics, `<cite>`, source links as `<a href="#/sources/N">N</a>`.
- A note with no `anchor` is a scope note: no marker, listed at the end.
- A Story paragraph beginning `> ` renders as a pull quote.

### Mechanism (Classical Primer)

Primer pages are standalone files in `public/classical/`, not entries in `content/cards.js`.
They share `primer-footnotes.js`, which is loaded by all 21 shelled pages. A page supplies its own
notes immediately before that script tag:

```html
<script>
  window.PRIMER_FOOTNOTE_NOTE = 'Optional header line.';
  window.PRIMER_FOOTNOTES = [
    { anchor: 'exact text from the page',
      note: 'Authored HTML. Source links: <a href="../../index.html#/sources/123">123</a>.' },
    { note: 'A note with no anchor is a scope note.' }
  ];
</script>
<script src="primer-footnotes.js"></script>
```

With no notes defined the file does nothing, so the tag is harmless on a page not yet done.
The notes block is inserted above the image-credit section. Note the source-link path differs from
the cards: `../../index.html#/sources/N`.

The line at the foot of a primer page holds image credits only, headed **Image credits.** (Rick,
2026-12-13). Every source of fact goes in a footnote, attached to the claim it supports and entered
in `content/sources.js`. A source that supports no claim on the card is not listed on the page.

Four files in `public/classical/` do not load the shell and are not wired:
`CL-15-column-of-trajan.html`, `CL-16-roman-basilica.html`, `CL-20-livia-garden-fresco.html`
(all superseded by `-revision` versions) and `classical-primer-complete.html`.

---

## 5. Which claims must carry a note

- Dates and date ranges
- Dimensions
- Material and support
- Attribution
- Inscriptions and signatures
- Location, provenance, ownership
- Destruction, loss, damage, restoration
- **Anything an artist or a contemporary said, wrote or did**

Interpretation does not take a note. Neither does anything the student can see.

---

## 6. Source hierarchy

Work down this list. Never skip a tier because a lower one is easier to reach.

1. **The holding institution's own record of the object** — its catalogue, its collection entry, its
   measurement. A gallery's catalogue of a work it owned outranks every secondary source.
2. **National heritage registers** — Historic England, Merimee/POP, UNESCO documents.
3. **Peer-reviewed scholarship and scholarly monographs.**
4. **Digitized period catalogues and biographies** from library or archive scans — Getty, Internet
   Archive, Gallica, university repositories. Often the only route to a lost or early-documented work.
5. **Museum teaching resources** — Smarthistory, the Met's Heilbrunn Timeline, Tate art terms.
   Correct for pedagogy and terminology, not for the facts of an object.

**Never cite as a source of fact:** Wikipedia, Wikimedia Commons, WikiArt, Google Arts & Culture
standing in for the holding museum, tourism and tour-operator pages, auction-house lot essays, blogs,
content farms, AI-written pages, or open-course adaptations of a source that can be cited directly.

Wikimedia Commons is acceptable **only** as the location of an image's licence. That is a different
thing from citing it as a source.

---

## 7. Footnote craft

- **Resolve conflicts; do not merely report them.** Establish which source measured or examined the
  object and prefer it. Say plainly which figures are not traceable to any measurement.
- **State what remains unresolved.** A note that honestly leaves a question open is good. One that
  hides it is not.
- **No self-reference, at any level of the game** (Rick, 2026-12-14). Notes meet the standard of a professionally published book or journal, and no such work describes itself. Never write “this card”, “this page”, “this note”, “the notes above”, “the sources cited here”, “shown here” or “this curriculum”, and never announce what is not said or covered. The same holds for Sources entries. Referring to a page of a manuscript, or to another case by number, is not self-reference. **Allowed in the main text** (Rick, 2026-12-14): telling the student what to expect across the decks (“Every classical pose you will meet in this deck…”), and referring in the Story to other cards in the deck. Both are part of the course of study; do not remove them.
- **Write about the history, never about the card or its checking** (Rick, 2026-12-13). A note
  reports what the sources say about the object. It never says what the card does or does not give,
  what could not be reached or checked, or that a translation was made for the card. Remarks of that
  kind (a database that did not respond, a figure not checked against a survey, which of two
  disagreeing sources the card follows) go in `CARD_CORRECTIONS.md`. The closing scope note follows
  the same rule.
- **Mark every work not personally opened**, in ordinary scholarly form inside the note: “cited in
  Winter (643)”, “text as printed in Galinier (650)”. The Sources page entry names the source it came
  through in the same form: “Cited in the Perseus record (no. 602).” Never write “not seen”, “not
  consulted” or “summary seen” where a reader can see it (Rick, 2026-12-14). Record which works were not opened in `CARD_CORRECTIONS.md`. Keep a citation only when the work is confirmed to exist and the claim is supported by the source named.
- **Quote primary documents in the original language**, with the translation attributed when it is
  someone else’s (“Loeb translation, 1921”). A translation with no translator named is the card’s own.
- **Distinguish the text used from the standard edition.** They are different claims.
- **Flag reported speech as reported speech.** A biographer quoting an artist decades later is
  testimony, not a document.
- **Point out a common error where the student will meet it again**, and point it outward at the
  field rather than inward at this project: “this is often stated, but…”, never “this card used to
  say…”. A reader wants to know what to watch for in other books, not what the site once had wrong.
  Where a corrected claim is *not* in general circulation, say nothing in the note at all: the change
  is recorded in `CARD_CORRECTIONS.md`, which is where the editing history belongs.
- **State where the evidence stops** — no technical examination possible, no conservation file, no
  surviving original.
- **Scope notes** close the apparatus, written as plain statements about the history (Rick,
  2026-12-13, revised 2026-12-14). Open with “Unresolved:” for questions the evidence does not settle,
  and list “Related topics:” for further subjects. Where scholars or records disagree, write “Accounts differ on…”. Where the sources consulted merely lack a detail, such as a measurement, leave it out and record the gap in `CARD_CORRECTIONS.md`; do not call it unknown. Related topics are
  subjects the notes do not take up. Never “This card does not claim…”. Call a question unresolved
  only when it is: a matter that is documented but not covered goes under Related topics. The page’s
  `PRIMER_FOOTNOTE_NOTE` reads: “Numbers in parentheses are entries on the Sources page.”


---

## 8. The reduction rule

> **If a claim cannot be documented to this standard, reduce it or remove it.**

Never keep an undocumented claim because it is vivid, familiar or widely repeated. Prefer a smaller
true statement to a larger unsupported one. When a famous detail turns out to be unsupported, saying
so on the card is better than dropping it silently — the student learns something about evidence.

---

## 9. Source entries in `content/sources.js`

- **Never renumber.** New entries append at the end. Gaps from removed entries stay.
- Check for an existing entry before adding a duplicate.
- Print-only sources carry no `url` field.
- Author surname first for new entries.
- “Not seen” and “not consulted” are never stated in the `cite` text; a work known through another source reads “Cited in … (no. N).” (Rick, 2026-12-14).
- **Cards show image credits only at the foot (Rick, 2026-12-13).** A card that has been through the
  footnote pass carries `creditsOnly:true`, which stops `app.js` from drawing the "Sources:" line.
  The card's `sourceNums` stays in the data: it must list every source linked in a footnote, and it
  keeps the general entries the card was built from even when no footnote cites them. `sourceNums`
  feeds the "Cited on" lists on the Sources page, so no citation is lost when the line is hidden.
  Cards not yet through the pass still show the line.

---

## 10. Words to Know

- **Authentic terms only (Rick, 2026-12-15):** "I don't approve of made up "descriptive" words or
  phrases that are not authentic terms or phrases used in art history academia. In card cases where
  we cannot come up with legitimate words for the WTK section, we will reduce the number of WTK to
  only include legitimate words or phrases. There is no rule that we require 3 words."
  Before adding a term, confirm that art-historical scholarship (a museum, library or peer-reviewed
  source) uses it as a term. A phrase made up to describe what the card shows does not qualify.
- Up to three terms. Fewer is correct when fewer legitimate terms fit the card.
- **Check every candidate against all 204 cards before adding it.** Do not define a term already
  defined on an earlier card in play order.
- Each term must be demonstrable from this card.
- `pron` empty unless the pronunciation rules in `DESIGN_RULES.md` call for a guide.
- **No guide for an everyday English word (Rick, 2026-12-13).** The audience is 14 to 17 years old.
  A word that a student of that age has heard and probably used (for example Colossal, Stylization,
  Canon, Mosaic, Dome, Relief, Column) gets no pronunciation guide, even when the card uses it in an
  art-historical sense. Keep the guide for foreign words and for terms used only in art and
  architecture that are hard to say (for example Caryatid, Kore, Contrapposto, Oculus, Tesserae).
  When unsure, keep the guide and list the term for Rick.

---

## 11. Consistency sweep — required before every handoff

When a claim changes, the same claim is often asserted elsewhere on the card. Search all of these:

- the tombstone (`date`, `location`)
- `intro`
- `imageNote`
- `alt` text, main and detail
- `detailCaption`, `detail2Caption`
- `origin.text` and `origin.points[].sub` (the map labels)
- `clues[].def`
- `closing`
- Words to Know definitions

This is where the NR-23 failure happened: February 1945 was removed from the Story and left standing
in the tombstone, the map pin and the map caption.

---

## 12. Verification before handing a card back

1. `node --check app.js` if `app.js` changed; same for `primer-footnotes.js`.
2. Both data files parse under `vm`.
3. No dangling `sourceNums` anywhere in the project.
4. Every footnote anchor is found in the card's rendered text.
5. Every source number linked inside a note exists and is in the card's `sourceNums`.
6. `tools/check_data.js` reports no new problems. **It must be run as CommonJS** — copy it to a
   scratch folder as `.cjs` with `{"type":"commonjs"}`, because `package.json` declares
   `"type": "module"`.

---

## 13. Cautions learned on the pilot

- **NR-23 is an outlier and a bad basis for estimating effort.** It is the only lost work among 204
  cards. The median card cites two sources; NR-23 cites sixteen and is the only card above twelve.
  A typical card will need four to six notes from sources already cited.
- **Famous quotations are sometimes misattributed across the entire literature.** The vivid
  description of the stone breakers' clothing, quoted everywhere as Courbet's letter, is a passage
  from Francis Wey's novel. Check a celebrated quotation against the earliest source that prints it,
  not against the sites that repeat it.
- **A painting's "colour" may be the colour of a reproduction.** For a destroyed or heavily restored
  work, say so.
- **A checker rule stricter than the content requires trains you to ignore it.** Fix the rule, not the
  data, when the rule is wrong — but only when you can show the rule is wrong.

## 14. Writing to the repository — the stale-baseline rule

Card data is patched by appending to `content/cards.js`. Every patch is built on a *copy* of that file.
If the copy is older than the file on disk, writing it silently reverts everything applied since the
copy was taken — approved cards, sources and all. This has happened once and was caught only by the
write guard.

The rule, in order, every time:

1. **Stage the file immediately before building the patch.** Never patch a copy staged earlier in the
   session, however recent it feels.
2. **Assert the baseline is current.** Before writing, confirm the copy already contains the marker
   comment of the most recently applied patch block. Abort if it does not.
3. **Pass that stage's `mtimeMs` as `expectedMtimeMs` when committing the file back.** The write is
   then refused if the file changed underneath.
4. **Never pass `force` on `content/cards.js` or `content/sources.js`.** Force exists for files
   nobody else touches. On these two it disables the only protection against a silent revert. If a
   write is refused, that is the guard working: re-stage, rebuild the patch, write again.

A refused write costs a minute. A forced stale write costs however many cards were applied since the
copy was taken, and leaves no error behind.

### Patching a card outside the Renaissance deck

The original `ps()` helper indexes `window.DECKS[2]` only, so it can reach Renaissance cards and
nothing else; calling it with another deck's id throws. Later patch blocks build their index from
every deck and skip unknown ids, and new cross-deck patches should follow that pattern.

### The preview renderer holds its own copy

`tool.py` regenerates the preview from the staged copy, so a mock-up can show superseded content even
when the patch is correct. If a rendered card disagrees with what was just written, refresh the
preview copy before concluding anything is wrong with the data.
