# Card Corrections Log

Every change made to a card's factual content during the citation pass, newest deck first.
Each entry names what was changed, why, and the source that settled it.
Standing authority for these changes was given by Rick on 2026-12-12; see
`STORY_AND_FOOTNOTE_STANDARD.md`. Anything that would remove a card's reason for existing,
require a different image, or affect another card is referred to him instead of changed here.

Each card commits on its own, so any single correction can be reverted without disturbing the rest.

---

## Early Medieval

### Be An Art Historian questions, EM play cards 1–12, keep or drop — 2026-12-13

- Rick chose the "middle course": a card keeps its question only when a strong one exists (real reasoning, no description of what the student can see, not answerable by a bright 4th grader in five words); otherwise the card shows the heading and the observations box only. Rule added to DESIGN_RULES.md.
- Kept unchanged: card 2 (EM-03), card 3 (EM-04), card 4 (EM-10), card 5 (EM-11), card 11 (EM-13).
- Kept, description removed: card 7 (EM-12) Hagia Sophia now reads "Look back at the Pantheon (CL-14). What did Hagia Sophia's builders gain, and what did they risk, with their dome?" (Rick: "Keep both").
- Replaced: card 12 (EM-09) Bawit now asks "Scholars disagree about whether the upper half shows the Ascension or the Second Coming. What evidence can you find in the niche that might help you decide?"
- Heading and box only (closing emptied): card 1 (EM-01), card 6 (EM-30, review link to CL-21 removed), card 8 (EM-02), card 9 (EM-26), card 10 (EM-05).
- app.js: the Be An Art Historian heading now shows even when a card has no question, with the observations box directly under it.

### EM Card 12 in play order (data id EM-09) Painted niche from Bawit, Room 6 — 2026-12-13

- Words to Know: Nimbus removed (now defined on EM Card 10); Frontal removed (CL-01 already defines Frontality; the feature label keeps "Frontal poses"). Mandorla and Tempera added. Niche kept (its pronunciation stays hidden by the familiar-words list).
- Work line now names Room 6 and both zones. Intro wording tightened ("ring of light"; Mary "holds" the child). Origin text names the assembly room.
- Story rewritten from Art and Architecture of the Middle Ages (12), Thelma K. Thomas's Dumbarton Oaks essay (11), the University of Bologna record (178) and Weshahy and others 2018 (737): the monastery and its excavation; Room 6 as an assembly room for visitors; the upper zone (mandorla, wheeled throne with flames, four living creatures among many-eyed wings, archangels) with the Ascension and Second Coming readings both given; the lower zone (Mary and child, apostles with books, Peter's key, Greek labels, two local saints, Thomas's monks-as-apostles reading); the painters' and plasterers' inscriptions at the site.
- Size 220 x 170 cm and tempera technique from (12) and (737); (178) catalogues it as fresco, noted. Room and inventory numbers differ among the sources (Room 6 / inv. 7118 in 11 and 12; chapel VI / inv. 1220 in 178; inv. 7118 / chapel 28 or 29 in 737); set out in the scope note.
- Source 737 added. creditsOnly set; the separate sourceNums.push(178) line folded into the card's list.
- Closing question replaced under the 2026-12-13 rule: "The upper half shows Christ enthroned in heaven, and the lower half shows him again as a small child on Mary's lap. Why might the painter have shown Christ twice, in two such different forms, in one niche?" No review link. Background for teachers, kept off the card so the question does not answer itself: Art and Architecture of the Middle Ages (12) reads the placement of Christ above and Mary with the child below as stressing Christ's divine and human natures, in line with the Miaphysite position of the Egyptian church.

### EM Card 11 in play order (data id EM-13) Vienna Genesis, folio 15v — 2026-12-13

- Scene identified from the Austrian National Library's conservation volume (source 176, p. 318, fig. 30: folio 15, page 30) and Henry Maguire's commentary (source 736): Jacob sends Joseph to Shechem, Joseph parts from Benjamin, an angel leads Joseph, a man in the field directs him, and the brothers see him coming at Dothan. Folio 15v confirmed.
- Detail photo caption and alt text corrected. They described an old man "receiving two small children"; the crop shows Jacob holding the young Benjamin while Joseph bends to kiss him goodbye. Additional detail alt text made more specific.
- Words to Know: Continuous narrative removed (already defined on CL-15; the feature label keeps the term). Miniature added. Parchment definition shortened; the unsourced "rare and costly treatment" removed. Register not used (defined on EM-10).
- Removed undocumented claim from the intro: "The painter scraped and dyed the animal skin." The parchment maker, dyer, scribe and painters were not the same person, and the sources do not say who did which job.
- Feature "Continuous narrative" redefined for this page; click areas for it moved onto the four places Joseph appears (the old areas fell on Benjamin and on unrelated figures).
- Story rewritten from the conservation studies: 24 surviving leaves and 48 miniatures, Mazal's estimate of 96 leaves (not seen); date and possible places of origin; private owner; sheepskin parchment dyed with orchil, now faded, and darkened silver ink (source 735); seven painters' palettes labeled A to G, with this page by painter D, and no underdrawings (source 734); the scenes on the page.
- Sources 734 (Hofmann and others, the miniatures chapter), 735 (Restaurator 2022) and 736 (Maguire, Visual Commentary on Scripture) added. Source 176's citation completed with editor, publisher and year (number unchanged). Source 22 (publisher's facsimile page) dropped from this card's list; its claims about Justinian and Antioch are stronger than the scholarly sources support. creditsOnly set.
- Closing question replaced under the 2026-12-13 rule (Rick chose this option on 2026-12-13): "This painter worked straight onto the purple parchment, with no drawing underneath to guide them. What does that suggest about how the painter learned the craft and prepared to paint a page like this?" No review link. "Costly" left out because the cited sources do not state the cost of purple parchment.
- docs/IMAGE_CREDITS.md: detail photo 2 entry now matches the file the card shows (the building crop); the folio 17v musicians file is kept but marked as not shown on the card.

### EM Card 10 in play order (data id EM-05) Saint Peter icon, Sinai — 2026-12-13

- Words to Know: Icon and Encaustic removed (now defined on EM Card 09, the Christ Pantocrator icon); Roundel removed (already defined on CL-21; the feature label keeps the word). Nimbus kept with a shorter definition (the square-nimbus sentence was unsourced and does not apply here). Attribute added, with the definition already used on the Late Medieval cards.
- Removed undocumented claims: "for about 1,400 years" and "sent there" (origin text); "so the panel seems to look back at you" (intro).
- Story rewritten: Peter's keys as his attribute (Matthew 16:19); Christ with a cross in his nimbus in the center roundel; the two side figures named as the Virgin and Saint John the Evangelist by the Foundation of the Hellenic World but called uncertain in Art and Architecture of the Middle Ages, and both views given; date about 600 with Levine's caution; Constantinople attribution given as some scholars' view; survival through Iconoclasm.
- Size 93.4 x 53.7 cm from Art and Architecture of the Middle Ages. Weitzmann's 1976 catalogue cited as not seen.
- Source 733 added (Foundation of the Hellenic World). Sources 30 and 31 dropped from this card's list (neither discusses this icon); 728 and 731 added; creditsOnly set.
- Closing question replaced under the 2026-12-13 rule: "Three small portraits sit in a row above Peter. Why might the painter have placed these figures above the saint instead of beside him?" No review link.

### Be An Art Historian questions, EM play cards 3, 5, 6 and Classical Primer CL-11, CL-12, second revision — 2026-12-13

- Rick asked for questions with art-historical substance that push students to reason beyond the Story, not preference or "where does your eye go" questions ("this isn't an art appreciation course"). Approved replacements:
  - EM-11 Santa Sabina: "These columns were taken from older Roman buildings. What would the builders have had to do to make reused columns work together in one long row?" (no review link)
  - EM-04 Old Saint Peter's: "Look back at the Roman Basilica (CL-16). Why might Christians have chosen a Roman meeting hall, rather than a temple, as the model for their great church?"
  - EM-30 Galla Placidia: "Look back at the Good Shepherd (CL-21). That shepherd is painted on plaster; this one is set in glass and gold. What could the mosaic makers show that the catacomb painter could not?"
  - CL-11 What to notice: "Imagine standing in this room..." replaced by "Find the painted ledge at the bottom of the wall. What did the painter do to make it look solid?"
  - CL-12 What to notice: "Follow the diagonal line of spears. Where does it lead your eye?" replaced by "Follow the diagonal line of spears. How does the mosaic maker use it to organize a crowded battle?"

### EM Card 07 in play order (data id EM-12) Hagia Sophia: closing question — 2026-12-13

- Rick chose a question that asks students to reason beyond the Story: "Look back at the Pantheon (CL-14). The Pantheon’s dome sits on a solid round wall, while Hagia Sophia’s has a ring of windows at its base. What did the builders gain, and what did they risk?" It replaces "Does Hagia Sophia’s dome look as heavy to you as the Pantheon’s?" The review link to CL-14 stays.

### EM Card 08 in play order (data id EM-02) San Vitale apse: closing question — 2026-12-13

- Rick judged "Which figure in this mosaic seems most important to you?" too weak for high-school students ("this isn't an art appreciation course") and chose a question about how the mosaic was made: "Look at the detail photo of the tesserae. How did the mosaic makers use the direction of the rows to shape the figures and their robes?" No review link.

### EM Card 09 in play order (data id EM-26) Christ Pantocrator icon, Sinai — 2026-12-13

- Date: "6th century C.E. (about 600)" became "6th century C.E." The sources disagree (first half of the 6th century in Aspra-Vardavaki 2002 and Smarthistory; 6th century at Harvard; about 600 in Art and Architecture of the Middle Ages; 7th century in the University of Michigan image record), and Levine 2009 cautions that a 6th-century date has not been proved. The range is given in a footnote and the scope note.
- Removed undocumented claims: that the icon was made "at the monastery" (it conflicted with the card's own origin text and no source records where it was made); that the wax "has preserved the surface for about 1,400 years"; that it has been at Sinai "for about 1,400 years"; "judge and savior" (Pantocrator definition and intro); "mercy and judgment" (face clue); "a convention persisting across centuries" (hand clue); "teacher and source of divine law" (book clue); "jeweled" book (now "decorated").
- Pantocrator now defined from Harvard's gloss ("All-Powerful") and the image type. Words to Know "Symmetry and asymmetry" dropped as everyday vocabulary for the age group; Icon and Encaustic added here because this is the first icon in play order. EM-05 (card 10) currently defines Icon and Encaustic too and must drop them when it is reviewed.
- Story rewritten from the monastery's own site, the Michigan record, Aspra-Vardavaki 2002, Levine 2009 and the published summary of Chatzidakis and Walters 1967; the two-natures reading of the face is attributed to Harvard's record and Art and Architecture of the Middle Ages. Weitzmann's 1976 catalogue (no. B.1) is cited as not seen.
- Size 84 x 45.5 cm confirmed by the Michigan record (84 x 45.5 x 1.2 cm). imageNote gives the height.
- Sources 728-732 added. Source 31 (Britannica, encaustic) dropped from this card's list; creditsOnly set.
- Closing question replaced: the old one gave the observation and asked "why". The new one asks how the painter handled the wax differently in the face and in the hair and beard, with no review link (no Classical Primer card offers a real comparison).
- Detail caption no longer interprets the face ("differ in shape and expression").

### EM Card 08 in play order (data id EM-02) Apse mosaic, San Vitale — 2026-12-13
- Date: "circa 547 C.E." changed to "about 540–547 C.E.", the dating of the Museum of Ravenna's BYZART record (725); 547 is the consecration recorded by Agnellus (722, chapter 77). Other dates given by the sources are gathered in a footnote and the scope note.
- Alt text: Christ holds a rolled scroll, not a book, and holds out a crown; the bishop's model of the church, the name labels, the clouds and the four streams added.
- Intro and feature C: the old wording said the figures float with "almost no ... solid ground", but they stand on a strip of flowering ground. Feature C relabelled "Little sense of weight" (id unchanged). Feature B no longer says every figure faces the viewer directly. Feature A no longer claims the gold pieces are set at different angles (not in the sources cited).
- Words to Know: Tesserae (defined as Tessera on CL-12) replaced by Patron; Hieratic and Apse kept.
- Detail caption: the close-up is described as a mosaic at San Vitale, since its place in the church is not confirmed.
- Be An Art Historian: "Which figure in this mosaic seems most important to you?" with no review link (Rick's Novice rule, 2026-12-13).
- Story rewritten with 16 footnotes and a scope note; sources 722–727 added; credits only at the foot.

### Be An Art Historian questions, EM play cards 3, 5, 6, 7 and Classical Primer CL-11, CL-12 — 2026-12-13
Rick's rule: a closing question must not contain or hint at its own answer, and a review link appears only for a real compare-or-contrast (now in DESIGN_RULES.md). Applied on Rick's word ("Apply all"):
- EM-11 Santa Sabina: review link to CL-14 removed; question now "Where does your eye go first when you look down the length of this church?" (the old question gave the answer: "where light can pour down into the room").
- EM-04 Old Saint Peter's: keeps CL-16; question now "Where in Old Saint Peter's does the building lead your eye?" (the old question said the hall "leads people toward one end").
- EM-30 Galla Placidia: keeps CL-21; question now asks what is the biggest change in how the shepherd is shown (the old question listed the gold, purple and cross).
- EM-12 Hagia Sophia: keeps CL-14; question now "Does Hagia Sophia's dome look as heavy to you as the Pantheon's?" (the old question named the four arches and windows and said the dome looks lighter).
- CL-11 prompt "Look for columns, ledges, and shadows. Which simple tools make the painting look three-dimensional?" now "Which details make the flat wall look as if it has depth?"
- CL-12 prompt "How does it push your eyes toward Darius and his chariot?" now "Where does it lead your eye?"
- EM-03 Arch of Constantine and EM-10 Junius Bassus questions unchanged (Rick).


### EM Card 06 in play order (data id EM-30) Mausoleum of Galla Placidia — 2026-12-13

This card is sixth in the deck's play order; it was reviewed after Hagia Sophia (seventh), which had
been labelled "EM Card 06" in the review log by mistake.

The card cited UNESCO (3), the City of Ravenna (73) and Art and Architecture of the Middle Ages (74),
which stay. Added: the Emilia-Romagna regional heritage catalogue (715, 716), the University of
Sussex database of Byzantine mosaics (717), Italy's ICCD photographic catalogue (718), Alwis and
Swift's PBSR article (719, record seen), Susanna Elm's Berkeley essay (720) and Mackie's Byzantion
article (721, record seen).

1. **Date.** "About 425 C.E." gave one end of a range. The sources give 425–450 (regional catalogue),
   about 430–50 (Sussex), about 425–30 (74) and 425 or 426 (73). Header, intro and origin now say
   about 425–450; the footnote gives each.
2. **Image description and clue.** The alt text said most arches hold "a narrow slit"; in the
   photograph most are blind and a few frame narrow windows. The alt text and the Blind arches
   clue now say so.
3. **Intro.** "Its likely patron" is replaced by what the sources say she built (the church of
   Santa Croce and two chapels in front of it). "Tiny glass pieces" was not documented; the
   material note now says colored and gold pieces (717).
4. **Story.** The general Story is replaced by four paragraphs: Galla Placidia, Santa Croce and the
   narthex; the uncertain burial and purpose; the dome, the Good Shepherd and Saint Lawrence
   lunettes; the restorations.
5. **Words to Know.** Mosaic is already defined on the Alexander Mosaic card (CL-12); it is
   replaced with Lunette (with a pronunciation guide).
6. **Be An Art Historian.** One question, with a review link to the Good Shepherd (CL-21).
7. **Credits.** creditsOnly; source notes are in the footnotes.

Less sure:
- Elm (720) is a short essay on a university blog, used for the death in 450, the son's name and
  the sarcophagi.
- Alwis and Swift (719) and Mackie (721) were seen as records only.
- The ICCD record (718) is for a photograph of the lunette, used for its location and the Kibel
  restoration.

### EM Card 06 (data id EM-12) Hagia Sophia — 2026-12-13

The card cited Smarthistory (18), the Met essay (19), Britannica (20) and PBS Building Big (173).
Smarthistory and the Met stay; Britannica and PBS were not needed for any footnote and were
dropped from the card. Procopius (708), Mango's translations of Agathias, Theophanes and Malalas
(709), UNESCO (710), Diker et al. (711), Neumeier and Anderson (712), Çelebi (713) and Eldem (714)
were added.

1. **Dome size.** The scale line said "more than 31 m (about 101 ft)" while BUILD_STATUS recorded a
   correction to about 32 m. Diker et al. measure the dome as 31.19 m one way and 32.55 m the
   other; the line now gives about 31 to 32.5 m and says it is not a perfect circle.
2. **Intro.** "Its great innovation was a huge dome carried on pendentives" overstated the claim
   (no source cited here calls the pendentive Hagia Sophia's invention) and was reduced to a
   description. "Seems to float" moved into the Story as Procopius's own words.
3. **Roundels.** "Added during a nineteenth-century restoration" and "two of eight disks" were not
   supported by the sources found; the Story now says they were hung in the 1800s and names the
   calligrapher. The count is left to the scope note.
4. **Story.** Now gives the Nika fire and rebuilding from Procopius, his description of arches,
   pendentives and light, the fall of the first dome in 558 and the higher second dome dedicated
   in 562, later partial collapses (989, 1346), the mosque of 1453, the museum of 1934 and the
   return to a mosque.
5. **Be An Art Historian.** One question with one review link, to the Pantheon (CL-14), comparing
   a dome on four arches with one on a solid wall.

Notes on sources:

- Agathias, Theophanes and Malalas are quoted in Cyril Mango's translations as reproduced on
  Columbia's Medieval Architecture site; Mango's book was not seen directly.
- The 1940 Loeb translation of Procopius is read in Bill Thayer's transcription.
- Rededication date: Mango's note gives 24 December 562, Diker et al. 24 December 563; the card
  keeps 562 and the footnote gives both.
- Neumeier and Anderson (712) were seen as front matter and list of figures only; Çelebi (713) as
  abstract; Eldem (714) as record only, so no year is given for the return to use as a mosque.
- "In Justinian's lifetime" for Procopius rests on the text's own praise of the living emperor.

Words to Know changed 2026-12-13, at Rick's request: Dome is already defined on the Pantheon
card (CL-14), which this card's closing question sends students to. It was removed; Byzantine and
Pendentive stay, so the box has two entries.

### EM Card 05 (data id EM-11) Santa Sabina — 2026-12-13

The card cited only the Lumen Learning page (16), which stays. Grove Art Online's entry as held in
MIT's DOME record (705), Joan Barclay Lloyd's PBSR article (706) and Alberto Virdis's 2025 article
(707) were added.

1. **"Rounded east end."** No cited source gives the church's compass orientation; the clue is
   now "Rounded end (apse)". The image note's "right side" was also unsupported and now reads
   "long side".
2. **Intro.** "One of the best-preserved early Christian basilicas" and "almost no windows at
   ground level" were undocumented and were removed. The intro now says that much of the
   fifth-century church still stands (Lumen 16; Grove 705).
3. **Story.** The Story held a general account of the basilica type. It now gives the founding
   under Celestine I and the inscription naming Peter of Illyria, the Liber Pontificalis's
   "bishop" Peter, the two personified Churches beside the inscription, the reused columns and
   surviving marble revetment, the 1222 grant to the Dominicans, and Muñoz's restorations
   (1914–19, 1936–38) with the stucco window screens he found.
4. **Scale, material.** "A full-sized church" replaced with Grove's nave measurement (48.0 x
   13.5 m); the material note now gives the 24 Corinthian columns, the marble revetment and the
   window count.
5. **Be An Art Historian.** One question with one review link, to the Pantheon (CL-14), on light
   from above. CL-16 was not used because Old St. Peter's already sends students there.
6. **Map text.** "Built" changed to "founded", matching the inscription; "on the top of" from Grove.

Notes on sources:

- Barclay Lloyd (706) was seen as its notes and Italian summary, not its body text. Oakeshott's
  transcription of the inscription and Duchesne's Liber Pontificalis are cited through her notes.
- The English translation of the inscription in note 2 was made for this card from the Latin.
- The inscription's place on the inner entrance wall rests on Barclay Lloyd's mention of the
  facade windows above it.
- Who Sabina was, and the wooden doors, are left to the scope note: no source above treats them.

Words to Know changed 2026-12-13, at Rick's request: Basilica is already defined on the Roman
Basilica card (CL-16). It was replaced, on Rick's choice, with Corinthian order, which the card names in its
material note ("Corinthian capitals") and shows in the interior photograph. It completes the set
with Doric order (CL-04) and Ionic order (CL-19), and like them has no pronunciation guide.
Apse was not used because EM-02 (San Vitale) already defines it.
Clerestory and Nave stay.

### EM Card 04 (data id EM-10) Sarcophagus of Junius Bassus — 2026-12-13

The card cited Smarthistory (13), the Judaism and Rome record (14) and the Museo della Civiltà
Romana's cast record (15). All three stay; 698 and 702–704 were added.

1. **Find place.** The map text said the coffin "was found in 1597 beneath Old Saint Peter's
   Basilica". It was found in 1597 beneath the pavement of the Cappella Clementina of the new
   basilica (703, 451); it had been buried near Peter's shrine in the old church (698, 702). Now
   "buried in Old Saint Peter's, near the apostle's shrine. It came to light beneath the floor of
   Saint Peter's in 1597."
2. **"Became a Christian shortly before he died"** (intro). The inscription says only *neofitus*,
   newly baptized (14, 702, 704). Now "newly baptized as a Christian", with a note on the common
   deathbed-convert reading.
3. **Date.** Tombstone "359 C.E." is the date of Bassus's death, not a recorded date of carving.
   Now "circa 359 C.E."; intro and map text no longer say "carved in 359".
4. **Story.** The second paragraph ("The familiar Roman columns and carefully draped figures frame
   stories") described what the student can see and was replaced. The Story now covers Bassus's
   office and death (14, 702), his baptism (14, 702, 704), the funeral poem on the lid and the
   Cameron–Mondin disagreement (703), the burial and the finds of 1597 and the 1940s (698, 702,
   703).
5. **Scale.** "A sarcophagus is a full-sized stone coffin" gave no measurement. Now about 141 ×
   243 × 144 cm (702, agreeing with the cast, 15). The Judaism and Rome record gives c. 182 × 234
   × 152 cm (14); no holding-museum measurement was found.
6. **Setting.** Kept as the Treasury Museum (14, 702). The cast record (15) gives the Vatican
   Grottoes, apparently the earlier location; noted in the footnote.
7. **Material.** The old text described the carving's light and shadow (observable). Now states
   the marble, the two rows, the Seasons on the ends and the lid poem (14, 702, 703).
8. **Be An Art Historian.** One high-school question with one review link, to the Portonaccio
   Sarcophagus (CL-17).

Notes on sources:

- The inscription's Latin is quoted from the Judaism and Rome edition (14); Nasscal's transcription
  (702) gives the day as VII rather than VIII Kal. Sept., which does not give 25 August, and was not
  followed.
- Cameron (ZPE 139, 2002) and Malbon (1990) were not opened; cited through Mondin and Nasscal.
- Rutgers (704) was seen as a summary only.
- No source opened says whether the figure of Daniel is a modern restoration; the card says
  nothing about it.
- Words to Know: Sarcophagus and High relief are also defined on the Classical Primer card CL-17.
  Left unchanged for Rick to decide, since the primer is not one of the 204 deck cards.

Words to Know changed 2026-12-13, at Rick's request: Sarcophagus and High relief already appear
on the Portonaccio Sarcophagus card (CL-17), which this card's closing question sends students to.
They were replaced with Neophyte (with a pronunciation guide) and Prefect, both tied to this card.
Register stays.

### EM Card 03 (data id EM-04) Old St. Peter's Basilica — 2026-12-13

The card cited Kinney (6), Britannica (7) and Smarthistory (175). Britannica supported no claim
that survives and was dropped from `sourceNums`; Kinney stays, and Smarthistory stays as the
general entry. Sources 695–701 were added.

1. **Demolition date.** The intro, `imageNote` and map text said the church was "torn down in the
   early 1500s". Julius II laid the first stone of the new church on 18 April 1506 (696); a wall of
   1538 kept the old nave in use until the early 1600s (701); the rest was cleared under Paul V,
   elected 1605 (696). All three places now say "taken down in stages between 1506 and the early
   1600s".
2. **Founding date.** The tombstone's "begun circa 330 C.E." and the intro's "built around 330" are
   not supported: the attribution to Constantine rests on the Liber Pontificalis, and recent
   scholarship divides between Constantine and his sons (695, 697, 698). Now "built in the 300s
   C.E.", with the debate set out in the Story and footnotes.
3. **Story.** The second paragraph ("The long church, crossing space, and courtyard organized the
   approach") described what the student can see and was replaced. The Story now covers the shrine
   and Gaius's "trophies" (695, 699), the founding debate (695–698), Charlemagne's coronation (700)
   and the century-long demolition (696, 701).
4. **Scale.** "The drawing shows a large church complex rather than a single object" gave no
   measurement. Now about 120 m by 64 m with 88 columns (696, 6).
5. **Material note.** Rewritten to say when the drawing was printed and to name Alfarano and
   Grimaldi, who recorded the old church (695, 6).
6. **Map heading** set to "Where the Church Stood", since the map marks where the building stood, not where the drawing was made.
7. **Be An Art Historian.** The old question was replaced by one high-school-level question with
   one review link, to the Roman Basilica (CL-16), which already points students forward to this
   card.

Notes on sources:

- Liverani (697) was seen as abstract only; his position is described from the abstract and from
  Logan's account of it (698).
- Westall (Historia 64, 2015) and Krautheimer were not opened and are cited through Logan (698).
- The Liber Pontificalis text for 800 is quoted from Brackmann (700), not from Duchesne's edition.
- Who drew the 1901 reconstruction in Lowrie's book was not established; the credit is unchanged.
- Zander's essay (696) gives no date or catalogue title on its face; the entry gives none.


### EM Card 02 (data id EM-03) Arch of Constantine — 2026-12-13

The card's sources were World History Encyclopedia (4), a Lumen Learning open-course chapter (5) and
Smarthistory (174). Under §6 the first two may not be cited for facts and the third is pedagogy
only. Sources 4 and 5 were removed from the card's `sourceNums` (no other card cites them; their
entries stay on the Sources page, never renumbered). Smarthistory (174) stays as the general entry
the card was built from. New sources 691–694. The foot shows image credits only (`creditsOnly:true`).

Corrections:

1. **Story.** The second paragraph ("Their different styles help us see…") described what the
   student can see and was replaced. The Story now covers the victory of 28 October 312, the
   Senate's dedication in 315 at the decennalia (691, 692), the inscription (CIL VI 1139, 692), the
   reuse and recutting of older reliefs (691, 694), and the Constantinian frieze (693, 694).
2. **Intro.** "built … in 315 C.E. to celebrate a military victory in Rome": the arch was dedicated in
   315 for a victory won in 312 outside the city. Now "dedicated … in 315 C.E. to celebrate his
   victory over a rival emperor three years earlier." The map text "built in Rome in 315" became
   "dedicated in Rome in 315".
3. **Dimensions.** "About 20 m (66 ft) high and 25 m (82 ft) wide" is now "About 21 m (69 ft) high,
   25 m (82 ft) wide and 7.4 m (24 ft) deep" (693). Published widths vary between about 25 and
   26 m; none was checked against a survey.
4. **Setting.** "between the Colosseum and the Roman Forum, along a route used for public
   processions" is now the Park's wording: on the triumphal route between the Circus Maximus and
   the Arch of Titus (691).
5. **Material.** "combines stone and marble" was not documented and was removed; the reused reliefs
   and the Constantinian parts are now listed and footnoted (693, 694).
6. **Detail caption.** Now names the scene. The photograph shows the frieze section with the speaker's
   platform, the section Fowler (693) places on the left of the north face ("the emperor addressing
   the Forum"); the identification of the photograph with that section is this project's, made by
   comparing the scene with that description.

Notes on sources:

- The 25 July date is the Park's (691); Gregori and Filippini (692) give 315 without a day.
- The Park says every emperor's head was recut as Constantine; The Art of Making (694) says some of
  the round panels' heads were recut as Licinius. Left as unresolved in the scope note.
- Elsner (PBSR 68, 2000), Wilson Jones (JSAH 59, 2000) and Pensabene and Panella (1999) are the
  standard studies; none was open to this pass, and none is cited.

Be An Art Historian (Rick, 2026-12-13): the closing question was rewritten at high-school level
and now sends students back to the Column of Trajan (CL-15), the one review link. A second step
comparing the arch with the Arch of Titus (CL-13) was removed at Rick's direction: at Novice level
the closing holds one review link and one question only (recorded in the standard).

Words to Know changed 2026-12-13, at Rick's request: Triumphal arch and Spolia are already
defined on the Arch of Titus card (CL-13). They were replaced with Tondo (with a pronunciation
guide, an Italian word), shown by the two Hadrianic roundels in the photograph, and
Naturalistic, which the intro uses. Classical stays.

### EM-01 The Four Tetrarchs — 2026-12-13

The card rested on one source, Smarthistory (1), which the standard treats as pedagogy only. The
Story's second paragraph described what the student can see (blocky bodies, matching caps,
embracing arms), which §3 forbids in Novice Story text. It was replaced, and the Story now tells
the history of the group in five paragraphs with ten footnotes and a closing scope note.

Corrections:

1. **"Crusaders carried them to Venice in 1204"** (map text). Constantinople fell to the Fourth
   Crusade in 1204, but the group was taken to Venice later in the 1200s and set into the treasury
   corner after 1231 (Klein 687, 210; Peschlow in 686, 344; Berger 685, 18). Now "Venetians took
   the group to Venice in the 1200s, after crusaders captured Constantinople in 1204."
2. **Place of origin.** The map was headed "Where the Work Was Made" with its pin on Constantinople.
   The group was made around 300, before Constantinople was founded, probably for a tetrarchic
   residence at Nicomedia or Thessalonica (686, 345; 685, 19), and only later stood in Constantinople.
   The pin stays on Constantinople, where the group is documented, and the map layer is now headed
   "Before Venice / Where the Work Stood". This needed a small change to `app.js`: the origin map
   layer now takes optional `origin.layerTitle`, `origin.heading` and `origin.altWhere`, with the old
   wording as the default, so no other card changes.
3. **"a missing piece of their base was found in the 1960s."** The piece is the right side of a
   bracket with the heel of a foot, found in 1965 at the Myrelaion and now in the Archaeological
   Museum in Istanbul (686, 342 n. 3, 345, 349). Now dated 1965.
4. **Setting.** "Installed on the outside corner of St. Mark's Basilica" is now the south-west corner
   of the treasury, one pair on each face (686, 354; 687, 210). The interpretive clause about how
   viewers meet the group was removed.
5. **Material.** "Its resistance to carving favors bold planes, deep grooves, and simplified facial
   features" and the Words to Know line "Its hardness limits fine detail and favors simplified
   forms" are not documented for this object and were removed. What stays is documented: Mons
   Porphyrites in Egypt, an imperial monopoly (688, 690), very hard and difficult to cut (689).
   "Rare" was removed from the intro and from Words to Know; the intro's "so hard that fine detail is
   nearly impossible to cut" is now "very hard and difficult to cut" (689).
6. **Tetrarch** (Words to Know). "Each governing a different region" was replaced by the documented
   system of 293: two senior emperors and two junior partners (Waldron 684).
7. **Clue "Identical figures."** One figure of each pair is bearded, so the four are not identical
   and the definition's "same pose" is not exact. The label is now "Matching figures" and the
   definition "Four figures carved at about the same size, in matching clothing, armor and caps, so
   that each pair repeats the other." The clue id (`identical`) and its zones are unchanged.

Notes on sources:

- Niewöhner and Peschlow (686) and Berger (685) were read through the publishers' open-access
  pages; quotations were taken from those pages. The Lodz and DAI servers refuse this project's
  download tool, so page references come from the web reader and should be checked against the PDFs.
- Verzone, the *Parastaseis* and the *Patria* are cited through Berger and Niewöhner (not seen).
- The Cambridge Museum of Classical Archaeology cast page (cast 638) dates the Tetrarchy "from 282";
  it was not used.
- The height of the figures is not given by any source consulted. The `backwardCard()` template in
  `app.js` hardcodes "Height: 130 cm / 51 in"; that template is not used by EM-01 and was not
  changed.
- Foot of the card: image credits only (Rick, 2026-12-13). EM-01 carries `creditsOnly:true`; `app.js`
  skips the "Sources:" line for such cards. `sourceNums` is unchanged, so the Sources page still lists
  EM-01 under every source it cites, including Smarthistory (1) as the general entry the card was built from.
- Pronunciation (Rick, 2026-12-13): Porphyry was taken off the site-wide `familiarEnglishPronunciations`
  list in `content/cards.js`, so its guide (POR-fuh-ree) shows again. Tetrarch stays on the list, so its
  guide stays hidden. The rest of the list is unchanged.

---

## Classical Primer

### CL-01 Kouros — 2026-12-12

The page is built on a photograph of two statues it never identifies. They are the
**Munich Kouros** (Glyptothek, Munich, inv. 169), an Attic grave statue of c. 540–530 B.C.E.,
Parian marble, H. 2.08 m, acquired 1910; and the **Kouros of Tenea** (inv. GL 168 WAF), a grave
statue of c. 560–550 B.C.E., Parian marble, H. 153 cm, found in 1846 in the cemetery of ancient
Tenea about 20 km south of Corinth, acquired 1853. Identifying them is what exposed the errors
below — nothing on the page had forced anyone to name the objects.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "Kouroi were carved in whatever stone the local quarry supplied. Here, reddish stone and white marble stand side by side." | Both figures are Parian marble; one has weathered reddish brown. Archaic sculptors shipped marble across the Aegean. | **Wrong, and backwards.** Both statues are Parian marble — quarried on one Cycladic island and shipped to findspots in Attica and the Corinthia, over 100 km apart. The reddish colour is surface weathering, not the stone. |
| 2 | Near figure's "hair falls down the back in rows of beaded knots" | Near figure's hair "is cropped short — a cap of beaded rows ending in a neat line at the nape" | **On the wrong statue.** The Munich Kouros has short hair; that is one of its distinguishing features against earlier kouroi. The long hair is on the Tenea figure. Visible in the page's own photograph. |
| 3 | Far figure shown "in miniature… feet flat on the ground" | Far figure is "the smaller of the two," wears its hair long, "left foot advanced" | "Feet flat" contradicted the page's own first bullet, which calls the advanced left foot canonical. "In miniature" read as a claim about the statue when it is largely perspective, though the Tenea kouros is genuinely smaller (153 cm against 208 cm). |
| 4 | "Hundreds of these statues survive" (×3, incl. figcaption) | "About two hundred… most of them in fragments; only about a dozen survive complete" | Overstated. The figure in the literature is roughly 200 known, mostly fragmentary. The reduction also makes the two complete statues in the photograph more interesting. |
| 5 | "Egyptian sculptors used it for royal portraits for three thousand years" | "Egyptian sculptors held to it for some two thousand years" | Could not support three thousand. Egyptian monumental standing figures run from the Old Kingdom to the Late Period, roughly two thousand years. |
| 6 | "every Renaissance figure a thousand years later" | "…two thousand years later" | Arithmetic. Archaic Greece to Donatello is about two thousand years, not one. |
| 7 | "borrowed the pose from Egypt: the stiff frontal stance, the left foot stepped forward, and the clenched fists" | Contact with Egypt noted; derivation left open as "still argued among scholars"; the pose description removed | Two problems. The description belonged in the observation exercise, not the Story. And the derivation is stated more flatly than the evidence supports — see the note below. |
| 8 | "Archaic… named for its stiff, stylized figures that still look part Egyptian" | "The name simply means 'early'" | The period label derives from the sense of *early*, not from the figures' stiffness. |
| 9 | Object line "circa 600–530 B.C.E." | "circa 650–480 B.C.E." | Neither statue is as early as 600, and the card is about the type, whose span the rest of the page already gives as 650–480. |
| 10 | "The kouros represented an ideal young man: a type, not a person." | Adds that both stood over graves and may have marked a particular burial, while giving no individual likeness. | The function was documentable and absent. Both are grave statues. |

**On the Egyptian question.** Eleanor Guralnick's proportional studies ("The Proportions of Kouroi,"
*AJA* 82 [1978] 461–72, and later papers) found five of twenty-four kouroi close to the Egyptian
Second Canon — the Kouros of Tenea, the white figure in this card's photograph, among them. Jane B.
Carter and Laura J. Steinberg re-examined her statistics in "Kouroi and Statistics," *AJA* 114 (2010)
103–28, and concluded that they show no statistically significant correlation either among kouroi or
between kouroi and the canon, attributing the groupings to regional workshops instead. Neither side
disputes that the pose resembles Egyptian standing figures. The card now states the contact and
leaves the derivation open, which is what the evidence supports.

**No footnotes added.** Rick's instruction, 2026-12-12: the card discusses the style characteristics
of the era rather than the specific works, so object-level citation is not called for here. The text
was reduced instead, so that it claims only what is solid. The page still loads `primer-footnotes.js`,
which stays inert until a page defines `window.PRIMER_FOOTNOTES`.

**Sources.** bavarikon, Staatliche Antikensammlungen und Glyptothek record for GL 168 WAF;
Antikenmuseum Basel, *Skulptur des Monats* June 2006 (Kouros von Tenea); Museum of Classical
Archaeology, Cambridge, cast records 17 and 33; Staatliche Kunstsammlungen Dresden cast ASN 2645;
Carter and Steinberg, *AJA* 114 (2010) 103–28; Guralnick, *AJA* 82 (1978) 461–72.

---

### CL-02 Discobolus — 2026-12-12

The two copies in the photograph are the **Lancellotti Discobolus** (Museo Nazionale Romano,
Palazzo Massimo, inv. 126371; Parian marble, mid-2nd century C.E., H 155 cm, found 1781 on the
Esquiline at the Villa Palombara) and the **Castelporziano Discobolus** of Lancellotti type
(Parian marble, Hadrianic, 117–138 C.E., H 148 cm with plinth, found at Castelporziano in 1906,
recomposed from fourteen fragments). Both are in Sala VI at Palazzo Massimo.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "Myron **carved** the *Discobolus*… in bronze" | "Myron **cast** the *Discobolus*… in bronze" | Bronze is cast, not carved. The distinction is the whole reason the original is lost and these copies are marble. |
| 2 | Lancellotti is "the only surviving copy that preserves the correct position of the head" (figcaption) and "as Myron intended" (bullet) | "the most completely preserved of the known copies, with the head turned back over the shoulder" | **"Only" and "as Myron intended" both overreach.** Roughly six copies are known. The Lancellotti was restored by Giuseppe Angelini soon after its discovery in 1781, and sources disagree over how far that restoration moved the head, so its position cannot be presented as untouched evidence of Myron's intention. What can be said is that it matches the ancient description. |
| 3 | The second copy unnamed; "the left copy is fragmentary" | Named as the Castelporziano Discobolus, headless and armless | CL-01 showed what happens when a card leaves the objects in its own photograph unidentified. |
| 4 | — | New bullet: the two torsos are not identical copies; the left figure's shoulder drops lower and the chest twists further toward the viewer | The Castelporziano is described in the literature as a version rather than a faithful replica. The difference is visible in the card's own image, so it belongs in the observation exercise. |
| 5 | "around 460–450 B.C.E." | "around 455 B.C.E." | Three independent sources converge on c. 455. The range was defensible; the figure is better. |
| 6 | Roman copy defined as made "between about 100 B.C.E. and 200 C.E." | Adds that both copies here are second century C.E., about six hundred years after Myron | The gap between original and copy is the point of the Words to Know entry and was left for the student to work out. |

**Added, approved by Rick 2026-12-12.** Three sentences in the Story section on the statue's modern
history — the 1938 sale to Nazi Germany over the objections of Italy's education minister and
scholars, and the return to Rome in November 1948 — with the documented detail carried in the
footnotes rather than on the card face. Per Rick's instruction, most material of this kind belongs in
the notes at Novice level and is drawn up into the card text as the levels ascend.

**First page to use the footnote apparatus.** Eight notes, seven anchored plus one scope note, citing
new Sources entries 582–586. Rendering was verified in a DOM before building further pages on it: the
block is created and starts collapsed, markers ascend 1–7 down the page, every marker and back-link
resolves, and the block sits above the image credit.

**Bug found and fixed in `primer-footnotes.js`.** Note numbering follows the order of the
`PRIMER_FOOTNOTES` array, not the order the anchors appear on the page, so one note listed out of
sequence produced markers reading 1,2,3,4,7,5,6. The array was reordered and the include now warns in
the browser console whenever markers fail to ascend. Authoring rule: list notes in the order their
anchors appear on the page.

**Superseded.** This history was first logged as not changed: sold to
Nazi Germany in June 1938 for five million lire over the objections of Italy's education minister and
the scholarly community, displayed in the Glyptothek in Munich — the same museum that holds the two
kouroi in Case 1 — and returned to Italy in November 1948 after the Allied authorities treated the
sale as an illegal export. This is history a student cannot see in the object, which is what the Story
section is for, but it is new content rather than a correction.

**Sources.** Museo Nazionale Romano, *Umano, troppo umano*, section IV "La seconda vita del
discobolo" (object entries for both statues); ancientrome.ru object records 5105 and 5174 (Palazzo
Massimo); Museo di Archeologia, Università di Pavia; British Museum Townley Discobolus (head
restored facing forward).

---

### CL-03 Doryphoros — 2026-12-12

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "Polykleitos **carved** the *Doryphoros*… in bronze" | "**cast**" | Same error as CL-02. Bronze is cast. |
| 2 | Contrapposto is "what Polykleitos **invented** here"; Words to Know: "Polykleitos invented it" | He did not invent it; Greek sculptors were working this way a generation earlier, and he made it a system | **The card's central claim was wrong.** The Kritios Boy (Acropolis Museum, Acr. 698) shows the weight shift about 480–470 B.C.E., some forty years before the Doryphoros, and its date is fixed by burial in the Persian destruction debris of 480. Pliny did credit Polykleitos with the invention, which is almost certainly where the card's claim came from at second hand; the footnote now records both the claim and the evidence against it. |
| 3 | Detail image: "bronze head of the Doryphoros, **Pompeii**" (three places, including the alt text and the image credit) | **Herculaneum** | The bronze herm, Naples inv. 4885, comes from the Villa of the Papyri at Herculaneum, recovered in 1753. Pompeii and Herculaneum are routinely conflated — the English Wikipedia article on the Doryphoros makes the same error, which is a fair illustration of why it is not an acceptable source here. |
| 4 | "Renaissance sculptors used [the word] **a thousand years later**" (twice) | "nearly two thousand years later" | Arithmetic. Fifth century B.C.E. to the Renaissance is about nineteen centuries. The same error was corrected on CL-01. |
| 5 | "What survives is **a** Roman marble copy." | "Roman copies: a number in marble, and one in bronze that reproduces only the head" | The card's own detail image shows a second copy, in bronze, so the text contradicted the page. |
| 6 | "With this single pose, Polykleitos ended the stiff frontality of the kouros." | Replaced with what ancient writers said about him | Frontality had already given way before he began. The replacement is history rather than description, per the Story rule. |
| 7 | Five sentences of pose description in the Story | Removed | Entirely visible, and the "What to notice" list already said all of it. |
| 8 | "original circa 450–440 B.C.E." | "circa 440 B.C.E." | The figure the sources converge on. |
| 9 | — | Detail caption notes the copyist signed the herm | A Greek inscription names Apollonios the Athenian, son of Archias. Signed Roman copies are uncommon; the card had the object but not the fact. |

**Footnotes.** Seven notes, six anchored plus a scope note, citing new Sources entries 587–592
(two open-access Getty scholarly chapters, Pliny in two editions, Smarthistory on the Kritios Boy,
and the Villa dei Papiri sculpture catalogue). Rendering verified: markers ascend 1–6, all links
resolve.

**Also fixed in `content/sources.js`.** Entries 582–586, added for CL-02, had been written with
spaces after the colons while the other 527 use the compact one-line form the file header
specifies. All five normalised; the file now has 538 entries, no duplicates, highest number 592.

**Image credit.** The object identifications in the credit line are now correct. The missing
photographer and licence are not specific to this card; see "Image attribution across the primer"
below.

---

### CL-04 Parthenon — 2026-12-12

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Columns "stand on a three-step platform called the **stylobate**" | "called the **crepidoma**; its top step… is the stylobate" | Terminology error, and it sat in the observation list where precision matters most. The three-stepped base is the crepidoma; the stylobate is only its uppermost step. |
| 2 | "built… between 447 and 432 B.C.E." | Built 447–438; sculpture carved on to about 432 | The Acropolis Restoration Service gives the building as raised 447–438. The usual shorthand "447–432" silently merges the building with its sculpture; the card now separates them, in the object line, the caption and the text. |
| 3 | "a rectangular inner room ringed by a single row of columns" | "a rectangular core… held two rooms that did not connect with one another" | There were two chambers, and they had no door between them. |
| 4 | "The building is a Doric temple" | "The building is Doric, with Ionic features" | True as far as it goes, but the Parthenon's most famous sculpture is the 160-metre Ionic frieze that ran round the cella, which a Doric temple would not have. |
| 5 | "The sculpture is mostly in museums now." | "Of the ninety-seven surviving blocks of the inner frieze, fifty-six are in London and forty in Athens." | Evasive about one of the best-known disputes in the field. The figures are the Hellenic Ministry of Culture's. The card states the split and takes no side. |
| 6 | — | New paragraph: the building was raised to house Phidias's forty-foot gold-and-ivory Athena, which is lost without trace | The card never mentioned the statue the temple was built around — history the student cannot see, which is what the Story section is for. |
| 7 | — | Pentelic marble named in the caption | The card never said what the building is made of. |

**Footnotes.** Seven notes, six anchored plus a scope note, citing new Sources entries 593–597 — two
Acropolis Restoration Service publications, the Acropolis Museum, the Hellenic Ministry of Culture,
and an open-access *Royal Society Open Science* paper.

**A claim deliberately not added.** The Parthenon is famous for having almost no straight lines, and
the standard explanation is that these refinements correct the way the eye reads long lines. The
measurements are real, but that explanation was challenged in a 2026 *Royal Society Open Science*
study arguing no optical correction is involved. The card describes the building without asserting
why its irregularities are there, and the scope note says so. Had the card already carried the
standard explanation it would have needed reducing; it did not, so nothing was added.

**The order check earned its keep.** Two notes were listed out of document order and the console
warning added during CL-02 caught it before the page was finished.

---

### CL-05 Hermes and the Infant Dionysus — 2026-12-12

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "This is one of the few Greek original sculptures that survives, **not a Roman copy**." | The attribution is disputed; the card sets out the three readings and takes none | **The card's headline claim, and the most consequential error found so far.** Three positions are current: Praxiteles's own work; a later copy of his lost original; or a work by a different sculptor of the same name. The Louvre records the split; the Perseus record calls the question still debated and inclines toward a later copy. The card asserted the minority position as settled fact. |
| 2 | "dangles **a cluster of grapes** just out of the baby's reach" (and again in the observation list) | The hand held something; grapes are the usual reconstruction, not a known fact | The right forearm is lost. Grapes are described in the literature as likely, not established. The card stated a reconstruction twice as though it were evidence. |
| 3 | Drapery "carved with the **same melting touch** that softens the figure's skin" | The folds are cut sharply; the back is rougher than the polished front | Contradicted by the card's own detail image, and by the Louvre: the treatment of front and back "differs so greatly that it has sometimes been classified as an unfinished work." That difference is itself one of the grounds of the attribution argument, so the card was erasing its own best evidence. |
| 4 | "Praxiteles carved this statue" | "This statue was carved" | Follows from 1. |
| 5 | Object line and caption gave the attribution flat | "Praxiteles, disputed"; caption adds Parian marble and 2.1 m | The card gave neither material nor size. |
| 6 | "what Praxiteles pioneered **here**" | "the manner this statue represents" | Follows from 1. |
| 7 | — | Added: traces of red paint survive, so it was never meant to be seen as bare white marble | History the student cannot see, and it corrects the standing assumption that Greek sculpture was white. |

**Footnotes.** Seven notes, six anchored plus a scope note, citing new Sources entries 598–601
(Museum of Classical Archaeology Cambridge, Perseus, the Louvre's Praxitèle site, and Pausanias
5.17.3–4 as a print entry — consulted through the Perseus record rather than in an edition, and
marked as such).

**Worth keeping in view.** The whole attribution rests on one passing sentence by Pausanias, writing
in the second century C.E. about a statue supposedly made in the fourth century B.C.E., and he is the
only ancient writer to mention it. That is a thin thread for a claim the card was treating as
settled, and it is the kind of thread the footnotes exist to expose.

---

### CL-06 Red-figure krater — 2026-12-12

The vase is the Attic red-figure **volute** krater, Museo Archeologico Nazionale, Arezzo, inv. 1465,
about 52.5 cm high, made in Athens and found near Arezzo. Beazley attributed it to Euphronios at
ARV² 15 no. 6.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "**Every** Greek painter whose name we know, we know from vase signatures." | Some painters signed; most are known as hands recognised across many vases, and this krater is attributed, not signed | **False, and self-defeating on this card.** Polygnotos, Zeuxis, Apelles and Parrhasios are known only from ancient writers. And the very vase being discussed carries no painter's signature — the card's own example disproved its rule. |
| 2 | "They are the **only large-scale Greek paintings** that survive in quantity." | Wall and panel painting has almost all perished; vases carry the largest surviving body of Greek painting | Vases are not large-scale paintings, and Greek wall painting does survive, if rarely. |
| 3 | "painted by Euphronios" (object line, caption, text, image credit) | "attributed to Euphronios" | The attribution is Beazley's, on style. Stating it as authorship is precisely the error the card's own first paragraph was warning against. |
| 4 | "circa 515 B.C.E." (three places) | circa 510–500 B.C.E. | 515 is the published date of a *different* Euphronios vase — the Sarpedon calyx krater, the one the Metropolitan bought in 1972 and returned to Italy. The two appear to have been conflated. |
| 5 | "around 515 B.C.E., **when Athenian painters invented** the red-figure technique" | "a generation after Athenian potters worked out the red-figure technique" | Red-figure appears about 530–525; Euphronios belongs to the second wave, the Pioneers. The card also contradicted its own Words to Know entry, which gave 530. |
| 6 | "Herakles battling the Amazons, one of his Twelve Labors" | "Herakles **and Telamon** battling the Amazons", with the ninth labour named as the usual reading | Telamon fights beside him and is named in an inscription on the vase. The labour identification is a reading of the scene, not something the vase states. |
| 7 | "a **dentil** strip" | "a strip of short vertical strokes" | Dentil is architectural vocabulary, not vase-painting vocabulary. Described rather than renamed, since the correct term was not worth asserting without a source. |
| 8 | Object line gave only "Attica"; no museum anywhere on the card | Names the museum and inventory number | The card never said where the vase is. |

**Footnotes.** Five notes, four anchored plus a scope note, citing new Sources entries 602–604
(Perseus vase record, Kerameikos.org, and Beazley's *ARV²* as a print entry marked "not seen,"
consulted through Perseus).

---

### CL-07 Winged Victory of Samothrace — 2026-12-12

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "The head **and arms** have never been found." | The head has never been found; the right hand was recovered in 1950 and is displayed in a case in the same room; a piece of an arm survives too | **Wrong about something a visitor can see from where they are standing.** The Louvre catalogues the right hand separately as Ma 2369 bis — palm with thumb and ring finger, Parian marble, on display in Salle 703 — and an arm fragment as Ma 4958 / Ma 2370, complete with the mortise by which the arm was fixed to the body. |
| 2 | Detail caption and observation bullet: "the farther wing **preserves more of its ancient feather carving**" | That wing is a nineteenth-century plaster cast, mirroring the one surviving marble wing | **The card pointed at the modern plaster and called it the better-preserved ancient carving.** The smooth white wing in the detail photograph is not stone. Only one wing survives in marble, and it is the pitted, patched one in the foreground. |
| 3 | "part of one wing is reconstruction" | "One whole wing is modern plaster" | Understated the same thing. |
| 4 | "nearly 18 feet tall" | "about 18½ feet" | The monument is about 5.6 m. |
| 5 | — | Added: the goddess is Parian marble, the warship grey Lartos marble from Rhodes, which is the main evidence that the monument was made there | The card never said what either part was made of, and the two stones are the reason the Louvre gives the place of creation as "Rhodes (?)". |
| 6 | — | Added: the figure was built from separately carved blocks | The Louvre records that the bust and wings were worked apart and attached. It explains why those are the pieces that went missing. |
| 7 | "about 200–190 B.C.E." | "first quarter of the second century B.C.E." | Matches the Louvre's own dating of 200–175; published dates run wider still. |

**Footnotes.** Five notes, four anchored plus a scope note, citing new Sources entries 605–608, all
four from the Musée du Louvre's own catalogue and galleries.

**A failure mode worth recording.** One anchor was placed in the figure caption, where the script
deliberately does not look, so its marker silently failed to appear — and the order check did not
catch it, because the remaining markers still ascended. The claim was moved into the Story text,
where it belonged anyway, and the authoring note in `primer-footnotes.js` now warns against
anchoring in captions.

---

### CL-08 Patrician Carrying Portrait Busts of Two Ancestors — 2026-12-12

Centrale Montemartini, Musei Capitolini, Rome, inv. MC 2392. Marble, 165 cm. Body: last decade of
the first century B.C.E. Head: mid-first century B.C.E., and not original to the statue.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | The head is "a slightly earlier head reattached to the body: **a common Roman practice** of putting portrait heads on standard togate bodies" | The head is ancient but does not belong to this statue; restorers joined it to the body in the seventeenth century | **A true general fact used to explain a false particular.** Romans did fit new heads to standard togate bodies. That is not what happened here: this head was attached while the piece was in the Barberini collection. The card taught a real custom using a case that does not illustrate it. |
| 2 | "The piece itself is a **near-perfect illustration** of that custom." | "it illustrates it less well than its fame suggests," with the open questions named | Harriet Flower's standard study finds no convincing surviving ancestral mask and treats this statue as weak evidence; the busts are not proven to be *imagines*. A second study argues the statue was substantially altered in Baroque Rome, and that two of the three comparanda usually cited identify freedmen rather than aristocrats, and all show near relatives rather than remote ancestors. |
| 3 | "A Roman **patrician** stands in his civic toga holding the carved portrait busts of **two ancestors**." | "A Roman stands in his civic toga holding two portrait busts," with status and identification flagged as open | Both halves of the card's own title state as fact things the object does not establish. The title is kept, because that is how the statue is listed in textbooks, and the text now says the name is traditional. |
| 4 | "Romans kept wax masks of their ancestors in **family shrines**, and at funerals **male relatives** wore those masks" | Images kept in cupboards in the atrium; men chosen for their resemblance carried or wore them, relatives in some accounts and hired actors in others | Three small errors in one sentence. The images were kept in *armaria* in the atrium, not a shrine. And whether they were masks at all is disputed: the word Polybius uses means a face as much as a mask. |
| 5 | Detail caption: "The **patrician's** head in close-up" | Adds that the face belonged to some other statue | The card's close-up study of "his" face is a close-up of a different man. |
| 6 | — | Inventory number, 165 cm, and the Barberini inventory of 1692–1704, which lists the piece as a philosopher holding two heads | The card gave no measurements or inventory, and the Baroque misreading is history a student cannot see. |

**Footnotes.** Five notes, four anchored plus a scope note, citing new Sources entries 609–613: the
Centrale Montemartini record, Motz on the statue's Baroque alteration, Flower's *Ancestor Masks*
(print, not seen), Polybius 6.53–54 (print, not seen), and an *Opuscula* article on whether the
*imagines* were masks.

**A repeated mistake, and the fix.** A footnote was again anchored in a figure caption, where the
marker script deliberately does not look — the same error made on CL-07 one card earlier, despite the
warning having just been written into `primer-footnotes.js`. The note was re-anchored. A pre-flight
check now exists, `tools/check_primer_footnotes.cjs`, which fails on an unreachable anchor, on notes
listed out of document order, and on a cited source number that is not in `sources.js`. It runs over
the whole primer in one command and should be run before any page is considered finished.

---

### CL-09 Augustus of Primaporta — 2026-12-12

Vatican Museums, Braccio Nuovo, inv. 2290. Found 20 April 1863 in the villa of Livia known as
*ad gallinas albas*, on the via Flaminia near Prima Porta.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "circa 15 B.C.E." (object line, caption, image credit) | "early 1st century C.E." | **The Vatican dates the statue to the beginning of the first century C.E.** The card was a generation early, and on the wrong side of Augustus's death in 14 C.E. Livia retired to the Prima Porta villa only after he died, which is part of the argument for the later date. |
| 2 | "**Carved for** the private villa of Augustus's wife Livia" (twice) | Found there in 1863 | It was excavated there. Where it was carved for is not known. |
| 3 | "the Greek contrapposto Polykleitos **invented** on the *Doryphoros*" | "modelled on the *Doryphoros* of Polykleitos" | **The same error corrected on CL-03, repeated here**, so the two cards contradicted each other. The footnote now points back to CL-03. |
| 4 | "Augustus was actually **in his forties** when this statue was carved." | He was in his forties when the standards came back; the marble was probably carved when he was much older or already dead | Followed from the wrong date. |
| 5 | — | The marble is generally taken to copy a lost bronze set up in Rome | The deck makes the original-versus-copy distinction a teaching point on CL-02 and CL-03, then dropped it here, where it applies again. |
| 6 | "a captured Roman military standard" | The standards taken from Crassus at Carrhae in 53 B.C.E. | The card gave the diplomatic return without the defeat that made it matter. |
| 7 | — | He is barefoot, which no general would be on campaign | Supports the card's own argument about divinity, and was sitting unremarked in the image. |
| 8 | — | Originally painted; traces confirmed in the 1999 cleaning, and the Vatican's painted replica is itself disputed | History a student cannot see. |

**Footnotes.** Six notes, five anchored plus a scope note, citing new Sources entries 614–616: the
Vatican Museums' own page for the statue, a catalogue record reproducing the Vatican data with the
Phraates IV and Tiberius identifications marked as proposals, and the Fondazione Zeri catalogue for
the findspot and date of discovery.

**The pre-flight check earned its keep immediately.** An anchor was again placed in the figure
caption — the third time — but `tools/check_primer_footnotes.cjs` failed the page before it was
staged, rather than the problem being found in a render test afterwards.

---

### CL-10 Ara Pacis Augustae — 2026-12-12

| # | Was | Now | Why |
|---|---|---|---|
| 1 | — | A new Story paragraph: the altar stood a Roman mile north of the city beside the Via Flaminia, sank under silt, was recovered in pieces from 1568, excavated properly from 1903, finished in 1937–38 by the Fascist government for the bimillennium of Augustus's birth, opened by Mussolini on 23 September 1938, rebuilt several hundred metres away and **turned ninety degrees** | **The card omitted the most consequential fact about the object.** What a visitor sees is a 1930s reassembly on a different site in a different orientation. The wall now met on the south originally faced west. For a deck that teaches students to look carefully at what is in front of them, saying nothing about this was the largest gap found so far. |
| 2 | "**The dedication ceremony**… is the very subject the altar's walls depict." | The ceremony is disputed; most scholars now place it in 13 B.C.E. rather than at the dedication in 9 | The card stated the less-favoured reading as fact. The frieze is read either as the *supplicatio* of 13 B.C.E. or as the return ceremony; Billows made the case for 13 at length. |
| 3 | "Their faces are idealized in the Augustan style." | Adds that many heads are modern restoration rather than Roman carving | The observation exercise invites students to compare faces. A good deal of restoration has been done, especially on the north wall, where many heads were restored or replaced — so a reader may be comparing a modern carver's work with a Roman one. |
| 4 | "the Parthenon's procession frieze **five centuries** later" | "more than four centuries later" | Arithmetic. The Parthenon frieze is about 440 B.C.E.; the Ara Pacis was voted in 13. |
| 5 | "commissioned it in 13 B.C.E.… dedicated in 9 B.C.E." | Voted 4 July 13 B.C.E., consecrated 30 January 9 B.C.E. | The dates are recorded; the card gave only the years. |
| 6 | — | Luna marble named in the caption and credit | The card never said what it is made of. |

**Footnotes.** Five notes, four anchored plus a scope note, citing new Sources entries 617–620: the
open-access *AJA* article on the monument's recovery and housing, Smarthistory on the extent of
restoration, Billows on the 13 B.C.E. reading (print, not seen), and a conference paper on the
procession as a *supplicatio* and on how few figures can claim Julian descent.

**A reading left standing but flagged.** The card's dynastic interpretation is the conventional one
and is kept, but a note records that Pollini identified most of the figures as priests of the four
major colleges by the incense boxes they carry, and that on one count only four or five figures on
the whole monument can claim Julian descent.

---

### CL-11 Villa of the Mysteries — 2026-12-12

This card is structurally unlike CL-01 to CL-10: it uses `div` rather than `section` for its
navigation and credits, its Words to Know are `div.word` rather than `article.word`, and its three
"What to notice" entries are questions rather than observations. None of that was changed.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | The Story carried **no history at all** — both paragraphs explained how the illusionism works | A new paragraph: the villa stood outside the walls about 400 m beyond the Herculaneum Gate; Vesuvius buried it in 79 C.E. when the paintings were already some 150 years old; it surfaced only in 1909 under a private digging licence held by Aurelio Item, whence its first name Villa Item; proper excavation followed in 1929–30 under Maiuri | **The whole Story section described what a student is meant to observe.** Under the rule that the Story carries only what cannot be seen, the card had nothing in it that belonged there. The excavation history is good material and was entirely absent. |
| 2 | "circa 60 B.C.E." (object line and caption) | "circa 80–70 B.C.E." | The Archaeological Park of Pompeii dates the villa's present shape to 80–70 B.C.E., the same period as the frieze. |
| 3 | Detail: "This **opening** is painted… to make the wall seem to continue into another space." | "This doorway is painted, not real. It is also **shut**… the room beyond is suggested rather than shown." | The painted door in the card's own detail image is a closed double door with grilles. It implies a space beyond; it does not show one. |
| 4 | "The famous red room… also has life-size figures" | Names the treatment *megalography* and notes the frieze is what gave the villa its modern name | The card used the room without naming what makes it famous. |

**Footnotes.** Five notes, four anchored plus a scope note, citing new Sources entries 621–623: the
Archaeological Park's own guide to the excavations, Pompeii Online on the Villa Item naming, and
Maiuri's 1931 excavation report (print, not seen).

**Two gaps in my own checking, found and closed.**
`tools/check_primer_footnotes.cjs` did not strip `div.sources` or `div.nav`, which CL-11 and CL-12
use instead of sections — so an anchor placed there would have passed the check and then failed
silently in the browser. It now strips both. The checker also now rejects an anchor containing
markup: one was written here as `a treatment called <em>megalography</em>`, which can never match,
because markers are placed by searching inside text nodes and an anchor cannot span a tag. The
authoring notes in `primer-footnotes.js` record both rules.

---

### CL-12 Alexander Mosaic — 2026-12-13

Museo Archeologico Nazionale di Napoli, inv. 10020. Floor mosaic in *opus vermiculatum*, about
5.8 × 3.1–3.3 m, from the exedra of the House of the Faun, Pompeii (VI 12, 2). Found 1831, detached
1843, set on a wall in 1916, under restoration since 2021.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | "uses about 1.5 million pieces" | "nearly two million of them, most only a few millimetres across" | **The commonly repeated figure is not the museum's.** The museum gives "nearly two million"; the 2025 *PLoS ONE* study by the museum's own team estimates about 1.9 million. Neither is a count, and the note says so. |
| 2 | Story: Alexander "charging from the left on horseback," Darius "on the right, looks back from his chariot in fear" | Removed | Entirely visible, and the "What to notice" list already asks the student to look at Darius's face and hand. "In fear" was also an interpretation stated as fact. |
| 3 | Figcaption: "It shows the Battle of Issus (333 B.C.E.)" | "usually identified as the Battle of Issus"; the Story adds that some scholars prefer Gaugamela | The identification is not settled. The 2025 study gives Gaugamela as the alternative, and the museum's own 2023 exhibition material uses both names. Nothing on the mosaic names the battle. |
| 4 | Object line and index: "Roman copy, circa 100 B.C.E." | "Floor mosaic, circa 100 B.C.E." | Two claims stated flat. "Copy" is a hypothesis about a lost model, discussed in the Story where it can be qualified. "Roman" is loose: the mosaic was laid in the Samnite town, before Pompeii became a Roman colony in 80 B.C.E. The note keeps the common label and explains it. |
| 5 | "probably copied from a famous Greek painting that is now lost" (no painter, no source) | Adds Pliny's mention of Philoxenos of Eretria's painting for King Cassander, as the usual but disputed candidate | The model was the card's main teaching point and had no documentation. The note quotes Pliny 35.110 in Latin and records that the museum's 2023 material names Apelles instead. |
| 6 | — | New Story paragraph: laid about 100 B.C.E. in the House of the Faun; Pompeii a Roman colony only from 80 B.C.E.; buried 79 C.E.; found 1831; lifted and taken to Naples 1843 | The card had no history of the object at all. One press report gives the move as 16 November 1844; the national catalogue (ICCD) and the museum's team give 1843, which is preferred. |
| 7 | — | New Story paragraph: hung on a wall for most of the twentieth century; restoration since 2021; taken down and laid flat in 2023 | The present state of the object is history the student cannot see. The note stops at the reported 2024 phase and says it does not record completion. |
| 8 | "Why this matters later": "The **gold-ground** mosaics… at the Mausoleum of Galla Placidia, in the apse of San Vitale, **and in the dome of Hagia Sophia**" | Galla Placidia's gold stars on deep blue, San Vitale's gold background; Hagia Sophia dropped; adds that these are mostly glass, on walls and vaults rather than floors | **Contradicted the project's own EM-30 card**, which describes Galla Placidia as gold stars on deep blue — not a gold ground. Hagia Sophia's dome mosaic could not be documented as it stands, and the EM-12 card treats the building's structure, not its mosaics; reduced under the reduction rule. The glass-versus-stone point is the real difference a student will meet. |
| 9 | Detail caption: "the tiny stone pieces" | "the tiny pieces, most of them stone" | The 2025 study found glass tesserae among the stone ones. |
| 10 | Figcaption: "Naples National Archaeological Museum" | "National Archaeological Museum of Naples, inv. 10020" | Inventory number added. |

**Footnotes.** Eight notes, seven anchored plus a scope note, citing Sources entry 621 (already in
the file, for the House of the Faun and the date of the Roman colony) and new entries 624–630: the
*PLoS ONE* study of 2025, the museum's 2023 exhibition press kit, the ICCD catalogue record, three
press reports on the restoration (2021, 2023, 2024), and Pliny 35.110 from the LacusCurtius Latin
text (unrevised, edition not named there). The press reports are used only for the dates of the
restoration, which the museum has published no other way that could be found.

**Bug found and fixed in `primer-footnotes.js`.** On pages built with `div.nav` before
`div.sources` — CL-11 and CL-12 — the Footnotes block was inserted above the credit and the credit
was then moved below the navigation, which left the Footnotes block *last*, below both. CL-11 has
been showing it there since it was finished. The script now inserts the block above whichever of
the navigation and the credit comes first. Verified in a DOM render on CL-02, CL-10, CL-11 and
CL-12: all four now read content, Footnotes, Previous/Next, credit; pages with no notes are
unaffected, because the script exits before this step.

---

### CL-13 Arch of Titus — 2026-12-13

Parco archeologico del Colosseo, Via Sacra on the Velia, Rome. Single-passage arch of Pentelic and
Luna marble, dedicated to the deified Titus (*CIL* VI 945) after his death on 13 September 81 C.E.
Built into the Frangipane fortress in the Middle Ages; dismantled and rebuilt 1817–1824 by Raffaele
Stern and Giuseppe Valadier, with the missing outer parts in travertine.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Figcaption: "The high rectangular attic carries the monument’s dedication"; observation bullet: "The inscription calls Titus *divus*" | The inscription in the photograph is Pius VII’s restoration inscription of 1823, on the Forum face; the Roman dedication is on the far side, toward the Colosseum | **The card pointed the student at an inscription that is not in its own photograph.** The main image is taken from the Forum (west) side, and the attic there reads INSIGNE RELIGIONIS ATQVE ARTIS MONVMENTVM … PIVS SEPTIMVS PONTIFEX MAX. The park places *CIL* VI 945 on the east face. The bullet was replaced with one the student can answer from the image. |
| 2 | — | New Story paragraph: Frangipane fortress; dismantled and rebuilt 1817–1824 by Stern and Valadier in travertine so that new could be told from old | **The card omitted that much of what is seen is a nineteenth-century rebuilding**, the same gap found on CL-10. The outer piers in the main image, with their smooth columns, are Valadier’s travertine. |
| 3 | Alt text: "Attached fluted columns stand at the corners" | Smooth columns at the corners, fluted ones beside the opening | The corner columns are the restorers’ plain travertine; only those beside the opening are fluted. Visible in the card’s own image. |
| 4 | "his brother and successor Domitian completed this arch" | Finished after Titus’s death, "most likely early in the reign" of Domitian; designer and start date not recorded | The park dates it after 81, *probably* early in Domitian’s reign, and names only the Senate and People of Rome as dedicators. "Completed" implied a start under Titus, which one database suggests but no document attests. |
| 5 | "The arch marks the Roman victory over Jerusalem in 70 C.E." | Titus took Jerusalem in 70 and celebrated the triumph in 71; the reliefs show the triumph; a second, lost arch of 81 in the Circus Maximus carried the inscription about Jerusalem | The surviving inscription says nothing about Jerusalem. The arch whose inscription did (*CIL* VI 944, known only from the *Codex Einsiedlensis*) is a different monument, and the park states that this one never had a triumphal function. |
| 6 | — | Josephus’s account of the Temple spoils in the triumph of 71 | The card’s reading of the spoils relief had no primary source. |
| 7 | Third Story paragraph: one opening, attached columns, horizontal beam, attic; "the passage becomes a carved theater…" | Removed | Entirely observational, and largely repeated in the "What to notice" list. |
| 8 | "Why this matters later": the Arch of Constantine repeats "attached columns" | Columns dropped from the list | The Arch of Constantine’s columns are generally described as standing free of the wall rather than attached, but no holding-institution source for them was found, so the claim was reduced rather than replaced. |
| 9 | Object line and index: "after 81 C.E." | "after 81 C.E.; restored 1817–1824" | Follows from 2. |

**Footnotes.** Nine notes, eight anchored plus a scope note, citing new Sources entries 631–637: the
Colosseum Archaeological Park’s own page, Valenti and Porfiri’s 2023 study of the arch, Wander’s
*BMCR* review of Fine’s *The Arch of Titus* (2022), Fine 2021 itself (print, not seen), two records
of the *Judaism and Rome* database (the Forum arch and the lost Circus Maximus arch), and Josephus
*Jewish War* 7.148–152 in Whiston’s translation (Greek not consulted).

**Conflicts resolved in the notes.** The face carrying *CIL* VI 945: the park and the review give the
east, one database record the west; the park is followed. The restoration dates: 1817–1824, 1818–1823
and Stern 1817 / Valadier 1821 are all published; the card uses 1817–1824 and the note states that
the papal inscription’s regnal year fixes its own carving in 1823.

**Correction to this log.** The deck-wide attribution note below says CL-13’s credit section is
empty. It is not: CL-13 credits all three photographs by author and licence (Jebulon, CC0; Carole
Raddato, CC BY-SA 2.0; Yooga, CC BY 3.0). The credits were not checked against Commons in this pass.

---

### CL-14 Pantheon — 2026-12-13

Piazza della Rotonda, Rome; managed by the Direzione Musei nazionali della città di Roma (Ministry of
Culture). Basilica of Santa Maria ad Martyres since 609. Agrippa’s first building 27–25 B.C.E.; the
present building begun under Trajan about 112–114 C.E. and finished under Hadrian.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Second detail, "Dome, coffers, and oculus"; alt text: coffers "rise … toward a bright circular oculus"; caption on the oculus | Retitled "Apse, attic, and the lowest coffers"; alt and caption describe what the photograph shows, and say the oculus is out of frame | **The photograph shows no oculus.** It faces the apse of the main altar: columns, the attic band and the two lowest rings of coffers. The text described a different view. See "Awaiting a decision" for the consequence. |
| 2 | "rebuilt during the reign of Hadrian, probably between 118 and 128 C.E." (object line, caption, index) | Begun under Trajan about 112–114, finished under Hadrian; "circa 112–125 C.E." | Hetland’s brickstamp dating puts the start under Trajan, and a 2017 *AJA* review reports it accepted by every author of the standard volume. The Ministry still gives 118–125; the note sets out both and why the brickstamps are preferred. |
| 3 | First Story paragraph: walking through the porch, the room’s size, "a complete sphere set inside a cylinder" | Removed; dimensions moved to a footnote | Observational. The measurements are documented but not legible in the images, so they belong in the notes under the borderline rule. |
| 4 | Third Story paragraph: "Look up and the dome becomes a careful pattern…" | Removed | Entirely observational, and repeated in the "What to notice" list. |
| 5 | "That choice connects Hadrian’s new building to Rome’s older past — and lets the emperor borrow some of its authority." | The *Historia Augusta*’s report that Hadrian dedicated his restorations in the original builders’ names, flagged as a late source | The motive was stated as fact with no source. The one ancient statement of the practice is now quoted, and its limits noted. |
| 6 | — | Agrippa’s building dated 27–25 B.C.E.; damage in 80 and 110 | The card named Agrippa without saying when he built. |
| 7 | — | New paragraph: consecrated as Santa Maria ad Martyres in 609 by Boniface IV, the gift of Phocas; three porch columns replaced in the seventeenth century; attic remodelled by Paolo Posi | The reason the building survives, and the later changes a visitor is looking at, were absent. The Ministry dates Posi’s attic to 1757; the card says only "the eighteenth century." |
| 8 | Words to Know: "a huge **concrete** dome"; coffers "take away some of its weight" | "a huge dome"; coffers "make the dome’s shape easier to see" | Material and structural claims need a note, and no holding-institution or peer-reviewed source that could be opened was found for either. The Ministry calls the dome the largest vault built in masonry. Reduced, not judged wrong. *"Concrete" restored; see row 11.* |
| 9 | Main caption: "Hadrian, who rebuilt the present structure" | "the emperors who built the present one" | Follows from 2. |
| 10 | No image of the oculus; "What to notice" bullet: "a bright circle travels across walls and floor … rain can fall inside" | New third detail, "The oculus" (`Pantheon-Detail3-oculus.jpg`, looking straight up into the dome), placed at Rick's request in the left column under the main image, beside the apse detail (it sits inside the main-image section, which the primer shell puts in the left column); bullet now starts from what that detail shows; Detail 2 caption points to it; credit added, and Detail 2’s credit relabelled "Apse and attic detail" | Rick kept *Oculus* as a Word to Know (portico and rotunda come later in the decks) and asked for an oculus image, 2026-12-13. Photo: Livioandronico2013, Wikimedia Commons, CC BY-SA 4.0, a Commons Quality Image candidate; resized to 1338 px wide and lightly cropped. The rain is supported by the Ministry’s note of drainage holes in the floor (in the dome note). |
| 11 | — (the concrete claim had been removed, row 8) | Story, paragraph 1: the builders changed the stone mixed into the concrete as the walls and dome rose, so it grew lighter toward the top; Dome Word to Know says "a huge concrete dome" again. The footnote carries the zone-by-zone detail (travertine foundation; travertine and tufa, then tufa and brick, in the wall; brick, then tufa and brick, then tufa and pumice in the dome) | Restored at Rick’s request, 2026-12-13, with the detail kept in the footnote as a possible topic for upper levels of the curriculum. Sources 643–646: Winter 1979 (opened), reporting Terenzio’s 1932 restoration account (not seen); Packer’s *BMCR* review of Lancaster 2005 (opened) for the purpose, lower thrust; Lancaster (not seen). The weight-saving claim for the coffers and Winter’s weight figures are not restored. |

**Footnotes.** Nine notes, eight anchored plus a scope note, citing new Sources entries 638–646 (643–646 added with row 11):
the Ministry’s Direzione Musei page and its national heritage record, Taylor’s 2017 *AJA* review of
Marder and Wilson Jones, the 2015 volume itself (print, not seen), and *Historia Augusta*,
*Hadrian* 19.9–10 in Latin with the 1921 Loeb translation.

---

### CL-15 Column of Trajan — 2026-12-13

Forum of Trajan, Rome; managed by the Parco archeologico del Colosseo (Ministry of Culture).
Inaugurated 12 May 113 C.E.; frieze of the Dacian campaigns of 101–102 and 105–106.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Detail image `Column-Trajan-Detail1.jpg` (Commons `Damp_Column_02.jpg`, MumblerJamie, CC BY-SA 2.0), captioned as the lower part of the Column of Trajan | Replaced in place, same file name, with a crop of Matthias Kabel’s 2008 view of the foot of the shaft from the east (Commons `01_colonna_traiana_da_est_01.jpg`, CC BY-SA 3.0): the laurel torus, the first turns of the frieze and two stair windows. Heading, alt text, caption and credit rewritten to match | **The old photograph shows the Column of Marcus Aurelius in Piazza Colonna, not Trajan’s Column.** It was taken minutes after the same photographer’s `Damp_Column_01.jpg`, which shows the whole column with its tall plain base and the statue of Saint Paul on top, and both share the same orange palazzo and street lamp. Commons files both under Trajan’s Column in error. Escalated under "the image is wrong for the card"; Rick confirmed the swap on 2026-12-13. |
| 2 | Second Story paragraph: Trajan "speaks to soldiers, leads religious ceremonies…"; "The carving does show battles, but it also shows soldiers marching…" | Removed. Replaced with what cannot be seen: the base inscription says the column marks the height of the hill cut away for the forum; the urns of Trajan and Plotina in the base; the gilded bronze Trajan on top, replaced by Saint Peter in the sixteenth century | Observational, and repeated in the "What to notice" list. The battle-versus-work balance has no source that could be opened, so no proportion is claimed. |
| 3 | "The message is clear: Rome wins because its army is organized…" (paragraph 2) | Kept as interpretation, moved into paragraph 3 | Interpretation needs no note; it no longer rests on the removed description. |
| 4 | "Trajan’s two wars against the Dacians, people who lived in an area that is now part of Romania" | Wars dated 101–102 and 105–106; "now mostly part of Romania" | Dates added from the holding institution; the Ministry says Dacia corresponds *largely* to present-day Romania. |
| 5 | Detail caption: "The curving bands separate moments in the story while also pulling your eye upward" | Caption describes the new photograph and says "the narrow openings in the carving" are windows for the inner spiral stair | The stair and its windows are documented. The caption names only the narrow openings, because the rounded opening lower in the photograph may be damage rather than a window. |
| 6 | — | The base inscription’s last line quoted in Latin with a translation, from Galinier’s text of *CIL* VI 960 | Second-reader check, 13 Dec. The card’s paraphrase agrees with the Latin. The Epigraphic Database Roma did not respond, so the text is taken from Galinier 2007, a peer-reviewed monograph read online. |

**Footnotes.** Nine notes, eight anchored plus a scope note, citing new Sources entries 647–650:
the Parco archeologico del Colosseo’s page on the column, the Ministry’s heritage record, the
University of St Andrews Trajan’s Column project, and Martin Galinier’s *La Colonne Trajane et les
Forums impériaux* (2007) for the Latin of *CIL* VI 960. The Park gives the inner stair as 185 steps
and 40 windows; late Roman lists cited by Galinier give 180 and 45. The card gives no count. The Park dates the column to 113 and the
Ministry dates the forum to 112; the note gives both and the card follows the column’s date.


### CL-16 Roman Basilica (Basilica of Maxentius and Constantine) — 2026-12-13

Roman Forum, on the Velia; managed by the Parco archeologico del Colosseo (Ministry of Culture).
Begun by Maxentius in 308; finished with changes by Constantine after 28 October 312.

Vitruvius translator: the LacusCurtius Vitruvius home page (https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/home.html) states that the English text entered there is Gwilt’s 1826 translation, with Thayer’s later readings added as footnotes. Note 1 and source 658 now credit Gwilt.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Object line, caption and index: "308–312 C.E." | "built from 308 C.E., completed by Constantine" (second reader’s wording, approved by Rick 13 Dec 2026; note 2 now quotes the Park’s Italian) | The Park gives 308 as the start and says Constantine finished the building, with no completion year. 312 is the year of Maxentius’s defeat, not of completion. |
| 2 | "Instead of a light wooden roof, the main hall was covered by massive concrete groin vaults. Lower side spaces had barrel vaults. Thick brick-faced concrete walls carried the weight… more like Rome’s huge bath halls" | Three groin vaults over the central hall on eight marble columns; side aisles of three bays with coffered barrel vaults; only the north aisle stands; one column survives, set up by Paul V at Santa Maria Maggiore in 1614 | The Park describes the vaults and columns. "Concrete", the wooden-roof contrast and the bath-hall comparison had no source that could be opened. "Lower" was dropped for the same reason. |
| 3 | "Soon after Christianity became legal in 313 C.E., Christian builders adapted the basilica form for churches" | The 313 agreement of Constantine and Licinius on freedom of religion for Christians and everyone else; Constantine’s gift of the guard barracks’ land for the Lateran, entered at one short end toward a single apse | "Became legal in 313" is a common error: Galerius’s edict of 311 had already allowed Christian worship. The note points the error outward. The card no longer says that churches were modelled on this building. |
| 4 | Paragraph 1: "used for law courts, business, and public meetings"; "around 308"; Constantine "connected it to his own rule" | "used for business and law courts" (Vitruvius 5.1); 308 (Park); the Milvian Bridge, 28 October 312; Constantine’s south entrance and colossal statue, with fragments on the Capitoline | "Meetings" has no source. Vitruvius gives merchants and a tribunal. The Park’s account of this building says nothing about its use, so the card speaks of basilicas in general. |
| 5 | Caption: "Its surviving concrete vaults still show the scale…"; detail heading "Concrete vault and coffers"; detail caption on "brick-faced concrete arch and giant wall support" | Caption names the three arches as the north aisle’s bays; heading "Coffered vault"; detail caption names a north-aisle vault and a carved white marble block | Concrete cannot be seen in either photograph. The marble block’s purpose is not documented in any tier-1 source, so it is described, not explained. |
| 6 | Bullets: "Roman concrete and brick made it possible to carry the heavy vaults"; coffers "remove some material from the vault"; "Courts, business, and public life happened here" | Brick walls carry the vaults; coffers give the ceiling its pattern; Roman basilicas in general held business and law courts; the middle bay’s niched apse | The weight claim was dropped to match CL-14. The use of this building is not documented. |
| 7 | Words to Know, Basilica: "business, meetings, and law courts" | "business and law courts" | Consistency with the Story and with Vitruvius. |

The h1 stays "Roman Basilica" because the card teaches the building type, as CL-20’s h1 does; the object
line, nav and index give the building’s name. Both photographs were checked against their Commons pages:
Hiro-o (CC BY-SA 3.0, also GFDL) and Nicholas Hartmann (CC BY-SA 4.0); both show the right building.

**Footnotes.** Ten notes, nine anchored plus a closing note, citing new Sources entries 651–658: the Park’s
pages on the basilica and on the Arch of Constantine, Lactantius (Fordham’s Sourcebook for the
Pennsylvania translation, the Bibliothek der Kirchenväter for the Latin of chapter 48), the Lateran’s own
page, the Cambridge volume on the Lateran (publisher’s excerpt read; the full book not seen), the Senate
Library’s exhibition on the column at Santa Maria Maggiore (de Angeli 1621 quoted from it, not seen), and
Vitruvius 5.1 at LacusCurtius (Gwilt’s 1826 translation). The English of de Angeli is the card’s own.
The epigraphic and topographical databases were not used for this card.

---

### CL-17 Portonaccio Sarcophagus — 2026-12-13

Museo Nazionale Romano, Palazzo Massimo alle Terme, inv. 112327; Rooms XI–XII, first floor. Found in 1931 in the
Portonaccio district of Rome, near the Via Tiburtina. Dated 180–190 C.E.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Object line, caption and index: "c. 190 C.E." | "c. 180–190 C.E." | The Judaism and Rome database gives 180–190; Zanchetta gives the last quarter of the second century. No source read gives 190 alone. |
| 2 | Paragraph 1: sarcophagi with "mythology, daily life, hunting, or war"; "probably an important Roman military leader" | Popular under Hadrian, many with Greek myths; this one biographical; found in 1931 at Portonaccio; a general believed to have served in Marcus Aurelius’s wars, on stylistic grounds | The list of subjects had no source. The database gives the Hadrianic rise and the myth majority, and the reason for the Marcus Aurelius link. |
| 3 | Paragraph 2: observation of the crowded front, deep cutting and shadow | Moved out of the Story (the caption, detail caption and bullets already carry it). Story now gives the general on horseback, his unfinished face, the bound captive pairs with trophies, and Zanchetta’s point that the Romans are never in danger | Observational content belongs outside the Story. The unfinished face was missing and is the best-documented fact about the central figure. |
| 4 | Paragraph 3: "The defeated enemies are shown as crushed, frightened, or dying. The owner’s identity and status were connected to Rome’s success in war." | The lid’s four scenes (birth, education, wedding, clemency); the two short sides (bridge of boats; kneeling enemies before an officer); virtus, clementia, concordia and family | The lid and short sides were not described at all. Their content is in both sources. |
| 5 | Main alt: "a large bearded head appears at the right end" | "a large carved head at its end" | Zanchetta identifies the lid-end heads as barbarians; the alt now describes without identifying. |
| 6 | Caption: "Deep carving… a powerful image of Roman victory" | Holding museum named; chest and lid described | Caption now carries the museum, which the card did not give anywhere. |
| 7 | Bullets 3 and 5 | General on horseback with uncarved face; captured pairs at the corners and the calmer lid figures | Consistency with the Story. |
| 8 | Foot line: Met essay and Smarthistory link with "Unknown photographer" credits | Image credits only: Folegandros (CC BY-SA 3.0) and Jastrow (public domain), both from their Commons pages; neither file resized | Rick’s rule of 13 Dec. The Commons pages name both photographers. |

**Footnotes.** Eleven notes, ten anchored plus a closing note, citing new Sources entries 659–661: the
Judaism and Rome database entry by Samuele Rocca and Caroline Barron (read in full), Laura Zanchetta’s
article in La Rivista di Engramma 65 (2008; read in full), and the museum’s own floor plan of Palazzo
Massimo. The museum’s website could not be reached on 13 Dec 2026 (connection refused in both the fetch
tool and the browser), so no object page from the holding institution was read. Ambrogi’s catalogue entry
(2013), Tuck, Kleiner and Elsner are cited only as summarized or quoted by Rocca and Barron. Pardyová’s
article on the battle composition (Eirene 42, 2006) sits behind a human check on Masaryk University’s
library and was not read.

The database’s commentary places Portonaccio “near the Etruscan city of Veii”; that is the sanctuary of
Portonaccio at Veii, a different place. Its own findspot field and Zanchetta both put this Portonaccio in
Rome, and the card follows them. The name Aulus Iulius Pompilius, which the database gives with a question
mark and no evidence, is kept to the closing note as unresolved. The h1, the detail photo and the Words
to Know are unchanged; "High relief" builds on "Relief" (CL-10, CL-13, CL-15) rather than repeating it.

---

### CL-18 Colossal Head of Constantine — 2026-12-13

Musei Capitolini, Palazzo dei Conservatori, courtyard. Head inv. MC0757 (260 cm); right hand inv. MC0786
(166 cm). Dated 313–324 C.E. by the holding museum. From the western apse of the Basilica of Maxentius;
moved to the Capitoline Hill in 1486.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Object line, caption and index: "c. 315 C.E." | "313–324 C.E." | The Capitoline Museums’ object records give 313–324; their information sheet places the work in the first years after 312. No source read gives 315. |
| 2 | Paragraph 1: "The head is taller than a person, and the hand is nearly as large as a human body. The statue was probably seated" | Find-spot in the basilica, the move to the Capitol in 1486, the museum’s measurements (head 2.6 m; hand 1.66 m, dimension not stated) and its 10–12 m estimate | The comparisons are replaced by the museum’s figures, given as it records them (it does not say which dimension was measured). The find-spot ties the card to CL-16. |
| 3 | (absent) | Paragraph 2: a seated acrolith with marble head and bare parts and a cloak of another material, likened to the seated Jupiter of the Capitoline temple | The holding museum’s description of how the statue was made and what it meant; "probably seated" is confirmed as seated. |
| 4 | (absent) | Paragraph 3: the statue was recut from an older bearded figure | The museum reports sure signs of rework at the chin; Pollini agrees it was recut. This was the largest fact missing from the card. |
| 5 | Paragraph 2: clean-shaven, neat hair, calm expression, "not a realistic snapshot", huge eyes | Paragraph 4: the features the museum uses to identify the official (quinquennalia) portrait type, shared with the Arch of Constantine; the link to Trajan from the Met | The museum gives the identifying features; the Trajan link is the Met’s, stated for its own head of Constantine. |
| 6 | Paragraph 3: "This new style fits a changing empire… between the natural-looking portraits of earlier Rome and the more simplified art of the Late Antique period" | Removed | A broad interpretive claim with no source on the card; the Tetrarch link stays in "Why this matters later". |
| 7 | Detail caption: "the head was designed to be viewed from far below" | "the head once sat high above the floor, where people saw it from far below" | States the documented height rather than the sculptors’ intent. |
| 8 | Bullet 5: "upward gaze" | "steady forward gaze" | The museum describes this head’s gaze as "fixed forward". |
| 9 | Bullets 1 and 4 | The raised finger noted as a modern repair; the fringe of hair named | The museum records the finger as a modern integration. |
| 10 | Foot line: Met and Smarthistory links; both images "resized" | Image credits only; main image not resized; detail resized to 1,920 px | Rick’s rule of 13 Dec; sizes checked against the Commons pages. |

**Footnotes.** Ten notes, nine anchored plus a closing note, citing Sources 651 and 652 and new entries
662–668: four object or exhibition pages and the information sheet of the Capitoline Museums (the holding
institution), the abstract of John Pollini’s 2026 article in Studies in Digital Heritage, and the Met’s
object page for its own head of Constantine. The head and hand records, the information sheet (PDF) and
Pollini’s abstract were read in the browser; the reconstruction page, the epigraph page and the Met page
were read with the fetch tool (the Met page blocked the browser at a check). Pollini’s full text was not
read. The museum’s information sheet names no author for the Jupiter hypothesis; Pollini’s bibliography
lists Claudio Parisi Presicce’s studies of 2006 and 2022 on it, which were not seen.

The museum’s own texts differ on the lost cloak (gilded bronze foil; gilded bronze or coloured marble;
metal or gilded stucco) and on the height (10–12 m estimated; the reconstruction about 13 m). The card
says "probably gilded bronze" and "10 to 12 metres", and the footnotes give the alternatives. The Met
page’s audio remark that Constantine’s portraits gaze "up to heaven" is about the Met head and conflicts
with the Capitoline description of this head, so it is not used. The h1, the Words to Know and "Why this
matters later" are unchanged.

---

### CL-19 Erechtheion Caryatids — 2026-12-13

Five korai in the Acropolis Museum, Athens (Kore A inv. Akr. 15000, 2.313 m; Kore D inv. Akr. 15002,
2.321 m; dated 420–415 B.C.E. and attributed to Alcamenes and his circle); the sixth (Kore C) in the
British Museum, 1816,0610.128 (421–406 B.C.E., about 2.28 m, no sculptor named). Pentelic marble.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Object line "Architects unknown"; index "Artists unknown" | "Attributed to Alcamenes and his circle" in both | The two disagreed. The card is about the figures, not the building; the holding museum attributes them to Alcamenes and his circle. The British Museum names no sculptor, so the attribution is stated as such and the difference goes to the closing note. |
| 2 | Object line and index "421–406 B.C.E."; caption date | "circa 420–415 B.C.E." (object line and index); date removed from the caption | The Acropolis Museum, which holds five of the six, dates the korai 420–415. 421–406 is the British Museum’s range and is given in a footnote with the museum’s "last twenty years of the 5th century" for the building. |
| 3 | Caption: "most originals are protected in the Acropolis Museum" | Five in the Acropolis Museum, one in the British Museum | States the actual division. |
| 4 | Paragraph 1: definition and "each one helps hold up the porch roof" | Date, architect (Mnesikles), south porch, roof resting on the heads, height about 2.3 m | The Acropolis Museum’s building and object pages. |
| 5 | (absent) | Paragraph 2: the building inscriptions call the figures korai; "caryatid" comes from Vitruvius | The holding museum’s account; the inscriptions and Vitruvius are given as summarized by it. "Kore" added to Words to Know because the Story now uses it. |
| 6 | Paragraph 2: "the architects turned that idea into something more surprising… making her body feel both human and column-like" | Paragraphs 3 and 4: peplos, cloak, braid supporting the neck, the phiale, the basket-shaped capital directing the weight down | Observational and interpretive sentences replaced by the museums’ descriptions; the observations remain in What to Notice. |
| 7 | Paragraph 3: "The porch belongs to the Ionic style… add grace without losing strength… gentle movement… balanced, dependable support" | The main building and north porch "were finished with an Ionic frieze"; some figures stand on the right leg and some on the left | The museum describes only the Ionic frieze of the main building and north porch, so the card says that rather than calling the whole building Ionic (second reader’s wording, approved by Rick 13 Dec). The stance is from the Kore A, Kore D and British Museum records. Interpretive phrases removed. |
| 8 | (absent) | Paragraph 5: Elgin, 1804; removal of the five in 1979 and replacement with copies | The Acropolis Museum’s Kore A page; the British Museum’s acquisition record. |
| 9 | Detail caption and alt text: "One original caryatid… supports an Ionic capital" | Kore D, standing on her left leg; "basket-shaped capital" | The photograph is filed on Commons as Caryatid D, and the stance matches the museum’s description of Kore D. The capital is not an Ionic volute capital. |
| 10 | Foot line: Britannica and Met links; image credits | Image credits only; sizes in IMAGE_CREDITS corrected (1,920 px, not 1,600) | Rick’s rule of 13 Dec; sizes checked against the Commons pages and the files. |

**Footnotes.** Twelve notes, eleven anchored plus a closing note, citing new entries 669–672: three
pages of the Acropolis Museum (Kore A, Kore D, the Erechtheion) and the British Museum’s object record.
The Kore A and Erechtheion pages were read in the browser; the Kore D page and the British Museum
record were read with the fetch tool. The building inscriptions, Vitruvius and Lucian were not read in
the original and are cited as summarized by the Acropolis Museum. The Britannica and Met links of the
old foot line are dropped: Britannica is not in the source hierarchy, and the Met object is not part of
this porch. The h1, the bullets and "Why this matters later" are unchanged.

---

### CL-20 Garden Room Fresco — 2026-12-13

Painted garden room of the Villa of Livia (ad gallinas albas), Prima Porta, ninth mile of the via
Flaminia; found 30 April 1863; detached by the Istituto Centrale per il Restauro in 1951; Museo
Nazionale Romano, Palazzo Massimo alle Terme, since 1998.

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Object line "Villa of Livia, Rome, c. 30–20 B.C.E." | "Villa of Livia, Prima Porta, near Rome, circa 30–20 B.C.E." | Place given as the Ministry of Culture gives it. The date 30–20 is kept as Giannini and Baratta give it; Castaldi and Giusto give only the first century B.C.E., so the difference goes to the closing note. Index line unchanged. |
| 2 | Caption and Story: "underground", "had no windows"; bullet 5 "windowless underground room" | Partly below ground; "is thought to have been lit only by a small skylight" high in a short wall | Castaldi and Giusto (p. 293) and Giannini and Baratta describe a skylight in a lunette on a short side; Castaldi and Giusto (p. 292) also report light from the ceiling as a hypothesis, so the Story hedges it (second reader, approved by Rick 13 Dec). The Ministry calls it a half-buried room. |
| 3 | Story: "A low wall stands closest to us"; Detail 1 caption "The low painted wall, middle row of plants…"; bullet 1 "Find the low wall" | Two fences: a lattice fence in front, a strip of grass, then a low marble wall with square recesses, each holding a tree | Castaldi and Giusto, pp. 296–297 ("light-coloured brick or, more probably, marble"; "marble" on the second reader's advice, approved by Rick 13 Dec). The Detail 1 photograph shows the lattice, the grass, the wall and one recess with its tree. Heading changed to "Two fences and a tree"; alt text corrected. |
| 4 | Story: "The painters did not use one-point perspective…"; "Overlapping leaves and softer colors help our eyes…" | Removed | Observational and comparative statements with no source given; the depth observation remains in What to Notice and the Detail 2 caption. |
| 5 | Story: "There is no main character or story… an imagined place—a calm garden…" | 23 kinds of tree and 69 kinds of bird; plants of different seasons in bloom together; Settis's "botanical catalogue" | Castaldi and Giusto, pp. 294 and 298; Settis given as quoted by them. |
| 6 | (absent) | Ad Gallinas Albas, Pliny's white hen and laurel, the laurel grove and triumphal crowns, laurel the commonest plant | Ministry of Culture (Pliny as summarized by it); National Roman Museum; Castaldi and Giusto, p. 298. |
| 7 | (absent) | Room's possible use: a dining room for the hot months | National Roman Museum and Giannini and Baratta call it a triclinium; Castaldi and Giusto leave its use open (nymphaeum or summer triclinium), so the Story says "may have been". |
| 8 | (absent) | Found 30 April 1863, ten days after the Augustus of Primaporta; detached 1951; at Palazzo Massimo since 1998 | Castaldi and Giusto; Ministry of Culture; Giannini and Baratta. Agrees with the CL-09 note (statue found 20 April 1863). |
| 9 | Foot line: "Sources and image credits", Met "Roman Painting" essay | Image credits only; sizes in IMAGE_CREDITS corrected (1,920 px, not 1,600) | Rick's rule of 13 Dec; the Met essay is pedagogy, not a source for this room. Detail 2 photographer and licence checked on Commons. |

**Footnotes.** Thirteen notes, twelve anchored plus a closing note, citing new entries 673–676: the
National Roman Museum's gallery page, the Ministry of Culture's page on the villa, Castaldi and Giusto
(2024) and Giannini and Baratta (Finestre sull'Arte, 2022). The Ministry page and the museum page were
read in the browser or with the fetch tool; Castaldi and Giusto were read with the fetch tool only.
Pliny, Settis and Caneva were not read in the original and are cited as summarized or quoted by these
sources. Giannini and Baratta is an art magazine and is used for the date, the display history since
1998 and the species note only. A Ministry press release of 2014 says a painting "Fu realizzato nel
38 a.C."; its subject is unclear, so it is not used.

**Words to Know.** "Illusionistic (ih-LOO-zhuh-NISS-tik)" guide removed on Rick's decision, 13 Dec
("remove the pronunciation guide throughout the deck for the word illusionistic"); this card is its only
live use. "Receding space" and "Landscape" have no guide. The h1, bullets 2 to 4, the
Detail 2 caption and "Why this matters later" are unchanged.

---

### CL-21 The Good Shepherd — 2026-12-13

Good Shepherd in the Cubicle of the Veiled Woman (Velata), Catacomb of Priscilla, via Salaria, second half
of the third century; second image the Good Shepherd of the Crypt of Lucina, Catacomb of Callixtus, first
half of the third century. Both images are Tabanelli's watercolours in Wilpert's plates of 1903 (plate 66).

| # | Was | Now | Why |
|---|---|---|---|
| 1 | Story paragraph 1: burial chamber, "an underground burial place", date | Adds the via Salaria and the span of the catacomb (end of the second to the fifth century) | The catacomb's own site; the Pontifical Commission for Priscilla and the Acilii (footnote). |
| 2 | Paragraph 3: "Other paintings in the chamber show a woman at different moments in her life" | The praying veiled woman on the end wall; scenes read as her marriage, motherhood and death; Jonah, the three young men, the sacrifice of Isaac | The Pontifical Commission and the catacomb's site; the two readings of the last scene go to the footnote and closing note. |
| 3 | Paragraph 2: "to suggest Christ's care for his followers"; "familiar in earlier Greek and Roman art" | The roundel described; the kriophoros as a pre-Christian image and in pastoral funerary scenes; John 10:11 and the lost sheep; the Callixtus site's reading (Christ and the saved soul) | Vatican Museums (two Pio Christian Museum records) and the Catacombs of St. Callixtus. |
| 4 | "The second image shows another Good Shepherd from a different Roman catacomb" | Crypt of Lucina, Catacomb of Callixtus, first half of the third century, with the pail | Wilpert's plate 66 ("in Lucina, erste Haelfte 3. Jht."); Hassett 1910 for Lucina as the oldest part of Callixtus. |
| 5 | Captions and alt text did not say the images are copies | Both captions and the Story say they are watercolour copies made for Wilpert's plates of 1903 | Wilpert's plate 66 is signed "Tabanelli acquarello". Students should know they are looking at copies, not photographs. |
| 6 | Foot line: catacomb site, Smarthistory, International Catacomb Society; image links | Image credits only, with the plate and the painter; new IMAGE_CREDITS entry (none existed) | Rick's rule of 13 Dec. Smarthistory is pedagogy; the International Catacomb Society link is a general collection page. |
| 7 | Words to Know: "Pastoral (PAS-tuh-rul)" and "Catacomb (KAT-uh-kohm)" | "Pastoral" and "Catacomb", no guide | Rule of 13 Dec: everyday English words. Catacomb was first kept as borderline; Rick approved its removal. "Pastoral" and "Roundel" are now used in the Story. |
| 8 | Footnote on Jonah, the three young men and Isaac paraphrased the catacomb's site | The footnote quotes the site's own words for each scene | Second reader asked for a source that names the scenes; source 677 names all three, now quoted. |

**Images.** The Commons file of the second image is named "Priscilla Catacomb", but its own description
and Wilpert's plate place the painting in the Crypt of Lucina; the card's caption was already right.
Neither image is a photograph; no current photograph was substituted.

**Footnotes.** Twelve notes, eleven anchored plus a closing note, citing new entries 677–683: the
Priscilla catacomb's site, the Pontifical Commission's visitor page, Wilpert's plate 66 (read in the
Heidelberg facsimile), two Vatican Museums records, the Catacombs of St. Callixtus' page on symbols, and
Hassett in the Catholic Encyclopedia (1910). The location of the roundel on the ceiling rests on the plate
and the image; none of the pages read states it. The object line, index line, bullets and "Why this
matters later" are unchanged.

---

### Words to Know pronunciation sweep, CL-01 to CL-19 — 2026-12-13

Rick: no pronunciation guide for words a 14 to 17 year old already knows (rule added to
STORY_AND_FOOTNOTE_STANDARD.md, section 10, and DESIGN_RULES.md). All Words to Know terms on CL-01 to
CL-19 were checked.

| Card | Term | Guide removed | Why |
|---|---|---|---|
| CL-03 | Canon | (KAN-un) | Everyday English word, same pronunciation in every sense. |
| CL-12 | Mosaic | (moh-ZAY-ik) | Everyday English word. |
| CL-18 | Colossal | (kuh-LAH-suhl) | Everyday English word; Rick named it. |
| CL-18 | Stylization | (sty-luh-ZAY-shun) | Everyday English word; Rick named it. |
| CL-19 | Ionic order | (eye-ON-ik) | Said the same way as "ionic" in school chemistry. |
| CL-11 | Fresco | (FRESS-koh) | Borderline; removed on Rick's decision, 2026-12-13 ("Remove all three"). |
| CL-16 | Basilica | (buh-SIL-ih-kuh) | Borderline; removed on Rick's decision, 2026-12-13. |
| CL-17 | Iconography | (eye-kuh-NOG-ruh-fee) | Borderline; removed on Rick's decision, 2026-12-13. |
| CL-20 | Illusionistic | (ih-LOO-zhuh-NISS-tik) | Borderline; removed on Rick's decision, 2026-12-13 ("throughout the deck"). |


Kept, foreign or specialist: Kouros, Discobolus, Contrapposto, Krater, Tessera, Spolia, Oculus,
Frieze, Sarcophagus, Caryatid, Kore. CL-20 and CL-21 are left for their own correction passes.

---

## Deck-wide

**Classical Primer navigation — corrected account, 2026-12-12.**

*What was first written here was wrong, and is restated below so the record is not misleading.*

The original entry claimed that eighteen of twenty-one pages carried a dead `Next case` link and that
the deck was "effectively unnavigable." That was mistaken. `primer-shell.js` holds its own hardcoded
sequence of all twenty-one filenames and, at load, rewrites the navigation: it sets the next link's
href and text, adds a Previous link, and replaces the counter span with "Case *n* · 21". Every page
navigated correctly for a reader. The `href="#"` values in the HTML were placeholders the shell
replaced, not broken links.

What the change actually accomplished: the HTML now carries real hrefs, so navigation survives if
`primer-shell.js` fails to load. That is worth having as a fallback, but it is not the defect that was
described. The link labels and the work names written into the markup are overwritten by the shell at
runtime and never appear on screen.

One real defect was found in the same pass and is fixed: `CL-11` pointed at
`CL-12-arch-of-titus.html`, which does not exist. The shell would have overwritten it in normal
operation, so it too was invisible to readers.

Lesson recorded: read the scripts a page loads before judging what the page does.

**Case numbering — fixed 2026-12-12.** Twenty pages read “Case *n* of 20” while CL-21 read “Case 21
of 21.” `content/classical-index.js` lists twenty-one cases, The Good Shepherd among them, so the
twenty were wrong against the project's own data.

Two related items aligned at the same time: CL-01's index entry still carried the old date range
(circa 600–530 B.C.E.) after the card was corrected to circa 650–480, and CL-02's object line still
read “circa 460–450 B.C.E.” after the body was corrected to around 455.


**Image attribution across the primer — deck-wide, not yet addressed.** Surveyed 2026-12-12.

- **CL-01 and CL-02** credit the photographer and link the licence (Zde, CC BY-SA 3.0; Carole
  Raddato, CC BY-SA 2.0). These are correct.
- **CL-03 to CL-10** identify the object but name no photographer and no licence. Eight of them end
  with a variant of "image credits are provided in the image records." No such records exist: primer
  pages are standalone HTML and are not entries in `cards.js`, so that sentence points at nothing.
- **CL-11 onward** carry no photographer or licence either; CL-13's credit section is empty. *(Corrected 2026-12-13: CL-13 does credit all three photographs; see its entry.)*

So nineteen of twenty-one pages lack attribution. This matters beyond tidiness: the two pages that
do carry credits both use CC BY-SA photographs, and that licence requires attribution and a licence
notice wherever the image is published. If the other nineteen use similarly licensed images — which
the two known cases make likely — the live site is out of compliance with the terms it is relying on.

Fixing it needs the provenance of roughly thirty photographs, which is not recoverable from the
files: the images carry no author or copyright metadata (only one has any EXIF at all, and that is
just a camera model). The practical route is to identify each photograph on Wikimedia Commons by
object and viewpoint and record the author and licence per image. That is a batch job of its own and
has been deferred at Rick's instruction; it is recorded here so it is not lost.

**`tools/check_data.js` now runs as documented — fixed 2026-12-12.** `tools/README.md` has always
given `node tools/check_data.js` as the command to run after every content edit, but it could not
work: the root `package.json` declares `"type": "module"` and the checker uses `require`. Until now
the only way to run it was to copy it elsewhere as a `.cjs` file. Adding `tools/package.json` with
`{"type": "commonjs"}` makes the documented command work. `spell-entry.js` in the same folder is an
ES module, but its own header directs that it be bundled from outside the repository, so nothing in
the documented workflow is affected; the README now says so.

**Bottom-of-page order — changed 2026-12-12 at Rick's prompting.** The order is now content,
Footnotes, Previous/Next, image credits. Previously the image credit sat between the Footnotes block
and the navigation — the least important element on the page interrupting the two a reader acts on.
Credits are an attribution obligation rather than reading matter, so they now follow the navigation.
The Previous/Next controls stay last among the interactive elements: anything placed after an exit
control tends not to be read, and burying the footnotes below them would defeat the point of having
them. The Footnotes block is also now constrained to the 960px content column; it had been spanning
the full viewport, which made it read as a section divider rather than a button.

**Source links never went to the source — fixed 2026-12-12.** Found when Rick clicked a footnote
number and landed on a Sources page showing entries 1 to 7.

The Sources page does number its entries by their stored number: the list item carries
`value="s.n"`, so entry 592 displays as 592, and it carries `id="src-592"` as an anchor. The failure
was in navigation. `sources(n)` in `app.js` took the number clicked and never used it, and `route()`
then ended with `window.scrollTo(0,0)`. Every source link on the site therefore opened the Sources
page at the top of a list now 562 entries long, whatever number had been clicked.

This was not introduced by the footnote work. It affected every "Sources:" line on every card in
every deck, and had done so for as long as those links existed. The footnotes only made it visible,
because they cite entries near the end of the list where the gap between where you land and where
you meant to go is greatest.

Two changes. `route()` now calls `landOn('#src-' + n)` for a numbered sources link instead of
scrolling to the top. `sources(n)` marks the cited entry with a `src-hit` class, and `styles.css`
gives that class a pale highlight, because an entry reached in a list of several hundred is hard to
pick out even when the page has scrolled to it. Verified by rendering the list at entry 592: the
anchor exists, displays as 592, and is the only one marked.

**A way back from a source to the card — added 2026-12-12 at Rick's request.** Following the
pattern of the Case Review back button, but by a different mechanism: the in-memory `JUMP` variable
the rest of the site uses cannot work here, because the Classical Primer pages are separate
documents and an in-memory value does not survive the navigation to `index.html`.

When a reader clicks a source number, the page they were on is recorded in session storage, which
does survive moving between documents on the same site. The Sources page reads it and puts a
"← Back to Card" button on the entry the reader was sent to — not at the top of the page, since a
reader who has been scrolled six hundred entries down would never see it there. From a primer
footnote the button returns to the exact note; from a card's Sources line it returns to the card.

The recording is a single delegated click handler in `app.js`, so it covers every source link on the
site, and a small block in `primer-footnotes.js` for the primer pages. Storage failures are caught
and ignored: the reader then simply gets no button. The stored origin is discarded whenever the
Sources page is opened without a number, so a stale button cannot appear.

**Self-referential correction notes removed — 2026-12-12, at Rick’s prompting.** Thirteen footnotes
across CL-03 to CL-11 ended with a sentence of the form “this card said X until December 2026.” They
have been rewritten or removed.

The reasoning: a footnote is for the reader, and the editing history of this project is of no use to
a student learning about Greek vases. The phrasing also dates badly — “until December 2026” will read
oddly within a year — and it turns the apparatus inward on itself.

Where the mistaken claim is common in the literature, the substance was kept and pointed outward at
the field instead: that the Herculaneum herm is widely given as Pompeian, that “stylobate” is used
loosely for the whole platform, that the 515 date belongs to a different Euphronios vase, that
summaries commonly say the Winged Victory’s arms were never found. Those warn a reader about what
they will meet elsewhere, which is useful. The rest were deleted outright; the record of every change
stays here. The standard at `STORY_AND_FOOTNOTE_STANDARD.md` has been amended to say so.

## Awaiting a decision

**CL-14 has no picture of the oculus.** *Resolved 2026-12-13:* Rick kept the term and an oculus
image was added; see CL-14, row 10.

**CL-15 Detail 1 replaced.** The old detail photograph showed the Column of Marcus Aurelius
(CL-15, row 1). A photograph of Trajan’s frieze was put in its place under the same file name. *Resolved
2026-12-13:* Rick confirmed the replacement.

**"Relief" is defined three times.** CL-10, CL-13 and CL-15 each define Relief in Words to Know,
against the standard’s rule not to repeat a term defined on an earlier card. This runs across the
deck, so it is left unchanged until Rick decides which card keeps it.

**Three dead files.** `CL-15-column-of-trajan.html`, `CL-16-roman-basilica.html` and
`CL-20-livia-garden-fresco.html` are superseded by their `-revision` versions and are referenced
nowhere in the project except these notes. They do not load the primer shell, the footnote include,
or the corrected navigation. They should be deleted; deletion is not permitted from this session, so
they are left in place and are harmless as long as nothing links to them.

## 2026-12-13 — Classical index synced to corrected cards (CL-02 to CL-11)

Decided by Rick on 2026-12-13. `content/classical-index.js` feeds the primer list in `app.js`, and its
entries for CL-02 to CL-11 still carried pre-correction figures although each card's own page had been
corrected. Each entry now matches the object line of its own card page; no new research was involved.

- CL-02: "original circa 460–450 B.C.E.; Roman copies" → "original circa 455 B.C.E.; Roman marble copies"
- CL-03: "original circa 450–440 B.C.E.; Roman copy" → "original circa 440 B.C.E.; Roman copies"
- CL-04: "447–432 B.C.E." → "built 447–438 B.C.E.; sculpture to 432 B.C.E."
- CL-05: artist "Praxiteles" → "Praxiteles (disputed)"
- CL-06: "Euphronios, painter", "circa 515 B.C.E." → "Attributed to Euphronios", "circa 510–500 B.C.E."
- CL-08: "late 1st century B.C.E." → "body late 1st century B.C.E.; head mid-1st century B.C.E."
- CL-09: "circa 15 B.C.E." → "early 1st century C.E."
- CL-11: "circa 60 B.C.E." → "circa 80–70 B.C.E."

CL-07 and CL-10 already matched. Rule from here on: when a card is corrected, its line in
`content/classical-index.js` is changed in the same commit.

## 2026-12-13 — Footnotes limited to historical findings (CL-12 to CL-15)

Decided by Rick on 2026-12-13: a footnote is a note on the historical findings, not on the checking
of the card. Wording about the review was taken out of the notes of CL-12 to CL-15 and the standard
(§7) now says so. CL-01 to CL-11 were scanned for the same wording and none was found. The remarks
removed from the notes are kept here.

- **CL-12.** The Latin of Pliny, *NH* 35.110, is LacusCurtius’s unrevised text (630); the English is
  the card’s own. The 1843 date for the move to Naples is preferred over the press account’s 1844
  because the catalogue record and the museum’s team give it. The notes do not record whether the
  2021– restoration has finished or how the mosaic is now displayed; that was not established. The
  dimensions and tesserae count come from the museum and its team, not from any new measurement.
- **CL-13.** The card dates the arch only “after 81” because neither 82 nor a start under Titus is
  documented. Where sources disagree on the face of the attic, the Park’s account (east face) is
  followed. Josephus was read in Whiston’s English; the Greek text was not consulted. The Pius VII
  inscription was transcribed from the card’s own photograph. The English of *CIL* VI 944, VI 945 and
  the Pius VII inscription is the card’s own. The start and end of the 1817–1824 restoration are not
  settled by the sources found.
- **CL-14.** The card follows the brickstamps and gives about 112–125. Lancaster’s section drawing
  of the Pantheon’s materials was not seen. Winter’s weights for each zone are not repeated. The
  Ministry’s dimensions were not checked against a published survey. The cause of the damage in 80
  and 110 is not claimed (now said in the scope note).
- **CL-15.** The card gives no count of steps or windows (the Park and the late Roman lists
  disagree). It follows the column’s inauguration date, 113, not the forum’s, 112. The Epigraphic
  Database Roma did not respond, so the Latin of *CIL* VI 960 is taken from Galinier (650); the English
  is the card’s own, made from the Latin with Galinier’s French after Coarelli. No date is given for
  the placing of the urns or the year of the statue of Saint Peter, because the Park gives none.

## 2026-12-13 — Closing notes reworded as plain history (CL-02 to CL-16)

Decided by Rick on 2026-12-13 ("Reword scope notes"). Each card’s closing note keeps its content but
no longer speaks of the card: "This card takes no position on…" and "This card does not claim…" became
"Unresolved:", "The sources cited here do not give…" and "Related topics:". The line above the notes
changed on every card from "The last note records what this card does not claim." to "The last note
gathers open questions and related topics." CL-01 has no footnotes yet, so it has no closing note.

Items were sorted so that nothing documented is called unresolved:
- **CL-14.** The cause of the damage of 80 and 110 is not given by the sources cited (Ministry pages);
  it is stated as such, not as unresolved. Structural weight, the attic before remodelling, the tombs,
  the bronze and the date debate are listed as related topics.
- **CL-15.** The count of fighting scenes is a related topic, not an open question.
- **CL-16.** The completion year, the hall’s use and the marble block’s purpose are stated as not given
  by the sources cited; dimensions and construction are related topics.
- **CL-04.** The closing caution now opens "A caution on a common claim" and ends "Why the building
  departs from strict geometry is therefore disputed." The note on the sculptures in London ended
  "…and this card takes no position on it"; that clause was removed.

## 2026-12-13 — Foot of the page holds image credits only (CL-11 to CL-16)

Decided by Rick on 2026-12-13. The line at the foot of each primer page now holds only image credits,
headed "Image credits." Every source of fact belongs in the footnotes. CL-01 to CL-10 already carried
image credits alone. The sources taken off the line, and why none was moved into a footnote:

- **CL-11.** "Card research: The Metropolitan Museum of Art, ‘Roman Painting’; Archaeological Park of
  Pompeii." The Park is already cited in the notes (621). The Met essay supports no claim that is not
  footnoted to the Park or to Pompeii Online (622), so it was dropped. The line was also headed
  "Image credits." in place of "Images:".
- **CL-12.** No source was on the line; it was headed "Image credits." in place of "Images:".
- **CL-13.** Smarthistory, "The Arch of Titus" and "The Spoils of Jerusalem Being Brought into Rome".
- **CL-14.** Smarthistory, "The Pantheon"; the Met's Heilbrunn Timeline, "Italian Peninsula, 1–500 A.D."
- **CL-15.** Smarthistory, "Column of Trajan" and "Imperial fora".
- **CL-16.** Smarthistory, "Basilica of Maxentius and Constantine" and "Medieval churches: sources and
  forms".

For CL-13 to CL-16 every factual claim is footnoted to the holding institution, a heritage record,
scholarship or a primary text. Under the standard (§6) museum teaching resources are for pedagogy, not
for the facts of an object, so none of these pages had a claim that needed them.
- Reworded (Dec 14): card 12 (EM-09) Bawit question second sentence now "What evidence can you find in the niche that might help you decide?" Novice questions use plain high-school wording; academic phrasing such as "evidence for one reading" is kept for the next level.
- Reworded (Dec 14): EM-01 Four Tetrarchs Story sentence now "A description of the city written centuries later incorrectly declared that the four were the sons of Constantine the Great." (Rick: clearer at Novice level). "Byzantine" dropped because no card defines it before EM-12 (play card 7). Footnote 5 now gives Berger's eighth- or ninth-century date for the Parastaseis (685, p. 14) and his finding that the statues do not depict Constantine's sons (p. 18).
- Reworded (Dec 14): CL-14 Pantheon now says "In 609 the emperor Phocas, who ruled the Roman Empire from Constantinople, gave it to Pope Boniface IV". "Byzantine" is not defined until EM-12 (EM play card 7). The Ministry account (638) calls Phocas "the Byzantine emperor"; the new wording says the same thing in plain terms.
- Added (Dec 14): "(modern Istanbul)" after the first "Constantinople" on CL-14 Pantheon and on EM-01 Four Tetrarchs, so students can connect it with the later mention of Istanbul.
- Plain wording for terms used before they are taught (Rick, Dec 14, "Go with your changes"): EM-01 "lifelike detail"; EM-04 "long main hall", "long central hall and four side aisles"; EM-11 "pierced plaster screens" (Virdis, 707, describes the screens as stucco pierced with openings); EM-26 picture description "gold halo"; EM-09 "on a throne"; CL-01, CL-02 "a relaxed pose, with the weight on one leg"; CL-03, CL-04, CL-05 "later return to Greek and Roman forms"; CL-04 "the 1700s and 1800s"; CL-07 "metal frame", "dramatic sculpture in the Baroque deck"; CL-08 "main hall of the house", "later Roman and early Christian tomb sculpture"; CL-09 "set of carved scenes", "figures standing for conquered provinces"; CL-10 "storytelling reliefs"; CL-11 "a drawing system for showing depth"; CL-13 "sunken square panels", "simpler tops"; CL-14 "Porch and round hall", "round Roman hall, an enormous cylinder". Kept as ordinary English: patron, manuscript, prow, niche. Apse, vault and frieze await a decision on where each is taught.
- Where three terms are taught (Rick, Dec 14, "Approve both"): Apse is now taught on CL-14 Pantheon (fourth term; the apse detail shows it) and removed from EM-02 San Vitale; CL-14 Coffers definition no longer says "vault". Vault counts as taught on CL-16 (Barrel vault, Groin vault); CL-12 now says "ceiling" for its two earlier uses and "curved end wall of San Vitale" for its one earlier apse. Frieze is now taught on CL-04 Parthenon (fourth term, FREEZ) and removed from CL-15. CL-04 rewritten in plain words: detail caption, Story paragraph 3, Doric order and Pediment definitions, three What to notice points, Why this matters later. The old Story sentence presented the ring of columns as the Ionic feature; the card's own sources (593, 594) give the continuous carved frieze round the cella wall as the Ionic element, and the sentence now says so. Note for the Late Medieval review: LM-06 also defines Apse.
- EM-25 Santa Maria Antiqua (EM play card 13), Dec 14: footnote pass. Date and artist hedged to "probably" (Grafova 739: the aisle cannot be dated precisely; proposals run from the mid-8th to the 9th century). Both detail captions said the eastern bishops stand "to the right of Christ"; they stand at Christ's left (the viewer's right), corrected. Intro: "buried in 847 after an earthquake" restated as a landslide burial per WMF 740. Story rewritten from sources 58, 59, 738-741 (burial and transfer to Santa Maria Nova, excavation 1900-1901, Paul I and Iconoclasm, the twenty-two saints and their grouping, Greek names, Old Testament scenes); 18 footnotes. Iconoclasm added as a third Words to Know term (explained in place on EM-26 and EM-05, first taught here). Old question (row facing forward) described the image; replaced with a question on what the gathering of Roman and eastern saints meant during Iconoclasm. No review link (no real CL compare). creditsOnly set.
- EM-25, Dec 14 (Rick, "Yes, all three"): the saints at Christ's left are now described as coming mostly from the Greek-speaking churches of the eastern Roman Empire, in cities such as Constantinople and Alexandria (Vatican News 742; Grafova 739); "mostly" kept because Grafova calls Erasmus a legendary Italian saint. Inscription replaced as a Words to Know term by Velum (Grafova 739, p. 4), used in the Story. EM-26 and EM-05 Story sentences reworded without "Iconoclasm" and "Iconoclast", now taught on EM-25; footnote anchors updated to match.
- EM-25, Dec 14 (Rick, "Use your wording"): question reworded so the audience of the message is left open; "officially" rests on the Santa Maria Antiqua project (59): the council of 754 made iconoclasm official church teaching under Constantine V.
- EM-29 Müstair Flight into Egypt (EM play card 14), Dec 14: footnote pass. Intro said the fresco "fills a wall"; it is one of an original 82 framed scenes (GSK 743), corrected. Date changed from "about 800" to "probably about 785-800" (GSK 743: probably 785-795; UNESCO 70: about 800 or first half of the 9th century). "North wall of the nave" kept as north wall (Art Resource record 745). Technique rewritten from GSK 743 (red underdrawing, fresco, then a secco lime paints) in place of an unverified claim credited to source 71, which could not be opened; 71 and 171 dropped from the card. Fresco dropped from Words to Know (taught on CL-11); Cycle added. Old question ("what did the painter want you to notice first") was a preference question; replaced with one on the extra traveler, whom Matthew does not name (Pseudo-Matthew 746, 747). Alt text now says Mary is seated on the animal. creditsOnly set. Later repeats to raise: Carolingian is also defined on EM-27 and EM-14; Fresco on LM-20 and RE-08.

## 2026-12-14 — Footnotes numbered in reading order (all cards and the Classical Primer)

Rick (Dec 14): "We need to change this to reading order throughout all the cards."

- Footnote numbers are now assigned by where each marker falls on the page, not by the order of the entries in content/cards.js or a primer page's PRIMER_FOOTNOTES list. The first marker in the Story is 1, later markers follow in page order, notes whose anchor text is not found come next, and notes with no anchor (the closing scope note) come last.
- The footnote list is reordered to match, and each note's back link returns to its own marker.
- Done in app.js (placeFootnoteMarkers) and public/classical/primer-footnotes.js. No card data was reordered, and no source numbers changed; the Sources page "Cited on" links are unaffected.
- Checked in a scripted browser: EM play-order cards 1 to 14 and NR-23, and the 21 Classical Primer pages. Numbers run 1, 2, 3 down every page. Seven cards were renumbered by this change (EM-02, EM-26, EM-05, EM-13, EM-09, EM-25, EM-29); the rest already matched. Previews published before this change show the old numbering.
- Writers can now list footnotes in any order in the data; check_primer_footnotes.cjs still asks primer notes to be listed in page order, which keeps the source files tidy.

## 2026-12-14 — EM card 15 (EM-19), Roselle cup with an emperor in a quadriga: footnote pass

- Source 45 pointed to Room 12, Showcase A of the Grosseto museum, which does not list this cup (its only African-type piece there is an imitation cup of 330–400). The cup is item 8 of Room 12, Showcase B. Entry 45 corrected in place (same number; it is cited only by EM-19).
- Story rewritten for the Novice level: the old text described what the student can see (red surface, raised design) and drew an unsupported comparison with the Arch of Constantine. New Story: date and North African (Tunisian) production, export across the Mediterranean, how appliqués were made and repeated from moulds, the range of subjects, the find at the Roselle forum, and the later history of Roselle (Etruscan city, Roman conquest per Livy, bishop's seat in the 400s, see moved to Grosseto 1138). 12 notes plus a scope note.
- The cup's own measurements were not found; the scale panel gives the measured size of the comparable Boston bowl (source 46) instead, and the scope note says so.
- The museum describes the cup's decoration as "relief decoration"; the appliqué technique is documented for the class (Thiery and others 2023) and for a catalogued comparable bowl (MFA 1981.658), not for this cup individually.
- Words to Know: Relief dropped (taught on CL-10, CL-13, CL-15); Appliqué added (ap-lee-KAY, French). Slip definition now names African Red Slip ware.
- Intro no longer describes the image; alt text "dish" corrected to "cup" to match the museum record; alt "low relief" and clue "ribs" reworded (terms taught later in play order).
- New question with a review link to the Arch of Titus (CL-13), a real compare: the same subject, an emperor in a four-horse chariot, on a fixed stone monument and on a portable, repeatable cup.
- Sources added: 750 Thiery and others 2023; 751 Möller and others 2025; 752 Ministero della Cultura, Area archeologica di Roselle; 753 MFA Boston 1981.658. Tried and unreachable: Mackensen and Schneider 2002 (JRA, publisher page refused), Panella and Bonifay (HAL, bot protection), Reichert publisher page.
- creditsOnly set.

## 2026-12-14 — EM card 14 (EM-29) question replaced

- Rick (Dec 14): the question about the man carrying the bundle needed knowledge of the Bible story that the Story does not explain. Replaced with a production-process question: "Some of the top layers of paint on these scenes came away, but the red sketch and the first colors remain. What does that tell you about how the painters worked?"
- Checked against the card's sources: GSK art guide (743) gives the order of work as red underdrawing, colors laid in fresco, then covering colors, modeling and highlights a secco; Lazzarini, Cavallo and Cassitti (744, p. 408) report that uncovering the paintings caused the loss of the uppermost paint layers. "The first colors" matches the Story's own wording ("laid in the colors as fresco. Then they added the top colors").
- Two rules added to DESIGN_RULES.md: religious background only when the Story explains it as history; look for a production-process question before dropping a question.

## 2026-12-14 — “Not seen” taken off the Sources page and out of the footnotes

Decided by Rick on 2026-12-14: the reader is not told which works were not opened, because that
describes how the cards were built and checked. The citation stays when the work is confirmed to exist
and the source it came through is named (“Cited in the Perseus record (no. 602)”). No source number
and no date, name or finding changed. `STORY_AND_FOOTNOTE_STANDARD.md` now says the same.

- Sources page, 21 entries reworded: 576, 577, 578, 579, 604, 611, 612, 619, 623, 634, 637, 641, 644,
  646, 649, 650, 656, 657, 700, 706, 732.
- Footnotes reworded on EM-01, EM-04, EM-05, EM-10, EM-11, EM-13, EM-25, EM-26, EM-29, EM-30 and NR-23,
  and the explanation of “Not seen” removed from the line above the notes on every card that had it.
- NR-23: sentences about an earlier error on the card and about works not consulted were removed; the
  two closing notes now read as “Further reading” and “The other version”.
- CL-06: the sentence about the card’s earlier date for the invention of red-figure was removed. (The
  card once gave 515; the notes give about 530–525.)

Works not opened, kept here for the record: 576 Ebert; 577 Schumann; 578 Courthion; 579 Chu;
604 Beazley; 611 Flower; 612 Polybius (printed edition); 619 Billows; 623 Maiuri; 634 Fine; 637 Josephus
(Greek text); 641 Marder and Wilson Jones; 644 Terenzio; 646 Lancaster; 649 (text of CIL VI 960);
650 Galinier (print edition) and Coarelli 1994; 656 Bosman and others (publisher’s excerpt only);
657 De Angeli; 700 Duchesne’s Liber Pontificalis; 706 Barclay Lloyd (notes and summary only);
732 Chatzidakis and Walters (published summary only). In footnotes only: Verzone; Parastaseis;
Weitzmann 1976; Muscolino and others 2002; Krautheimer; Westall 2015; Cameron 2002; Malbon 1990;
Oakeshott 1967; Cannon; Muñoz 1938; Mazal; Maskarinec; Emmenegger; Wey, Le Biez de Serine; the Binant
sale catalogue; and the four works listed as further reading on NR-23 (Nochlin 1971, Clark, Fried, Schapiro).

Looked up in Open Library and Crossref on 2026-12-14 and found: 576, 579, 604, 611, 619, 623, 634, 641,
646, 656, 706, 732, Weitzmann, Malbon, Oakeshott, Muñoz, Westall, Cameron. Looked up and not found there:
577, 578 and 644, which rest on the Dresden record (420), Nochlin (413) and Winter (643). The others were
not looked up.

## 2026-12-14 — Primer footnotes no longer refer to the card

Decided by Rick on 2026-12-14: a footnote is about the work and never mentions the card. Wording such as
“This card does not assert…” was replaced with a plain statement about the work on CL-04, CL-05, CL-08,
CL-10 and CL-11. On CL-02, CL-03, CL-04, CL-05 and CL-13, “on this card” used to point to a picture became
“shown here”, “the main image” or similar. Two such mentions on NR-23 were reworded the same way. No date, attribution or source number changed.

- **CL-04, corrected.** The note called Iktinos and Kallikrates “the Latinised spellings used throughout
  this deck”. They are the Greek forms; Ictinus and Callicrates, the spellings in the card’s text, are the
  Latinised ones. The note now says so.

## 2026-12-14 — No self-reference in notes or text, every level

Decided by Rick on 2026-12-14: notes meet the standard of a professionally published book or paper, which
never describes itself. This replaces the 2026-12-13 wording “The sources cited here do not give…”. The
rule is in `STORY_AND_FOOTNOTE_STANDARD.md`, section 7.

- The line above the notes now reads only “Numbers in parentheses are entries on the Sources page.”
- Real disagreements are stated directly (“Accounts differ on…”, “scholars divide between…”).
- NR-23: phrases about the translation, the figure followed and the notes themselves were removed, and
  the closing note is now a plain “Further reading” list.
- Main text: CL-04 (“The building is the container…”), CL-21 (“Both pictures are watercolour copies…”)
  and the Olympia card (“This detail shows only Olympia’s head”).

Gaps in the sources consulted, taken out of the notes and kept here. These are not known to be unknown;
they were simply not found in the works used: EM-01 height of the figures; EM-02 measurements of the apse;
EM-04 who drew the reconstruction printed in 1901; EM-05 how the icon came to Sinai; EM-10 when Bassus
became a Christian; EM-11 whether today’s window screens are the ones Muñoz found, and the height of the
nave; EM-12 height of the dome, and the number and names of the roundels; EM-13 identity of the woman in
yellow beside Jacob; EM-19 the cup’s measurements, exact findspot and workshop; EM-25 measurements of the
wall; EM-26 where the icon was made; EM-29 size of the scene; EM-30 the building’s measurements; NR-23
ownership of the painting from 1849 to 1904; CL-14 cause of the damage of 80 and 110; CL-16 year of
completion, use of the hall, purpose of the marble block, and whether any church was modelled on it; CL-17
why the general’s face was left unfinished; CL-21 name of the woman in the Cubicle of the Veiled Woman.

## 2026-12-14 — EM card 16 (EM-18), Spong Man: footnote pass

- Date: the card gave "about 450–550". The holding museum's record (NWHCM : 1994.192.1, source 754) says "?6th century AD" (500–599); Current Archaeology (44, 2018) dates it early/mid-5th century, following the revised cemetery chronology of Hills and Lucy 2013 (756), which places Spong Hill largely in the 5th century. Tombstone now "400s or 500s C.E."; the Story states that accounts differ and why.
- Intro claimed Norwich Castle calls it "the only three-dimensional human figure of its period found in England". The museum's gallery page (43) now says "the earliest known three-dimensional depiction of an Anglo-Saxon person"; Current Archaeology says very few such figures are known. Corrected.
- Find year 1979 removed from intro and imageNote: the only trace of it found was a reader's comment on a British Library blog. The Norfolk HER (755) records the find in a rabbit burrow during the 1972–84 excavations; Hills published it in Antiquity 54 (1980), known here through the HER's source list (not opened).
- Source 169 (Teaching History 100) now resolves to an unrelated gambling/streaming site. Its url was removed from the Sources entry and 169 dropped from EM-18's sourceNums (cited nowhere else).
- Source 44 given its author and issue (Carly Hilts, Current Archaeology 346, 2018).
- Hills and Lucy 2013 (756) known from the Cambridge repository record and summary only; the book was not opened.
- Old Story described the pose and invited open speculation; replaced with history (cemetery, excavation, find, publication, date question, rarity, German parallels, nickname). Alt text: "bald" head corrected to a possible flat cap, per the museum record. Tombstone artist "Anglo-Saxon potter" changed to "potter in eastern England" (the term is taught on EM-23; the Story explains it in place).
- Words to Know: Incised dropped (taught on EM-01); Burnished added (in the museum record).
- New production-process question (Rick's 2026-12-14 rule). No review link: no earlier Primer card offers a real compare.
- Gap in the sources consulted (not stated on the card): which dimension the museum's 143 mm measures.

## 2026-12-14 — EM-19 scale panel: self-reference removed

- The object-notes panel still read "The sources cited here do not give the size of this cup." Removed under Rick's no-self-reference rule (2026-12-14); the gap is already recorded above. EM-02's panel has the same phrase ("The sources cited here do not give its measurements"); left for Rick, since card 8 is on hold.

## 2026-12-14 — Standards document: two rules restored

- 4644d6a's STORY_AND_FOOTNOTE_STANDARD.md lacked two of Rick's rules, which had never reached the batch. Restored on Rick's word (2026-12-14), brought up to date: the Novice Be An Art Historian paragraph (one question, one review link only for a real compare, no preference questions, religious background only when the Story explains it, production-process questions before dropping a question, observations box always kept) and the image-credits-only rule (`creditsOnly`, with `sourceNums` keeping every linked source). Check 5 in the checklist now reads `sourceNums`.

## 2026-12-14 — EM card 17 (EM-20), Sutton Hoo purse lid: footnote pass

- Date: tombstone "early 7th century" kept as "early 600s C.E." The intro and map caption said "around 625"; the British Museum (758) dates the coins' deposit after about 610 and before about 635, so both now say "early 600s". Accounts of the coins' own dates differ (Current Archaeology, 761: 575–625); stated in the notes.
- Clue "Man between beasts" said the scene is found "across many cultures from ancient Mesopotamia to early medieval Europe". No source found in the works used; removed. The documented parallel (the Torslunda die, 761) is in the Story instead.
- Intro "mirrored exactly" reduced to "set as a mirrored pair". "Precisely cut" dropped.
- Alt text: "interlaced animals" rewritten in plain words (Interlace is taught on EM-06); "fine gold patterns" on the hexagonal mounts corrected to small red cells (BM record, 48: geometric garnet pattern).
- Old Story had no sources for the purse being worn from a belt; now sourced (757), with the lost whalebone lid, the coins, the burial date, the absent body, the Rædwald question, Hicks's falcon and the museum's statement that the images cannot be interpreted.
- Words to Know: Inlay dropped (ordinary English, explained by Cloisonné); Facture (a later push, source 240) removed from EM-20 — it is taught on the MO vocabulary card VOC-MO-1, where 240 stays cited; Millefiori added (BM record lists millefiori; visible in the border and on the birds).
- creditsOnly set; sources 757–762 added.
- Hicks 1986 (762) known from the Cambridge Core abstract and notes page; the full article was not opened. The quotation in the note is from her n. 59. The British Museum's "Death and memory" page (760) was read from a stored copy.
- Question replaced with a production/reconstruction question under Rick's 2026-12-14 rule. No review link: no Primer card offers a real compare.
- Gaps in the sources consulted (not stated on the card): who first arranged the plaques on the modern backing, and on what evidence; where the garnets came from.

## 2026-12-14 — EM card 18 (EM-22), Oseberg ship: footnote pass

- Length: imageNote said "about 21 m (70 ft)", the object notes 21.5 m. Both now 21.5 m (71 ft), per the Museum of Cultural History (177); Store norske leksikon (763) gives about 22 m by 5.10 m.
- Intro said the ship was buried "under a mound of clay and stone". Per 763, the ship was dug halfway into blue clay, filled with stone and covered by a turf mound; corrected in the Story, intro now just "a mound".
- imageNote said the view "looks along the ship from its prow"; the photograph shows the ship from the side of the prow. Corrected; it was taken in the former hall.
- Location: holder named as the University of Oslo's Museum of the Viking Age. The ship moved into the new building on September 10, 2025 (765); the museum opens in 2027 (177).
- Not visible on the card and now in the Story: the serpent's head on the prow is a copy (177).
- Accounts differ, stated in the notes: older woman's age (763: about 80; National Geographic 54: about 70); date of the robbery (177: about 970; 763: spades dated shortly after 953); share of original timber (764: almost 95 percent survived; 765: about 90 percent original).
- Words to Know: Prow and Hull dropped as ordinary English (Rick, 2026-12-14: prow stays ordinary English); Dendrochronology and Grave goods added, both used in the Story. Clinker-built kept, defined from UNESCO (766).
- Question replaced with a production/evidence question (Rick's 2026-12-14 rule). No review link: CL-07's prow is no real compare.
- Bonde and Christensen 1993 (Antiquity 67: 575–583) known from the Cambridge Core abstract only; the dates 820 and 834 are taken from 763 and 177.
- Sources 763–766 added; creditsOnly set.
- Gaps in the sources consulted (not stated on the card): which carved object the detail photograph shows; who rebuilt the ship and in which years.

## 2026-12-14 — EM card 19 (EM-06), Lindisfarne Gospels, Matthew incipit: footnote pass

- Date: "about 700" is the British Library's date (catalogue 32: 695–705). Michelle Brown (2011) argues for 715–20 (known through Graham's review, 768; Brown's book not opened). Tombstone now "about 700–720 C.E."; intro and map caption "about 700 C.E. or a little later"; the Story states that accounts differ.
- Intro said Eadfrith was "working to honor God and Saint Cuthbert". That wording rests on Aldred's tenth-century colophon, written some 250 years later; moved into the Story with its source (767) and date.
- Words to Know: Manuscript dropped (taught on EM-13, card 11); Incipit added (BL catalogue names f. 27r Matthew's incipit page). Illuminated and Interlace kept; both used on the card.
- imageNote gave the height only; it now names the folio, and the full leaf size (365 × 275 mm, BL catalogue) is in the object notes.
- Old Story said only that the BL "identifies it as one of the manuscript's decorated opening pages"; replaced with history (colophon, gloss, scribe, date question, drafting on the backs of leaves, unfinished state, provenance).
- Relic, Old English and scribe explained in place (Relic is taught on LM-31).
- Question replaced with a production-process question (Rick's 2026-12-14 rule). No review link.
- Sources 767–768 added; creditsOnly set.
- Gaps in the sources consulted (not stated on the card): the pigments used (a Raman study by Brown and Clark exists but was not reached); which page is the fifth incipit.

## 2026-12-14 — Library search additions to approved EM cards 6 and 7 (Rick: "Do both")

- EM-12 (card 7), note on the second dedication: added Lethaby and Swainson 1894 (source 769), pp. 29 and 34, checked against the page images of the Internet Archive scan (Harvard copy). They give Eutychius, the thirty-sixth year of Justinian and 24 December (citing the Paschal Chronicle and Zonaras), and judge Paul the Silentiary's poem to have been recited at the rededication of 24 December 563. The 562-or-563 disagreement stays open on the card. Their book is from 1894; used only for the dedication and the poem's occasion.
- EM-30 (card 6), note on the burial: added Agnellus, chapter 42, from the Holder-Egger edition already cited (source 722; p. 307), and added 722 to the card's sources. Ghigi, Il mausoleo di Galla Placidia in Ravenna (1910; Getty Research Institute scan), where the quotation was first found, is not cited: his text differs from the 1878 edition in wording ("S. Nazaria", "ajunt", "qui erunt aerei, et qui nunc lapidei esse videntur"), and he is outdated on the building's date (440) and on the burial. Source 722's citation now lists chapter 42.
- Search limits for the record: the Getty Research Portal's search could not be reached; HathiTrust full-text search is closed to automated readers; modern books on the Internet Archive are borrow-only; the page reader takes only the first 120,000 characters of a scan's text.

## 2026-12-14 — Library search additions to approved Classical cards (Rick: "Add your recommended additions or revisions")

All from Internet Archive scans; every quotation checked against the printed page image. Sources 770–774 added.

- CL-02, note on the ancient description: added Quintilian, Institutio oratoria 2.13.10 (Jones numbers it ii.13.8), Latin and Jones's translation, from Jones 1895 (772), p. 69. Scope note now says the attribution rests on ancient writers, chiefly Lucian, since Quintilian also names Myron.
- CL-03, note on the Kanon: the note cited no source. Added Galen, De placitis Hippocratis et Platonis 5, and Philon, Belopoeica 4.2 (Jones's numbering), from Jones 1895 (772), pp. 128–129. Modern numbering of the Philon passage not checked.
- CL-04, note 1: added Plutarch, Pericles 13, from Jones 1895 (772), pp. 73–74.
- CL-08, note on Polybius: added Pliny, Naturalis historia 35.6, Bostock and Riley vol. 6, 1857 (774), p. 225. The 1857 translation's "each in its separate niche" is left out of the quotation by ellipsis; the card follows the modern reading, cupboards (613). Pliny's Latin not read.
- CL-10: new first note on the Senate's vote, from Res gestae 12 in Diehl's 1908 edition (770), p. 14; the Latin there is largely restored from the Greek. The Res gestae gives no day; 4 July is from 620. Gap: the consecration date, 30 January 9 B.C.E., in the Story and tombstone still has no source on the card (Ovid, Fasti 1.709–722 and the Roman calendars are the usual sources; not yet read). "Three years of campaigning" is also not in the Res gestae.
- CL-19, note on Vitruvius: the note rested only on the Acropolis Museum's summary. Now quotes Vitruvius 1.1.5 in Morgan's 1914 translation (771), pp. 6–7. The story is commonly treated as an aetiology rather than history; the Story already gives it as Vitruvius's account.
- CL-20, note on Pliny: the note rested only on the Ministry's summary. Now quotes Pliny, Naturalis historia 15.136–137, Bostock and Riley vol. 3, 1855 (773), p. 336. The translation says "eight miles from the City"; the card's note 1 has the Ministry's "ninth mile". Both can be true (the ninth milestone lies past the eighth mile), but Pliny's Latin was not read, so the distance is not quoted.
- Not added: Sellers's 1896 suggestion (Jex-Blake and Sellers, The Elder Pliny's Chapters on the History of Art, p. 147) that the garden room shows the style of the painter Studius. Rick chose to leave it out.
- Nothing found for CL-05, 06, 07, 09, 11, 12, 13, 14, 15, 16, 17, 18 and 21. CL-01 has no footnotes.

## 2026-12-14 — CL-10 dedication date (Rick: "Approve CL-10")

- Closes the gap logged above for CL-10. New note on "dedicated on 30 January 9 B.C.E." quotes Ovid, Fasti 1.709–710, in Riley's 1851 translation (775), p. 44; Ovid gives the day, not the year. The year rests on Platner and Ashby 1929 (776), pp. 30–31, who cite the calendars of Caere, Praeneste and Verulae, the Arval Acts and Ovid. The calendars themselves were not read. The book's addendum to this entry (p. 602) concerns Horace only.
- Story and image credits: "consecrated" changed to "dedicated", the term the calendars use for 30 January. "Consecrated" stays in note 1, where it renders the Res gestae's consacrari for the Senate's decree.
- Note 1: 4 July 13 B.C.E. now also cites the Fasti Amiternini as given by Platner and Ashby (776), p. 30, alongside 620.
- "Three years of campaigning" remains without a source on the card.

## 2026-12-15 — EM card 20 (EM-07), Bewcastle Cross: footnote pass

- Date: tombstone "late 7th or early 8th century" now "early 700s C.E.", following Historic England (777, early eighth century) and the Text and Image record (780, first half of the eighth century, after Bailey and Cramp 1988). The older date of 670 and Cook's case for the early 1100s are given in the date footnote as history of the question (779, p. 3, checked against the page image).
- Intro said each of the four faces carries vine scroll, interlace and figures. Per Historic England, only the west face has figures, and it has no vine scroll. Corrected. "Has stood … for about 1,300 years" reduced: nothing found shows the cross has always stood on this spot.
- Origin text said the cross "was carved for the churchyard". Not documented; now says only where it stands.
- imageNote now names the south face (the sundial is visible, and the photograph's file name says south). Detail caption names the lowest panel of the west face.
- Old Story described the panels; replaced with history (Northumbria and the border with the Britons, the fort, the possible monastery, the sundial, the west-face figures and runes, the first record, the lost head, the date question).
- Words to Know: Interlace dropped (taught on EM-06, card 19); Gnomon added (Historic England). "Runes" is taught on EM-23, the next card, so it is explained in place in the Story. "Anglo-Saxon" (taught on EM-23) is kept out of the card text.
- Question replaced with a production question about the sundial (Rick's 2026-12-14 rule). No review link: no earlier Primer card offers a real compare.
- Sources 777–781 added; creditsOnly set.
- Not opened: Bailey and Cramp, Corpus of Anglo-Saxon Stone Sculpture vol. 2 (1988), known through Hepple (778, n. 44) and the Text and Image record (780). The Corpus website now redirects to an unfamiliar domain and was not followed. Hepple's article was read as text without printed page numbers, so note 44 is cited by number; the volume year is taken from the article's statement that 1999 marked the 400th anniversary of Camden's and Cotton's tour. Cook's printing year [1913] is from the preface date, not seen on the title page. Cramp 2011 is a two-page excerpt; no page numbers are given in the note.
- Historic England calls the uppermost west-face figure St John the Evangelist; the Oxford course pack and the Text and Image record describe a figure with a lamb (John the Baptist). Stated in the scope note as a difference between accounts.
- Gaps in the sources consulted (not stated on the card): the readings of the shorter inscriptions; whether the cross was carved where it stands; the date of Lord William Howard's stone.
- Plain wording (Rick, 2026-12-15: no "reading" or similar academic phrasing in Novice Story text). The Alcfrith sentences now read "Some scholars think they name Alcfrith… If they are right, the cross was set up in his memory, but no one can be sure." "Usually identified as" became "most experts think he is". Rule added to the standard, section 3. Approved Story blocks that use "read as" in this sense were listed for Rick and left unchanged: EM-30 (card 6), EM-26 (card 9), EM-09 (card 12), CL-21; CL-09, CL-11 and CL-13 use "reads as" for how a design looks.
- Story shortened (Rick, 2026-12-15: the Story "got into the weeds with the provenance" for a 9th to 11th grade student). It now has three short paragraphs: where and when the cross was set up and why it matters, the sundial, and the west-face figures and runes. Nothing was cut from the record: the first written record (Bainbrigg, Camden), the Cotton stone and the lost head are in the footnote on "The cross head is lost" (material panel); the 670 date and Cook's 1100s argument are in the date footnote; Alcfrith and Cyniburh stay in the runes footnote; the falconer description and Christ over the beasts stay in the figures footnote. Story subhead changed to "What makes this cross special?". Rule added to the standard, section 3.
- Question shortened at Rick's request (2026-12-15): "The carvers cut a sundial into the south face of the cross. What would they have needed to decide about the cross before they carved the block?"

## 2026-12-15 — EM card 21 (EM-23), Franks Casket: footnote pass

- Origin: "was carved in the Anglo-Saxon kingdom of Northumbria" reduced to "probably carved in Northumbria". The British Museum (55) calls a Northumbrian origin probable, not certain. Intro now says the same.
- Intro and imageNote: "three kings" replaced by "the Magi" (the museum's label is 'mægi'); "the riddle itself is about the whale" now "its answer is the whale", following the museum's description and Karkov's translation (782).
- Scale panel said the box was "intended to be examined at close range". Not documented; replaced by the museum's measurements. Robinson (783) gives a larger height (13 cm), probably with the lid; noted in the footnote.
- Setting panel now records that the right end panel is a replica and the original is in the Bargello, Florence (55).
- Material panel: the riddle sentence (repeated in the Story) replaced by the museum's note on scars from lost metal fittings.
- Story rewritten short and plain for Novice students (Rick's 2026-12-15 rules): the scenes on the sides, the two front stories, the whale riddle, and one sentence on the sewing box at Auzon. Ownership history (Mathieu, the Paris sale, Franks, the 1867 gift, Barrois) and the dating evidence are in the footnotes, kept complete.
- Words to Know: Low relief dropped (Relief and low relief are taught on CL-10 and CL-13). Magi added, because the front scene and the Story depend on it and no earlier card defines it. Runes definition no longer claims the letters were "designed" for carving (not documented in the sources consulted). Anglo-Saxon definition no longer says Anglo-Saxon artists "often blended" traditions, which would answer the question for the student.
- Question kept: it needs no Bible knowledge beyond what the Story and Words to Know explain, and it has no one-line answer. No review link added.
- Sources 782–784 added; creditsOnly set.
- Not opened: Webster, The Franks Casket (British Museum, 2012), and Wood 1990 (known through the museum record); Napier 1900. Karkov was read as the accepted manuscript on White Rose Research Online, so no page numbers are given. Robinson's entry is undated on the site.
- Accounts differ (stated in footnotes): the Paris seller, a dealer (55) or the collector Jean-Baptiste Barrois (782); the height (55, 783); the translation of the verse (782, 783, 784).

## 2026-12-15 — EM card 22 (EM-15), Ardagh Chalice (copy): footnote pass

- Date: "about 750" now "700s", following the National Museum of Ireland (34, eighth century). The Met's "ca. 750" (35) and the older debate recorded by Coffey (786, p. 39: Dunraven, Stokes, Allen) are in the date footnote.
- Intro: "one of the finest surviving examples" and "the design balances rich decoration against smooth, undecorated metal" removed (not documented in the sources consulted; the second also answered the old question).
- Clues: the plain-silver clue no longer calls the plain areas "a deliberate design contrast" (an interpretation). Studs are described as glass and enamel (34, 787).
- Detail photo licence link corrected from CC BY-SA 4.0 to CC0, matching the main photo and the Met's open-access release.
- Origin text names the findspot, Reerasta, near Ardagh (785, 786).
- Story rewritten short and plain for Novice students (Rick's 2026-12-15 rules): what the picture shows (a copy) and where the original is; one short paragraph on the 1868 find; the 354 pieces and the decoration. Ownership in the 1870s (Hansard, 788) and the dating debate are in the footnotes.
- Question replaced with a production question on the 354 pieces (Rick's 2026-12-14 rule). The old question about plain and decorated areas could be answered in one line. The MO-deck review question on Dresser still works, because the plain-silver clue is unchanged.
- Sources 785–788 added; Britannica (36) no longer cited on this card; creditsOnly set.
- Not opened: Organ, "Examination of the Ardagh Chalice — A Case History" (1973), whose scan on the Smithsonian repository has no readable text; the Met's 1977 catalogue Treasures of Early Irish Art (download blocked). Coffey 1909 was read as OCR text; page numbers are taken from the running headers.
- Accounts differ (stated in footnotes): the finder, a boy (785) or a young man (34).
- Gaps (not stated on the card): who made the Met copy and how; when and how the original entered the national collection.
- EM card 21 revision (Rick, 2026-12-15): the dating evidence from the first footnote (the Old English of the inscriptions in a northern dialect of the early eighth century, and the shapes of the runes) moved into the Story as one plain sentence. Its footnote (55, 784, 782) now sits on that sentence.
- EM card 22 revision (Rick, 2026-12-15: the Story read at a 7th or 8th grade level because of its sentence construction). Sentences combined and connected with subordinate clauses and transitions; same facts and footnotes. Rule added to the standard, section 3.

## 2026-12-15 — EM card 23 (EM-16), Book of Kells, Chi Rho page: footnote pass

- Image descriptions: "purple and gold bands" and "red and gold bands" now read "yellow". The yellow on the page is orpiment, a mineral pigment (37, 790, 791).
- Clue: the monogram fills most of the page, not "the entire page".
- Artist and photo credit: "unknown Irish or Scottish monks" now "unknown monks of Iona or Kells", which states where they worked without guessing their origins.
- Origin text now adds "or partly at each", following Trinity College Dublin (37).
- Scale panel: the page size is the library's present measurement (37); 340 leaves, four volumes since 1953. Setting panel adds when the book came to Trinity (37).
- Material panel: the general sentence on "intricate patterns" replaced by the pigments identified by Raman analysis (790) and described by Moss (791). Lapis lazuli, once assumed, is noted in the footnote as probably not used (37).
- Story rewritten short and plain for Novice students (Rick's 2026-12-15 rules): the name of Christ turned into a picture; the hidden animals and figures; the uncertain place of origin, the move to Kells and the theft. The old Story said only that the place of origin "remains debated" and that the decoration "invites readers to look closely" (an opinion). Title changed to "A Name Turned Into a Picture".
- Question replaced with a production question on the pin-prick grids found beneath complex pages (791), following Rick's 2026-12-14 rule. The old question asked why the makers hid figures; its answer is a guess rather than evidence.
- Words to Know kept (Monogram, Insular, Scriptorium); none is defined on an earlier card. Flag for later: EM-33 defines Scriptorium again later in the deck.
- Sources 789–794 added; Britannica (39) no longer cited on this card; creditsOnly set.
- Accounts differ (stated in footnotes): the year of the theft (1006 in 37; the annals' entry "1006 alias 1007" in 792); whether the cats watch the mice (38) or have caught them (793); whether the animals are mice, rats or kittens (789).
- Not opened: Meehan, The Book of Kells (Thames & Hudson, 2012); the facsimile commentary volume (Fox, 1990). Lewis (789) was read from the publisher's abstract and visible notes; the full article is behind a paywall, so no page numbers are given beyond the article range. The identification of the stolen "Great Gospel of Colum Cille" with the Book of Kells rests on Lewis (789) and Trinity (37).

## 2026-12-15 — EM card 24 (EM-24), Dome of the Rock: footnote pass

- Words to Know: Mosaic dropped (defined on CL-12); Sheathed dropped (everyday English). Caliph and Ambulatory added, because the Story uses both and no earlier card defines them. Octagonal kept. Flag for later: LM-03 defines Mosaic again.
- Clue: "sheathed" now "covered" in the dome clue. Second instruction step brought into line with the other cards ("Choose two.").
- imageNote reworded in plain sentences; the tile dates are unchanged and now footnoted (57, 180).
- Scale panel said only that a shrine surrounds a rock; it now gives the dome's width (56). Material panel said that the interior mosaics "preserve earlier decorative traditions" (vague); it now gives the tile history (57, 180) and the 1990s regilding (180).
- Story rewritten short and plain for Novice students (Rick's 2026-12-15 rules): the rock and the plan; the borrowing from Byzantine Christian buildings after the conquest of 637; the mosaics; the inscription and al-Ma'mun's substitution of his own name. Dating and interpretation debates are in the footnotes.
- Question replaced. The old question (why no people or animals) needs religious knowledge that the Story does not give (Rick's 2026-12-14 rule). The new question, revised at Rick's request (2026-12-15) to include a review link to the Pantheon (CL-14), compares the two domes over round central spaces and asks why a Muslim ruler chose this Roman and Byzantine way of building, which the Story sets up without answering.
- Sources 795–797 added; the SUNY/Lumen chapter (170), which repeats the Smarthistory text, is no longer cited on this card; the separate sourceNums.push(180) line folded into the card; creditsOnly set.
- Accounts differ (stated in footnotes): when work began (180; 56; 795); the meaning of the crowns and jewels (795); the dome covering (180; 56).
- Not opened: Grabar, The Shape of the Holy (1996); Milwright, The Dome of the Rock and its Umayyad Mosaic Inscriptions (2016); Kessler 1970 beyond its first page (paywalled). Grabar's chapter was read in the Internet Medieval Sourcebook reproduction, which gives the book's page range but not the edition year.

### EM card 24 (EM-24) revision, 2026-12-15

- At Rick's request, Words to Know now teaches Martyria (Christian shrines raised over holy places; singular martyrium) in place of Octagonal. The Story's second paragraph now says the building "follows the plan of martyria, the Christian shrines raised over holy places." The footnote on that sentence (Grabar, source 795; The Metropolitan Museum of Art, source 180) is unchanged apart from its anchor.
- The Story still describes the building as eight-sided in plain words. EM-27 (Aachen) uses "octagonal" in its notes panel as an ordinary English word.

### EM card 25 (EM-21, Great Mosque of Córdoba, Puerta de San Esteban), 2026-12-15

- Date line: "doorway remodeled 855 C.E." replaced with "inscription of 855–856 C.E." The inscription, as reported by Caskey, Cohen and Safran (798), records that Muhammad I ordered the restoration of the mosque in 855/6; it does not by itself show that the doorway was remodeled. Fernández-Puertas (799) treats the gate as part of the mosque of 785, while Caskey, Cohen and Safran date the gate to 855/56; the question is footnoted and listed as unresolved. Intro reworded to match.
- Founding date kept as "about 785"; sources give 784/5, 785 and 786 (footnoted).
- Horseshoe arch definition: the unsourced claim that it is "a signature form of Islamic architecture in Spain" removed; the definition now describes the shape only.
- "Emir" removed from the intro and Story at Novice level (no card teaches it); footnote quotations keep it.
- Story rewritten in three short paragraphs: Abd al-Rahman I's escape and the founding; reused columns and the two-level striped arches; the doorway, its carved stone voussoirs and the 855/856 inscription. Notes panel given a scale fact (some 600 columns), the 1236 change to a cathedral, and the materials of the arch. Twelve footnotes plus scope note.
- Be An Art Historian: production question with a review link to the Roman Basilica (CL-16), contrasting giant vaults on thick walls with a hall of reused columns and two levels of arches. Revised the same day to a single question at Rick's request (no two-part questions at Novice level): "What might the builders at Córdoba have gained by holding up their roof this way instead?"
- Sources added: 798–802. Source 52 (Fernández-Puertas 2008, on the proportions of this doorway) stays on the card's source list; its repository blocked automated access during this pass, so no footnote quotes it.

### Two-part questions made single (Rick, 2026-12-15)

- EM card 7 (EM-12, Hagia Sophia): "What did Hagia Sophia’s builders gain, and what did they risk, with their dome?" now reads "What did Hagia Sophia’s builders risk by resting their dome on four arches over a square, rather than on a solid round wall like the Pantheon’s?" Review link to CL-14 kept.
- EM card 7 (EM-12), same day, at Rick's request ("gets into the weeds too much"): the Story's last two paragraphs (the fall and rebuilding of the dome; the later history as mosque, museum and mosque again) are summarized. Dates (558, 562, 989, 1346, 1453, 1934), the names Isidore the Younger, Mehmed II and Kazasker Mustafa İzzet Efendi, and the note that the two roundels in the photograph name Ali and Husayn now sit in the footnotes; the dedication note was merged into the rebuilding note and the calligrapher note into the roundel note (15 notes, was 17).
- CL-12 (Alexander Mosaic), first What to notice question: "When does the mosaic look like a painting, and when can you see the separate pieces?" now reads "How close do you need to get before the mosaic stops looking like a painting?"

### EM card 26 (EM-28, Santa María del Naranco), 2026-12-15

- Intro: "It became a church only centuries later" now reads "It became a church only later." Sources disagree on the date of the change (UNESCO, 181: 905–1065; Mele, 803: within the ninth century; Centro de Interpretación, 67: at least from the early twelfth century); footnoted and listed as unresolved. "The upper floor opens to the light on all four sides" replaced: the sources describe open lookouts at the east and west ends (67; 804), with a further open lookout on the south side until the seventeenth century (804) and the stairway on the north (804; 181).
- Words to Know: Barrel vault (already taught on CL-16) replaced by Transverse arch, which the detail photograph shows and the sources name (67; 804). Detail caption now uses the term.
- Story rewritten in four short paragraphs: the Kingdom of Asturias and Ramiro I; the building's first use as a residence, with baths below and a hall with lookouts above; the vaults, transverse arches, buttresses, twisted columns and medallions; the later change to a church. Notes panel given the two floors, the distance from Oviedo and the materials. Eighteen footnotes plus scope note.
- Accounts differ (stated in footnotes): the use of the small room beside the lower hall, baths (181; 803; 804) or water storage (67); the restoration dates, 1929–1934 (67) against excavations of 1930–1934 (181).
- Be An Art Historian: the old question opened by describing what students can see. New single question with a review link to the Roman Basilica (CL-16): "How did the builders at Naranco brace their stone vault differently from the way the Romans braced theirs?"
- Sources added: 803 (Mele 2012), 804 (Archbishopric of Oviedo). creditsOnly set.
- Not cited: the building's overall dimensions (no holding-institution or peer-reviewed source found during this pass).

### EM card 27 (EM-27, Palatine Chapel, Aachen), 2026-12-15

- Date line: "begun about 790–800 C.E.; consecrated 805 C.E." now reads "about 790–803 C.E." The consecration by Pope Leo III in 804/05 is reported no earlier than the twelfth century and is treated as legendary by the Dehio handbook (805) and KuLaDig (806); the building dates differ among sources (805; 806; 66; 808) and are footnoted.
- Artist line: "Odo of Metz" now reads "built for Charlemagne; an inscription names a Master Odo." The Dehio handbook (805) says his role in the work is unknown.
- The exterior features in the photographs are not Charlemagne's: the folded roof and its lantern date from 1664, after the fire of 1656 (806; 805), and the drum storey with its gables and band of small arches was renewed in the nineteenth century (gables 1873; 805). Intro, image note, detail caption, detail alt text and the Domed roof and Rounded arches clue definitions corrected to say so. The intro's claim that the striped arches were "inspired by earlier churches at Ravenna" was not found in any source consulted and was removed.
- Words to Know: Carolingian (already taught on EM-29, card 14) replaced by Spolia. LM-31 also teaches Spolia; flag for when LM-31 is reached.
- Story rewritten in four paragraphs: Aachen and the plan compared with San Vitale; the columns from Rome and Ravenna (Einhard); Charlemagne's burial, the coronations and the columns' removal to Paris in 1794/95; the Gothic choir, chapels and the roof of 1664. The old Story's "Compare the chapel with San Vitale, studied earlier in the deck" removed. Notes panel given the dome's height and span, the setting and the materials. Fourteen footnotes plus scope note.
- Be An Art Historian: new single question with a review link to the Arch of Constantine (EM-03), which reused carvings from earlier monuments. It gives Einhard's stated reason for bringing the columns and asks what else the columns might have meant.
- Sources added: 805–808. Britannica (65) blocked automated access during this pass; it stays on the source list but no footnote quotes it. The Met chronology (182) stays on the list.

### EM card 5 (EM-11, Santa Sabina), 2026-12-15

- At Rick's request (Novice rule: no specialist term before the card that teaches it), the Story sentence "The twenty-four columns of the nave were taken from older buildings and reused, a practice called spolia, but they match one another closely." now reads "The twenty-four columns of the nave were taken from older buildings and reused, but they match one another closely." Spolia is first taught on EM card 27 (EM-27). Footnote uses of the word on other cards (EM-21) are left as they are.
- EM card 27, same day, at Rick's request: the Story's second paragraph now uses the Words to Know term: "Pieces like these, taken from older buildings and set into a new one, are called spolia."

### EM card 28 (EM-14, back cover of the Lorsch Gospels), 2026-12-15

- Intro: the claims that Charlemagne "deliberately revived the art of ancient Rome" and that the carvers "studied Roman sculptures and imitated their techniques" (with "arch-and-column framing" from Roman triumphal arches) were not found in any source consulted and gave away the answer to the old question. The intro now says only where and when the cover was made and what its five plaques show. The Victoria and Albert Museum (24) gives the models as sixth-century five-part diptychs of Constantinople, such as the Barberini Diptych.
- Location line: "Museo Sacro, Vatican City" now reads "Vatican Library (Museo Sacro), Vatican City"; Bibliotheca Laureshamensis digital (183) keeps the plaque with the Vatican volume, Pal. lat. 50, and the V&A (24) places it in the Museo Sacro.
- Image note and detail caption: the twisted metal frame is not Carolingian; the V&A (24) dates the Vatican frame to the seventeenth or early eighteenth century.
- Words to Know: Carolingian (taught on EM-29, card 14) and Classical (taught on EM-03, card 2) replaced; Drapery also replaced, because CL-07 teaches Wet drapery and LM-10 teaches Drapery. New terms: Court school, Diptych, Late Antique, each used in the Story. LM-16 also teaches Diptych; flag for when LM-16 is reached.
- Feature boxes: "Classical drapery", "Five-part composition" and "Triumphal arch framing" now read "Deeply carved robes", "Five-part cover" and "Arches on columns"; the triumphal-arch claim was unsourced.
- Story rewritten in four paragraphs: the court school, gold-ink text and Lorsch; the five-part form taken from sixth-century Constantinople diptychs; the bottom strip cut from a leaf of the consular diptych of Flavius Anastasius (517), with remains of its inscription (24; 809), as a kind of spolia; the division of the book and its covers. Notes panel given the front cover's size, the setting and the materials. Twelve footnotes plus scope note.
- Be An Art Historian: the old question was answered by the intro. New single production question with a review link to the Palatine Chapel (EM-27): "What problems would carvers face when they tried to reuse an old ivory panel in a new book cover?"
- Sources added: 809 (V&A, Anastasius diptych leaf), 810 (Heidelberg University Library manuscript description). Source 27 (a facsimile publisher's page) removed from this card's list; it stays on the Sources page. creditsOnly set.
- Not cited: a named identification of the scenes in the bottom strip and of the creatures under Christ's feet. No holding-institution or peer-reviewed description of the Vatican cover's subjects could be read during this pass (Longhurst and Morey, Speculum 1928, and Morey 1936 were not reachable), so the card describes them only as Christ between two angels, angels above and a row of small scenes below.
- Revised 2026-12-15 at Rick's request: the review link to the Palatine Chapel (EM-27) and its lead-in sentence were removed, because the chapel and the book cover share nothing but the reuse of older material. The question now reads only: "What problems would carvers face when they tried to reuse an old ivory panel in a new book cover?" For the same reason the Story no longer compares the reused ivory with the Aachen columns; it says instead that ivory, mostly shipped from East Africa through Egypt, was already a luxury material in the 500s and had become scarce by Charlemagne's time (811, Met essay by Edmund C. Ryder), and keeps the word spolia. Alternative question offered to Rick: "Charlemagne's carvers cut down a piece of ivory that had been a costly gift three hundred years earlier. What might that reused ivory have meant to the people who saw the finished book?"
- Source added: 811 (Metropolitan Museum of Art, "Byzantine Ivories").

### EM card 29 (EM-17, Ebbo Gospels, Saint Matthew), 2026-12-15

- Date: "about 816–841 C.E." now reads "about 816–835 C.E.", the span of Ebbo's first term as archbishop (812; 816); the IRHT record (813) gives 817–834, and the footnote says accounts differ. The old end date, 841, was the end of Ebbo's brief second term and is not given for the book by any source consulted.
- Location: the library is now the Médiathèque Simone-Veil, Épernay (813); "made at Hautvillers" now reads "probably made at Hautvillers" on the tombstone, intro, origin text and Story, since the sources give Hautvillers or Reims.
- Detail caption: "quick strokes of gold and brown" now reads "quick strokes of paint"; no source consulted describes gold on this page.
- Material: "vellum" now reads "parchment" (IRHT, parchemin) and keeps ink and tempera (41). Scale panel keeps 26 by 21 cm (IRHT: 260 × 208 mm).
- Intro: the claim that court painters "revived the lifelike figure drawing of ancient Rome" now reads that they followed Late Antique models (814, KHM on the Coronation Gospels).
- Words to Know: Naturalism (Naturalistic is taught on EM-03, card 2) and Illumination (Illuminated is taught on EM-06, card 19) replaced with Author portrait and Reims school; Evangelist kept. All three are used in the Story. Psalter is taught on LM-07, so the Story says "a book of Psalms now kept in Utrecht".
- Feature box: "Matthew writing with a pen in one hand and an ink horn nearby" now reads "Matthew at work with his pen and ink horn".
- Story rewritten in three paragraphs: Ebbo, foster brother and librarian of Louis the Pious, archbishop 816–835, deposed after turning against Louis (812; 817); the Reims workshops, including Hautvillers, and the Utrecht Psalter drawn in ink by several artists (815; 816; 817); evangelist portraits as author portraits in a Late Antique style in the Coronation Gospels (814), and the Reims artists' reworking of their models (816). Panels and fourteen footnotes plus scope note added.
- Be An Art Historian: the old question opened by describing what the student can see. New single production question: "Artists of the Reims school were known for a quick, sketchy way of drawing in ink. How might that training have changed the way this artist used a brush?" No review link.
- Sources added: 812 (McKeon 1974), 813 (IRHT Arca record), 814 (KHM, Coronation Gospels), 815 (Utrecht University Library, Utrecht Psalter), 816 (UNESCO Memory of the World nomination, Utrecht Psalter), 817 (BnF, "La Renaissance culturelle carolingienne"). creditsOnly set.
- Not opened, cited only through McKeon (812): G. Aubert, Mémoires de la Société des Antiquaires de France (1879); the dedicatory verses in MGH Poetae Latini 1, 623–624. Not reachable: Mütherich and Gaehde, Carolingian Painting (1976), and Koehler. An undated Smarthistory essay without byline was not cited, so the Story no longer mentions the small winged figure in the landscape.
- Revised 2026-12-15 at Rick's request: Words to Know "Author portrait" replaced with "Evangelist portrait", defined as one kind of author portrait; the Story now says each Gospel opens with an evangelist portrait and names author portraits as the older type. Sources added: 818 (Kathleen Maxwell, "Illuminated Gospel-books," Smarthistory Guide to Byzantine Art, which uses both terms) and 819 (Walters Art Museum, W.4.178V, "classical author portraits"). New footnote 11.
- Revised 2026-12-15 at Rick's request: the separate term Evangelist was folded into the Evangelist portrait definition, leaving two Words to Know (Evangelist portrait, Reims school). No other card defines Evangelist or relies on this card teaching it.

### EM card 30 (EM-08, Lorscher Kopf), 2026-12-15

- Date: "9th–11th century C.E. (scholars disagree)" now reads "probably about 1050 C.E. (dates proposed range from the 800s to the 1100s)". Uwe Gast's Corpus Vitrearum catalogue entry (10; CVMA Deutschland III,1, 2011) dates the glass about 1050, notes that proposals run from the 9th to the 12th century, and says the late-Carolingian date is now hardly held. This date falls after the Early Medieval deck's span (c. 300–900); the card's place in the deck was raised with Rick and not changed.
- Intro: "one of the oldest known pieces of figural stained glass in Europe" was not supported by any source consulted; it now says the catalogue counts the head among the very oldest stained glass to survive in Germany (10). The observational sentence about dark gaps moved to the image note.
- Identification: the title "Head of a Bearded Saint" is kept (it is the Darmstadt museum's own title for the piece); the Story and a footnote now say the head may show Christ or an apostle or saint (10; 821).
- Detail caption: identified as Heinz Merten's 1936 reconstruction with the glass painter Otto Linnemann, matching the museum photograph's own label and the catalogue's figure of the 1936 reconstruction (10).
- Words to Know: Grisaille removed, because the Corpus Vitrearum glossary (820) defines grisaille as patterned white glass, not the dark paint the old definition described. Figural removed as an ordinary descriptive word rather than a teaching term. Came and Glass paint added (both defined in the Corpus Vitrearum glossary, 820); Stained glass kept and rewritten. All three now appear in the Story or intro. Feature box "Grisaille lines" renamed "Painted lines".
- Feature box "Frontal gaze": the comparison with "mosaics and icons of this era" removed, since the date is now about 1050 and no source consulted makes that comparison.
- Be An Art Historian: the old question opened by describing the visible eyes. New single production question on the lost shading: "The painter of this head once added soft shading to the face, but only the strong dark lines have survived. Why might thin shading wear away from old glass while thick lines last?" (10: the head pieces have lost all their half-tone shading). No review link.
- Story rewritten in three paragraphs: the abbey and Behn's find of 114 shards; the uncertain identification and the date about 1050; damage, lost shading and the modern restorations of 1936, 1965 and 1971, including retraced painting (10). Scale panel now gives the reconstructed size, about 30 × 27 cm (10). "Halo" is not used, per the 2026-10-25 terminology rule; the Story says nimbus (taught on EM-05).
- Sources added: 820 (Corpus Vitrearum Medii Aevi Great Britain, glossary), 821 (Index of Medieval Art, Jane Hayward Database, "The Lorsch Head of Christ"). creditsOnly set.
- Not opened, cited only through Gast (10): Gerke 1950, Grodecki 1977, Becksmann 1998/99, Borlée 2007, Wedepohl 2003, Borsook 2004, Beeh-Lustenberger 1973, Frenzel 1965. The Darmstadt museum's website has no page on the piece.
- Flag for later: RE-36 defines Grisaille with the same stained-glass misuse; LM-09 and MO-11 will repeat Stained glass and Came, now taught here.
- Revised 2026-12-15 at Rick's request: the Story's dating passage now reads "Though its date is uncertain, it is counted among the very oldest stained glass to survive in Germany." The catalogue's date of about 1050 and the 1052 rededication moved into one footnote on that sentence; nothing was cut. Eleven footnotes plus the scope note.
- Revised 2026-12-15 at Rick's request: the last sentence of the Story (the restorations of 1936, 1965 and 1971) was removed. Its content, including the retraced painting and both reconstructions, moved into the footnote on "that shading has worn away". Nine footnotes plus the scope note.
- Revised 2026-12-15 at Rick's request (he chose option 1 of three): the question on lost shading asked too little, so it now reads "Medieval glassmakers colored glass by adding metal oxides to it while it was molten, so the color ran all the way through each sheet. How would that way of making colored glass have shaped the way an artist designed a picture like this head?" The Story's first paragraph gains one sentence on how the colored glass was made, footnoted to the Corpus Vitrearum glossary's pot-metal entry (820). Ten footnotes plus the scope note.
- Revised 2026-12-15 at Rick's request: the question's opening sentence repeated the Story and was cut. The question now reads "How would the way this colored glass was made have shaped the way an artist designed a picture like this head?"
- Approved by Rick 2026-12-15, and moved at his request out of the Early Medieval deck (300–900) into the Late Medieval deck (900–1400), since the Corpus Vitrearum dates the glass about 1050. New id LM-35, played ninth in the Late Medieval deck, just before LM-09 (Sainte-Chapelle). Crumb changed to the Late Medieval period; map renamed public/maps/LM-35.svg; the app's reconstruction-inset rule now keys on LM-35; MO-11's review link now points to LM-35. Early Medieval now has 31 cases (review lead "Thirty-one"; EM-08 removed from the "frontal" and "nimbus" trait lists). Late Medieval now has 35 cases (review lead "Thirty-five"); its vocabulary cards after case 9 moved down one place so each still follows the same case. Text of the card unchanged.
- Flag for the LM-09 review: LM-09 repeats Stained glass, now taught on LM-35 one case earlier. MO-11 repeats Came.

### LM-35 (formerly EM-08)
- See "EM card 30 (EM-08, Lorscher Kopf)" above for its review history.

### EM card 30 (EM-31, Emperor Justinian and His Attendants), 2026-12-15
- The card had been added in an earlier pass as a short sketch without an introduction, steps, footnotes or the standard card fields. Rebuilt to the standard: headline, introduction, image note, detail caption, steps, bonus box, guide line, creditsOnly.
- Date: "circa 547" became "about 547". The regional catalogue gives about 540 to about 547 (alternative late 546 to mid-548, Bovini), with the consecration in May 547. Other proposed dates are set out in the footnote on the consecration.
- Words to Know: Imperial purple, Clergy and Caesaropapism removed. "Imperial purple" is a descriptive phrase, not a term of art. "Clergy" is an everyday word and carried a pronunciation guide. "Caesaropapism" is a term of political historiography, not of art history, and many historians now avoid it as a description of Justinian's rule; the claim built on it was reduced to Brooks's statement that Justinian took a leading role in shaping church policy (311). New terms: Chlamys (Lattanzio, 828) and Paten (BYZART, 826; the Met, 827). Neither is defined on an earlier card. Chalice was taught on EM-15 and the Chi Rho monogram on EM-16, so neither is repeated here.
- Clues renamed to use the new terms (Purple chlamys, Gold paten, Chi Rho on the shield). The third chlamys zone sat over the emperor's face; it now covers the brooch and upper cloak.
- Story rewritten in three paragraphs: San Vitale, Justinian and the matching Theodora panel; the gifts of paten and chalice and the two interpretations of the scene; Bishop Maximian, the only figure named. Observational content removed.
- Be An Art Historian: the review link to the San Vitale apse (EM-02) and its question on how the objects and people communicate authority were replaced by a production question on how artists who never saw Justinian could know what he looked like. The link was dropped because the old question asked for observation, not a real comparison.
- Measurements: no source consulted gives the panel's dimensions; the scale panel states its position only.
- Sources added: 822–825 (Regione Emilia-Romagna PatER records of the Justinian panel, the Theodora panel, Maximian and Justinian), 826 (BYZART record of the panel), 827 (Met, "Art for the Christian Liturgy in the Middle Ages"), 828 (Lattanzio, FIT Fashion History Timeline, "Byzantine").
- Not opened, cited only through the PatER records: Bovini 1970, Rizzardi 1988 and 2005, La Basilica di San Vitale 1997, Andreescu-Treadgold 1992 and 1994.

### EM card 31 (EM-33, Plan of Saint Gall), 2026-12-15
- The card had been added in an earlier pass without footnotes, steps, a guide line or the standard card fields. Rebuilt to the standard: introduction, image note, steps, bonus box, guide line, creditsOnly. Clues, zones and images unchanged.
- Date: "circa 820–830" became "about 820–830". The Abbey Library's manuscript description gives 819 or about 827/830 (829); the Historisches Lexikon der Schweiz gives 819 or about 826–830 (830); Wallace-Hadrill gives about 820 (832); Narchi gives 825/826 from the identification of the two scribes (833). The range is kept and the alternatives are set out in footnote 1.
- Artist: "Artists unknown" became "Monks of Reichenau; labels by Reginbert and a second scribe". The manuscript description names the librarian Reginbert and a younger brother as the writers of the labels (829); the HLS places the drawing at Reichenau under Reginbert (830). The second hand has been identified as Walahfrid Strabo's (Licht, cited in Narchi, 833); the card names only Reginbert, the attribution that both the manuscript description and the HLS give.
- Words to Know: Monastery removed (everyday word); Scriptorium removed because EM-16 teaches it. Cloister kept, with a definition that matches the Met's description of the Cuxa cloister (834). Ground plan added: the term used by Geary (831) and the UCLA project (836) and, as Grundriss, by the HLS (830). The Story uses both terms.
- Story rewritten in three paragraphs: where and for whom the plan was made and why it matters; what a ground plan shows and who wrote the labels; the dedication letter, Gozbert's church of 830 and the later reuse of the parchment. The old claim "someone drew this plan" was replaced by the documented attribution. The reference to the Rule of Saint Benedict was dropped from the Story; footnote 13 keeps UNESCO's description of the plan as an ideal layout for a Benedictine abbey.
- Be An Art Historian: the review link to Aachen (EM-27) and its question on the activities a monastic community needed space for were replaced by a production question on what builders would still have had to work out from the drawing alone. The link was dropped because the old question did not need the comparison; the answer to the old question was given in the Story.
- Scale and material panels now give the size (about 112 × 77.5 cm), the five sheep parchments, the shelfmark Cod. Sang. 1092, and red ink for the drawing with brown and red ink for the labels (829; 831; 833).
- Sources added: 829 (Tremp, e-codices description of Cod. Sang. 1092), 830 (Göldi and Tremp, HLS "St. Gallen (Fürstabtei)"), 831 (Geary 2018), 832 (Wallace-Hadrill 1980, review of Horn and Born), 833 (Narchi, Heidelberg exhibition text), 834 (Met, Cuxa Cloister), 835 (UNESCO, Monastic Island of Reichenau), 836 (UCLA CMRS, Carolingian Culture at Reichenau and St. Gall).
- Accounts differ, and the footnotes give each figure with its source: date (above); number of buildings (52 in 829; some forty in 831 and 836); number of inscriptions (333 in 829 and 831; 341 in 316); the abbot who ordered it (Heito or Erlebald in 829; Haito in 830); whether the Gozbert addressed is the abbot or his nephew (833).
- Not opened, cited only through the sources above: Horn and Born 1979; Sennhauser's excavation reports; Maag; Licht; the text of the dedication letter is quoted as printed in Narchi (833).
- Flag for later: BA-29 also defines Cloister. The earlier flag that EM-33 repeats Scriptorium is resolved.

### Early Medieval vocabulary cards replaced, 2026-12-15
- Rick's rule (DESIGN_RULES.md, "Vocabulary card words"): a vocabulary card teaches a word used in the deck's cards but not taught in any Words to Know box in that deck or on the Classical Primer. None of the five old cards passed: Composition is not used on any Early Medieval card, and Nimbus, Attribute, Interlace, Nave and Transept are Words to Know terms in the deck, with Apse taught on the Classical Primer (CL-14).
- Review findings on the old cards, kept for the record: the Nimbus definition claimed nimbuses are almost always gold and that a square nimbus "often" marked a living person (source 64 says "almost without exception only the living", for a non-saint); the Attribute card repeated case 10's lesson; the Interlace claims were not sourced beyond the HMML definition; the Nave/Transept/Apse definition called them parts of "an early Christian church" only; and four cards used the generic default Think question.
- New cards, approved by Rick in principle (words and positions) and built for review: VOC-EM-1 Aisle (after 5), VOC-EM-2 Half-dome (after 8), VOC-EM-3 Folio (after 11), VOC-EM-4 Colophon (after 19), VOC-EM-5 Chi Rho (after 23). New ids keep stored answers to the old questions from showing under the new ones.
- Where each word is used: Aisle in the Story or panels of cases 3 and 5 and footnotes on cases 3, 5, 13 and 24; Half-dome on cases 5, 7 and 8; Folio in the titles of cases 11, 19, 23 and 29; Colophon in a footnote on case 19 (the Lindisfarne colophon, added in the third quarter of the 10th century by Aldred, source 32); Chi Rho on cases 23 and 30 and a footnote on case 19.
- Definitions: Aisle from Vadnal's Glossary of Medieval Art and Architecture (837); Half-dome from the Getty Art & Architecture Thesaurus scope note for semidomes (838); Folio, recto and verso from the University of Nottingham manuscripts glossary (839); Colophon from the HMML lexicon, after Clemens and Graham (840); Chi Rho from the HMML lexicon (841).
- Approved by Rick, 2026-12-15: all five cards, with the Aisle plan labels as placed ("Okay, I approve all five cards now, with the labels as you have them placed on the floorplan.").
- Spacing, 2026-12-15 (after the push): at Rick's request ("Can we disperse the cards a little more evenly across the deck?"), Half-dome moved from after case 8 to after case 12 (the Bawit niche, a painted half-dome) and Folio from after case 11 to after case 29 (the Ebbo Gospels, captioned folio 18 verso). The five now follow cases 5, 12, 19, 23 and 29. Each still follows a case that uses the word; no definition, example or question changed.
- Aisle plan, 2026-12-15: at Rick's request the plan now shows the labels Nave, Inner aisle and Outer aisle from the start, in small black type, and the click-to-find task is dropped, since the vocabulary card teaches the word rather than tests it.
- Think questions: Aisle rests on Kinney (6), who says the nave was lit chiefly by clerestory windows in the wall above the colonnade. Half-dome rests on Diker and colleagues (711), who measured the dome at 31.19 m where the semi-domes support it and 32.55 m across the other axis and relate the elliptical plan to the lack of semi-dome support. Folio rests on case 11's notes (176): 48 surviving pages, with Mazal's estimate of about 96 leaves. Colophon: the question is Rick's own wording (2026-12-15). Rick first found the Gospel book question too obvious, then asked for a better word than Gospel book; Colophon was chosen from two candidates (the other was Underdrawing). Earlier drafts of sources 840 and 842 (HMML Gospel book; Kessler on the Sion Treasure covers) were never published and were replaced or dropped. Chi Rho: the question is Rick's own wording (2026-12-15), replacing a first draft about why so much skill went into a page of a few words. It rests on case 23's notes: Moss (791) on the grids of pin pricks used to lay out the most complex pages, and the Insular entry in that card's Words to Know, a shared style of spirals, woven patterns and hidden figures across the monasteries of Ireland and Britain.
- Aisle keeps the locate format on the public-domain Old St. Peter's plan, with new parts (nave, inner aisle, outer aisle) and new click zones checked against the plan. app.js now shows a locate card's Think question.

### LM card 1 (LM-01, Pisa Cathedral and the Leaning Tower), 2026-12-15
- Image note: "has been drifting ever since" was wrong. The lean was reduced by about half a degree in 1999–2001 (Burland, 81). The note now says only that the tower stands on soft silt and clay and began to lean while it was being built (81).
- Detail caption and detail alt text: the stripes on the nave walls are not stone. Donato (843, p. 11) identifies them as nineteenth-century painted plaster, and the carved ceiling as early seventeenth century. The caption now reads "Detail: inside the cathedral, looking down the nave toward the apse", and the Story states the facts about the plaster and the ceiling.
- Intro: the claim that Buscheto "drew on the Roman buildings he had seen along the Mediterranean" was not found in any source consulted and was removed, along with the observational last sentence. The intro now gives only the dates, the architect and the setting.
- Words to Know: Arcade removed, because EM card 26 (EM-28) teaches it. Romanesque rewritten from the Met's definition (167): the term coined in the early 1800s for the art and architecture of the 1000s and 1100s; the old "about 900 to 1200" was not supported. Campanile kept, with the Pisa clause dropped from the definition. Both terms now appear in the Story. Two terms only.
- Flag for the Late Medieval vocabulary check: VOC-12 (Romanesque, after case 12) now repeats a Words to Know term and breaks the vocabulary-card rule; it will need a new word.
- Feature boxes: "Banded marble" now says gray and white (Reilly, 844); "Diamond-shaped stone panels" reworded. Zones unchanged.
- Story rewritten in four paragraphs: the Palermo raid of 1063 and the inscription saying its proceeds raised the walls (843); the start in 1064 and the consecration by Gelasius II in 1118 (842; 843); Pisa as a second Rome, the Roman spolia, Buscheto's Roman sarcophagus and epitaph, Rainaldo's inlaid inscription (842; 843; 844); the fire of 1595 and the later ceiling and painted plaster stripes (843); the tower's soil, the pause after about 1178, the bell chamber of about 1360–1370, and the stabilisation of 1999–2001 (81). The old Story's "Compare the exterior with the interior view" removed. Notes panels given the tower's height and weight (81), the setting (79) and the materials, with the inlaid façade panels now in the cathedral museum replaced by nineteenth-century copies (845; 846). Twenty-one footnotes plus scope note. creditsOnly set; steps in the standard form.
- Be An Art Historian: the old question opened by describing what the student can see and asked why the builders decorated the walls. New single production question: "How might builders try to make new stories stand straighter on top of a tower that already leaned?" No review link. Basis, kept out of the card so the answer is not given away: Burland (81) records that "tapered blocks of masonry were placed at the level of each floor to bend the axis of the Tower away from the lean," so that the tower's axis is not straight but bends to the north.
- Sources added: 842 (Belli Barsali, Dizionario Biografico degli Italiani, "Buscheto"), 843 (Donato 2013), 844 (Reilly, Smarthistory), 845 and 846 (Ministry of Culture catalogue records of two inlaid façade panels). IMAGE_CREDITS LM-01 source notes corrected: they cited sources 80 and 82, which are not on the Sources list.
- Not cited: the "Pisa e Islam" pages of the University of Pisa site, which give the inscriptions' positions on the façade but name no author. Not reachable: the Mitteilungen des Kunsthistorischen Institutes in Florenz article on the façade (bot check).
- Approved by Rick, 2026-12-15 ("Approve card 1").

### LM card 2 (LM-04, Durham Cathedral), 2026-12-15
- Intro: the claims that the builders were "Norman" working "in the Romanesque style" and that the pointed-arch vaults were "among the first in a Norman building" and "an early step toward the Gothic style" were removed from the intro. Romanesque is taught on LM card 1 and Gothic is not yet taught in the deck; the vault claim is now stated in the Story from the sources (847; 848) and the Gothic link is kept in a footnote (188). The intro now gives the founder, the date, the length of the first campaign and the setting (87; 88; 849; 188).
- Image note: now names the Chapel of the Nine Altars at the left of the photo (its corner towers with short spires, 87) and Durham Castle as part of the World Heritage Site (188). Detail caption: "between round arches" removed; the transverse arches of the nave are pointed (847), and the photo's location in the building is not stated by its source, so the caption makes no location claim.
- Words to Know: Arcade removed, because EM card 26 (EM-28) teaches it. Rib vault and Pinnacle kept; both now appear in the Story. Flags for later cards: LM-21 (card 22) repeats Rib vault and teaches Pointed arch after this Story uses the plain words "pointed arches"; LM-34 (card 35) repeats Pinnacle; LM-20 (card 7) teaches Vault and LM-09 (card 10) teaches Rib after this card.
- The Story avoids "relic" (taught on LM-31, card 32) and says "the body of Saint Cuthbert"; the footnote quotes UNESCO's "relics".
- Story rewritten in four paragraphs: the start in 1093 under Bishop William of Saint-Calais and the translation of Saint Cuthbert in 1104 (849; 847; 188); the stone vaults carried through the whole church, the thinner and lighter filling, the pointed transverse arches of the nave, the earliest surviving rib-vaulted ceiling in England, and the dates 1128 and 1133 (87; 88; 847; 848; 849); the carved round pillars of the nave, one built of 288 blocks with the patterns cut in advance (89; 847); the later additions, the Galilee, the Chapel of the Nine Altars, the west tower tops, the central tower and the restorations of the late 1700s and 1800s (87; 849). The old Story's "Compare the exterior in the main image with the rib vault in the interior view" removed. Notes panels: the nave pillars' size (89), the setting (188), the sandstone and slate (87) and the hollow, once-painted pillars (89); the material note's "as the separate view shows" removed. Fourteen footnotes plus scope note (after the change below). creditsOnly set; steps in the standard form. UNESCO (188) moved from a separate push line into the card's source list.
- Be An Art Historian: the old question opened by describing what the student can see and was close to answering itself. New single production question: "Why might the masons have carved the pattern into each block before it was set in place, rather than carving the pillar after it was built?" No review link. Basis: Stalley (847) records that the incised patterns were cut on the stones in advance, so that only one or two kinds of block were needed for each pier, and that this standardization sped up the work.
- Sources disagree on the end of the first campaign (1128 for the nave walls and 1133 for the vault, 849; 1130, 87; 1133, 88) and on the Galilee (c. 1175, 849; 1189, 87). The Story says the nave was built up to the vault by 1128 and vaulted by 1133, and gives the Galilee as "the late 1100s"; the scope note records both disagreements.
- Sources added: 847 (Stalley, Columbia University Medieval Architecture site), 848 (Durham World Heritage Site, "Architectural Importance"), 849 (Victoria County History, Durham, vol. 3, 1928, via British History Online), 850 and 851 (Smarthistory). IMAGE_CREDITS LM-04 source notes updated.
- At Rick's request (2026-12-15, "Let's turn this part of the Story into a footnote."), the Story's fourth paragraph, on the later changes to the building (the Galilee, the Chapel of the Nine Altars, the west tower tops with their pinnacles, the central tower and the restorations), was moved whole into one footnote at "finished its stone ceiling by 1133", with its five source notes. The sources for the completion dates now sit at "built up to the level of the vault by 1128". The Story is now three paragraphs. Rick then chose to keep Pinnacle in Words to Know with one Story clause (option 2, "I like #2."): paragraph 2 now ends "Builders went on changing the cathedral for centuries afterward, and the west towers, which were raised to their full height in the 1200s, are now topped with pinnacles," and the later-changes footnote is anchored there; the completion-date footnote at "by 1128" covers both 1128 and 1133.
- Vault claim corrected before approval: the first preview said Durham was "the earliest known building in which pointed arches were used in this way to hold up a stone ceiling," following the Durham World Heritage Site page (848). That overstates it: pointed arches were already in use at the third church of Cluny (1088–1130; 847; 851), and the scholarly and official sources support only that Durham has the earliest surviving rib-vaulted stone ceiling in England (88), with pointed transverse arches in the nave vault (847) that anticipate later Gothic building (188; 850). The Story now says so, and the footnote records the 848 claim and why it is not used. Sources 850 and 851 (Smarthistory) added.
- Not consulted: Brown, ed., Durham Cathedral (153), which has no online text; it stays on the card's source list as further reading and is marked as not consulted in the scope note.
- Approved by Rick, 2026-12-15 ("Approve card 2").

### LM card 3 (LM-08, Notre-Dame de Paris, west front), 2026-12-15
- Date line: "begun 1163 C.E." now adds "west front about 1200–1250" (154; 96), since the card is about the front.
- Intro: rewritten to the founder, the date and the building period of the west front (96; 154). The observational list of levels and the tower height moved out (the height is now in the notes panel, 154).
- Image note: the statement that the Gallery of Kings was "rebuilt in the 1800s" is now in the Story with sources (154; 96; 853); the note gives the photo's date (2012, from the Commons record in IMAGE_CREDITS). Detail caption now names the doorway, the Portal of Saint Anne (the Commons categories name it; the subject, the Virgin and Child between a bishop and a king, matches 852).
- Words to Know: Façade, Rose window and Portal kept; all three now appear in the Story. Flag for later: LM-24 (card 26) repeats Façade. Tympanum (taught on LM-18, card 11), lintel and jamb are kept out of the Story and appear only in quoted footnotes.
- Story rewritten in three paragraphs: the founding (96; 853), the west front under Eudes de Sully, the tower dates, the rose window of about 1225 and the decision of 1245 not to build spires (154; 853); the Portal of Saint Anne, set in place around 1200 with carvings of about 1150, some from the earlier cathedral and perhaps from more than one doorway (852; 853), and the Virgin and Child between a bishop and a king (852); the Gallery of Kings, its destruction in the Revolution, the replacements of the 1800s under Viollet-le-Duc with restorers' faces, and the twenty-one heads found in 1977 (154; 96; 853; 854). The old Story's general statements removed. Notes panels: width, height and rose diameter (154), the Gallery of the Virgin and the Adam and Eve statues (154), the paint on the original heads (154; 854). Fifteen footnotes plus scope note. creditsOnly set; steps in the standard form.
- Be An Art Historian: the old question was two-part ("how many times... and why...") and carried a review link to Durham. New single question: "What evidence can you find in this doorway that some of its carvings were first made for a different doorway?" No review link. The Story states that carvings were reused but not how they were fitted; the footnote gives the scholarly account (the lower lintel carved when the portal was installed, 853).
- The official account (154) gives two sets of tower dates (south tower 1220–1240 and north tower 1235–1250, but also north tower 1240 and south tower 1250). The Story follows the first, which the same page gives tower by tower, and the scope note records the discrepancy.
- Not cited: the Callahan pages at Illinois Wesleyan University (no author named); France.fr (tourism site) on the fire of 2019 and the reopening of 2024. The card does not mention the fire; the main photo (2012) shows the spire destroyed in 2019.
- Sources added: 852 (official cathedral site, "The Saint Anne Portal"), 853 (Columbia University Media Center for Art History, "Paris, Cathédrale Notre-Dame"), 854 (Metropolitan Museum of Art, "Set in Stone", head of a king of Judah). IMAGE_CREDITS LM-08 notes updated.

- Be An Art Historian, revised the same day at Rick's request: the doorway question could not be answered from the card's photos (the doorway close-up shows at about 440 pixels wide, and the magnifier works only on the main photo). New question, Rick's choice: "Many statues on this front were remade in the 1800s. What clues could an art historian use to tell a medieval carving from a later copy?" To support its opening statement, the Story now adds that the tall figures beside the doors of the Portal of Saint Anne, and the bishop between its doors, were also carved during the restoration (852; 856). The Gallery of Kings replacements were already in the Story (154).
- New footnote on how the older carvings were fitted to the new doorway: the leafy side strips and the band of angels at the top of the tympanum were added in the first quarter of the 1200s (855, citing Sauerländer 1972, not consulted); the reused twelfth-century parts (856); the seventy-one figured voussoirs, forty-eight of them twelfth-century (857, abstract only). New footnote on the nineteenth-century statues of the Portal of Saint Anne (852; 856), which also notes that Columbia's date of about 1150 for the jamb figures (853) applies to the figures these statues replaced. The note on the bishop and king no longer repeats the nine statues. Scope note adds that the sources cover the replacements on the Gallery of Kings and the Portal of Saint Anne only, and not a full list for the front.
- Sources added: 855 and 856 (Théophile database records; the record pages name no author or institution, and the site's address is that of INIST, part of the CNRS), 857 (Clark and Ludden, Gesta 1986, abstract).
- Approved by Rick, 2026-12-15 ("Approve card 3").

### LM card 4 (LM-02, Bayeux Embroidery), 2026-12-15
- Date line: "made in the 1070s" now reads "probably made in the 1070s" (83; 184 give it as most probable, tied to the cathedral's consecration on 14 July 1077).
- Image note: now names the scene (Norman horsemen and the English shield wall at Hastings) and gives the length as about 68 meters (184; 83; 858). The old note said about 70 m by 50 cm, and the notes panel said about 69 m (225 feet); the panel now gives 68 m, the band's width and the embroidered height, with the sources' figures in a footnote. The em-dash is gone. Detail caption no longer says each shape is edged with a darker thread, which is not true of every outline.
- Intro: rewritten without em-dashes; the tapestry/embroidery distinction moved into the Story.
- Words to Know: Patron removed, because EM card 8 (EM-02) teaches it; "patron" stays in the Story as ordinary English. Embroidery and Narrative kept, both now in the Story, with plainer definitions. The separate script line that redefined Patron, and the line that added source 184, were removed (184 is now in the card's source list). Flags for later: LM-14, LM-26 and BA-11 also repeat Patron.
- Story rewritten in three paragraphs (it had two short ones and a question-like sentence): the conquest of 1066; Odo as the probable patron and the cathedral dedicated on 14 July 1077 (184; 83; 858); the lost end (859); embroidery versus tapestry, the wool in about ten plant-dyed colors and the four stitches, with the "Bayeux stitch" for filling (184; 83); the evidence for English makers at Canterbury (859; 858); the separate lengths of linen joined by nearly invisible seams and the argument that different teams sewed them at the same time (859); the faded nineteenth-century repairs (184).
- Be An Art Historian: the old question opened by describing what the student can see and asked what the method "does well", close to a preference question. New single production question: "If different teams sewed different lengths of linen at the same time, what could the makers have done so that the finished band would look like one continuous story?" The Story gives the separate lengths and teams; the answer (a shared drawn design, the same colors and stitches, matching borders) is left to the student, and the museum's note on guiding marks drawn on the cloth is in a footnote only. No review link.
- Steps changed to the standard two-step form; the "Outlined shapes" feature definition no longer says the edges are always dark.
- Sources disagree on the number of linen pieces (eight sections, 859; nine panels, 184) and on the length (68.3 m, 184; 68.58 m for the joined linen and 70 m overall, 83; 70 m, 858). The card gives about 68 meters; the scope note records the eight-or-nine question.
- The embroidery is on loan to the British Museum, London, from 10 September 2026 to 11 July 2027 (858); the notes panel says so with those dates. The location line still names the Bayeux museum, which owns it.
- Not cited: Smarthistory's Bayeux page (the copy read named no author); Wikipedia and general-interest sites. Not consulted: Hicks (151), which stays on the source list as further reading and is marked as not consulted in the scope note.
- Sources added: 858 (British Museum exhibition page), 859 (Owen-Crocker, Anglo-Saxon England 31, 2002). creditsOnly set.
- Revised the same day at Rick's request (2026-12-15, "These colors will mean nothing to a high school student."): the plant names woad, madder and weld left the Story, which now says only that every color was made from plants. The plant names and the colors each gave moved whole into the footnote, quoted from the museum page (184).
- Approved by Rick, 2026-12-15 ("Approve card 4"), after the plant names moved to the footnote.

### LM card 5 (LM-06, Christ in Majesty from Sant Climent de Taüll), 2026-12-15
- Words to Know: Apse removed (taught on CL-14) and Mandorla removed (taught on EM card 12, EM-09); both words stay as ordinary words, "apse" in the Story and "mandorla" in a quoted footnote. Christ in Majesty kept, with a plainer definition. Strappo added, an authentic conservation term for the way the painting was taken off the wall (860); both terms appear in the Story. Flag for later: LM-18 (card 11) repeats Mandorla.
- Intro: no longer describes what the student can see (flat color, dark outlines); it gives the consecration, the setting and the museum.
- Image note: names the museum. Origin note: "in the 1900s" now "between 1919 and 1923" (92).
- Second detail image removed: it photographed the copy of the painting in the church, which Rick earlier ruled out ("no photo of a photo"); its caption also called the copy "formerly displayed", which no source supports.
- Story rewritten in three paragraphs (it had two thin ones): the consecration of 1123 recorded on a column and the Master of Taüll (92; 185); what the apse shows and how the colors were laid on damp plaster (185; 860); the sale of the Mur paintings to the United States, the Board of Museums' purchases of 1919–1923, removal by strappo and remounting in Barcelona, with some decoration left in the church (861; 860; 92).
- Be An Art Historian: the old question opened by describing what the student can see, and its answer (size shows importance) is close to obvious and is given in VOC-10. New single production question: "The painter laid his colors onto damp plaster, high up on a curved wall that people would see from far below. How might those conditions have shaped the way he painted?" The museum's note on the painter's accented outlines is in a footnote only.
- Notes panels: the apse measurements from the museum record (185), the Vall de Boí setting, and the technique with the remains of tin leaf (185). The two museum sizes that IMAGE_CREDITS had called conflicting are the apse alone (185) and the whole group of paintings (92).
- Not consulted: the Centre de Restauració de Béns Mobles de Catalunya documentation (193), which this session could not open; it stays on the source list and is marked as not consulted in the scope note. Not cited: Spain.info (tourism site) on the copies in the church.
- Flags for later: the Late Medieval review page lists LM-06 under "Gold holds on", but the background here is colored bands, not gold; VOC-10 (Stylized) uses this card as its example and repeats the size point the old question asked for.
- Sources added: 860 and 861 (Museu Nacional d'Art de Catalunya pages on the technique and removal of the murals, and on the 1919–1923 campaign). creditsOnly set; standard steps.
- Revised the same day at Rick's request (2026-12-15, "Since fresco has been introduced to the student in an earlier card, let's use it again here."): the Story now says the Master of Taüll "painted it as a fresco" and keeps the plain explanation of damp plaster; the material panel opens with "Fresco". Fresco is not added to this card's Words to Know. Flag for later: LM-20 (card 7) teaches Fresco in its Words to Know although the word reaches students earlier (EM-25, EM-09, EM-29 and this card).
- Revised again the same day at Rick's request (2026-12-15): the second Story paragraph no longer describes what the student can see (Christ enthroned, angels, the Gospel-writer symbols, Mary and the apostles in arches). It now reads: "The painting covered the apse, and at its center the artist placed a Christ in Majesty. Working in fresco, the Master of Taüll had to paint each section of the curved wall before its fresh plaster dried." The fresco sentence is Rick's choice ("I like option #1. Let's use it."). Apse is not glossed (taught on CL-14). The footnote that listed the subjects of the apse (185; 92) was taken off with its anchor; Rick asked whether such a footnote has academic value, and at his choice (2026-12-15, "Yes, let's go with #1 option you give.") it is replaced by one footnote on what the student cannot read in the picture: the words on Christ's book, "EGO SUM LUX MUNDI", as given by the museum (863), and the letters alpha and omega beside him (864). The fresco footnote now rests on the 2019 restoration study (862), which found the seams between giornate, the areas of plaster laid for one session, in the apse basin and explains that each had to be finished quickly so the paint would hold; the earlier quotes from 860 and 185 stay in the same note. Footnotes renumbered in reading order (9 anchored notes and the scope note). Sources added: 862, 863, 864. The museum's collection record (185) and main page (92) do not mention the book's words or the letters; the museum's virtual tour entry (863) gives the words, and Debiais (864) the letters. A further study, Montserrat Pagès i Paretas on the painting program of Sant Climent (Institut d'Estudis Catalans journal), agrees on both but was not cited because its volume and year were not confirmed.
- Be An Art Historian revised at Rick's request (2026-12-15, "I think this might be a good place for a "comparison" review of an earlier fresco the student has been introduced to in the deck. Then the question can relate to both frescos, e.g. How might the curved wall surface affect the fresco artist's composition?"): the old question on damp plaster and height is removed. New single question with one review link to EM-25: "Compare this apse with the wall of saints in Santa Maria Antiqua, which was painted on a flat side wall of the church. How might the curved wall surface at Taüll affect the fresco artist's composition?" EM-25 is the earliest wall painting in the student's path that is not in the Late Medieval deck; its paintings are on the left (east) aisle wall of the nave (EM-25 sources 58; 59), a flat wall, so the flat-versus-curved contrast holds.
- Composition taught on this card at Rick's choice (2026-12-15, "Teach it on this card"): no Classical, Early Medieval or Late Medieval card taught it, and the new question uses it. Words to Know adds Composition: "The way an artist arranges the parts of a work of art, such as figures, shapes and colors, within the space it fills." The Story sentence now reads "The painting covered the apse, and the artist made a Christ in Majesty the center of its composition." Footnote 3's anchor moved with it. Flag for later: RE-05, RE-22 and RE-30 now repeat Composition.
- Approved by Rick, 2026-12-15 ("Approve card 5").

### LM card 6 (LM-03, Christ Pantocrator at Monreale), 2026-12-15
- Words to Know: Pantocrator (taught on EM-26), Mosaic (taught on CL-12) and Byzantine (taught on EM-12) removed; all three stay as ordinary words. Arab-Norman (the UNESCO name for the style, 84) and Campaign (a continuous stretch of work, the term Grove uses for the Monreale mosaics, 865) added; both appear in the Story. Tesserae is not a Word to Know here: CL-12 already teaches Tessera (with its plural tesserae) in its Words to Know, and EM-02's detail caption uses it again; the Story glosses it briefly. Rick asked (2026-12-15) whether to add it as a third term; it stays off because CL-12 teaches it.
- Facts corrected: the intro and image note said the mosaic is "more than 20 meters (65 feet) across"; the only figure found (86) is an 11-meter span for Christ's arms, now in the notes panel with attribution. The intro said William II "brought Byzantine craftsmen from Constantinople"; no source consulted names Constantinople, and Grove (865) says only "probably executed by Greek artists". Date line "late 12th century" narrowed to c. 1180–1190 (865: one campaign, substantially complete by 1189; caption c. 1180–90). Artist line now "Unknown mosaic artists, probably Greek".
- Intro: no em dashes; no description of what the student can see beyond where the mosaic is.
- Detail image: the old detail was a low-resolution crop of the main photograph, and its alt text placed the apostle James "against the gold mosaic of the arch", though he stands below Christ in the apse. Replaced with the close-up of Christ's face from the same photographer (already in the repository), which shows the rows of tesserae the new question asks about.
- Story rewritten in three paragraphs (it had two thin ones and a line sending the student to the Early Medieval deck): William II's foundation, the papal document of 1174 and his purposes (865); the Arab-Norman mix and the single campaign of mosaics finished by 1189 (84; 866; 865); how gold tesserae were made (867).
- Be An Art Historian: the old question (why gold instead of a sky) asked about meaning and is close to the answer LM-28 teaches with Gold ground. New single production question on how the direction of the rows of tesserae gives the figures their shape; the close-up detail shows the rows. Review link to EM-02 (San Vitale), whose detail caption describes tesserae set in curving rows: "Compare this mosaic with the apse mosaic at San Vitale. A mosaic artist cannot blend colors with a brush the way a painter can. How might the makers of both mosaics have used the direction of their rows of tesserae to give their figures a rounded shape?"
- Footnotes: eight anchored notes and a scope note, in reading order. Footnote 6 gives what the student cannot read in the picture: the Greek name beside Christ's head (868) and the verse on the open book (86), with the link to the same words at Taüll (LM-06).
- Not consulted: Borsook, Messages in Mosaic (152), a book this session could not open. Source 86 is a schools project for Sicily's UNESCO sites; it is used only for the inscription on the book and the 11-meter figure, each attributed.
- Sources added: 865 (Grove Art Online), 866 (Smarthistory, Ariel Fein), 867 (Guerra, Neri and Radtke 2023), 868 (Richard Stracke, Christian Iconography). creditsOnly set; standard steps.

- Approved by Rick, 2026-12-15 ("Approve card 6").

### LM card 7 (LM-20, Nave vault paintings, Saint-Savin-sur-Gartempe), 2026-12-15
- Words to Know: all three earlier terms were already taught before this card. Vault (CL-16 teaches Barrel vault), Register (EM-10) and Fresco (CL-11; the word is used again on EM-25, EM-09, EM-29 and LM-06) removed; all three stay as ordinary words. Added Bay, Ochre and Pentimento, each an authentic term and each used in the Story; none is taught earlier. Flag for later: RE-04 now repeats Pentimento.
- Facts corrected: the intro dated the paintings "between about 1095 and 1115"; no source consulted gives those years (UNESCO 186 and the Cité de l'architecture 870: end of the 11th or early 12th century; 116: c. 1100), so the date is now given as late 1000s or early 1100s. The intro said "44 of its original 61 scenes survive"; the Cité (870) gives 61 scenes, and 44 is the number of best-preserved scenes Paul Deschamps chose to copy, not the number that survive. The length of 42 meters is the nave's, from 116, now in the notes panel with attribution. Kind changed from "Fresco wall painting" to "Wall painting", since most of the vault was painted a secco (869).
- Intro: no subject list beyond the two books; no claim not in a source.
- Story rewritten in three paragraphs (it had two thin ones, the second describing what the student can see): the building and date of the church and the 61 scenes (164; 186; 870); the laboratory study of 2005–2008 that found fresco in the three western bays and a secco painting on limewash in the six eastern bays, and the palette of ochres and green earth (869); the pentimento in the scene of Cain and Abel and the darkening of the red lead (869).
- Be An Art Historian: the old question asked how each painter organizes a wall "to guide your eye", a composition and preference question, with a review link to LM-06, whose own question already compares composition on a curved wall. New single production question on why the painters might have switched from fresco to a secco; no review link. The study (869) does not say why the method changed, so the question asks students to reason from what the Story tells them.
- Notes panels: the nave length with attribution (116); the setting; the materials and the repainting of the ridge band (869).
- Footnotes: ten anchored notes and a scope note, in reading order. The darkened red lead (869) also explains the strong dark lines named in the "Long figures" feature.
- Sources added: 869 (Hugon and Martos, In Situ 22, 2013, read in full) and 870 (Cité de l'architecture et du patrimoine). creditsOnly set; standard steps. The separate sourceNums.push line for 186 is folded into the card's own list.
- Approved by Rick, 2026-12-15 ("Approve card 7").
- Reopened by Rick the same day ("Revisit card 7: Once again, you answered the question for the student."): the question's wording, "painters working high on scaffolding under a long, curved ceiling", gave students the reasons. At his choice ("Yes, let's go with #1."), it now reads: "Why might the painters have switched from fresco to painting a secco for most of the vault?" The Story states the switch but gives no reason for it (the study, 869, gives none). New rule added to docs/STORY_AND_FOOTNOTE_STANDARD.md: the question must not contain the clues that answer it.

### LM card 8 (LM-07, a feast in the Luttrell Psalter), 2026-12-15
- Words to Know: Illumination removed, because EM card 19 (EM-06) teaches Illuminated. Marginalia replaced with Bas-de-page, the exact term the British Library catalogue uses for this kind of picture (94). Psalter kept. Both terms appear in the Story.
- Facts corrected: the image note said the book has "about 300 parchment pages"; the catalogue (94) gives 309 leaves (618 pages), now in the notes panel with the page size (350 × 245 mm). The intro called the margins "an unusual choice for a book of prayers" and Sir Geoffrey "a wealthy landowner"; neither claim is in a source consulted, and both are removed. The image note no longer describes what the student can see (the servant outside the panel).
- Story rewritten in three paragraphs (it had two thin ones and a general warning): the patron and the inscription "The Lord Geoffrey Luttrell had me made" (94; 95); the bas-de-page scenes and the master painter of folios 145–214 (94); the two facing pages of the meal and the people at the table (94; 871; 872).
- Be An Art Historian: the old question asked why the table top is drawn as if seen from above, which describes what the student can see and asks about a picture convention. New single question on why the artist spread one meal across two facing pages (folios 207v and 208r, 94). No review link.
- Notes panels: page size and leaf count (94); setting; material.
- Footnotes: nine anchored notes and a scope note, in reading order. The dating debate (Agnes alive in the picture, died 1340) is in a footnote (95), not the Story.
- Source 95 (Emmerson and Goldberg) was read only in the summary and first page on Cambridge Core; the card cites only what that text says. The UCC Library blog post mentioned in IMAGE_CREDITS is not cited.
- Sources added: 871 (University of Michigan image record for folio 208r) and 872 (Staffin, MPhil thesis, University of Exeter, 2016). creditsOnly set; standard steps.
- Revised the same day at Rick's request ("We define bas-de-page in the WTF box. Do we need to repeat the definition in the Story?"): the Story no longer repeats the Bas-de-page definition. Psalter is used without a definition. New rule added to STORY_AND_FOOTNOTE_STANDARD.md: the Story uses a Words to Know term without defining it again.
- Question replaced the same day. Rick: "We can do better. I think a grade schooler would answer: "Because it is a long picture and the artist wanted to paint the entire length without running out of room."" He chose the patron question ("Yes, I like the first. Even if the student doesn't get the answer correct, it engages them in the study."): "What evidence can you find in this feast scene that the artist was painting for the man who paid for the book?" So that the Story does not hand over the evidence, the family arms on the wall-hanging (already in footnote 6, from 94) and the view that the friars show the household's piety and generosity (now footnote 8, anchored on "two Dominican friars", 872) were taken out of the Story.
- Feature label: the card data said "Diapered panel", a term no card teaches, but a later line in cards.js already overrode it so students saw "Patterned panel". The label itself now reads "Patterned panel" and the override line was removed (Rick: "Trim and relabel both").
- Approved by Rick, 2026-12-15 ("Approve trims and card 8").

### LM cards 1-6: Words to Know definitions no longer repeated in the Story, 2026-12-15
Rick's rule (card 8): the Story uses a Words to Know term without defining it again. Applied to the approved cards on his word ("Trim and relabel both"). No facts were lost; each cut phrase only repeated the definition in the card's own Words to Know box.
- LM card 1 (LM-01, Pisa): "The bell tower, or campanile, was begun in 1173" now reads "The campanile was begun in 1173".
- LM card 2 (LM-04, Durham): "rib vaults, ceilings of stone held up by a framework of stone ribs" now reads "rib vaults". The next sentence (the stone between the ribs could be thinner and lighter) stays, because it adds a fact.
- LM card 3 (LM-08, Notre-Dame west front): "west façade, the main front," now reads "west façade".
- LM card 4 (LM-02, Bayeux): the sentence contrasting a woven tapestry with the sewn Bayeux pictures was removed; the Words to Know definition of Embroidery makes the same contrast.
- LM card 5 (LM-06, Taüll): the description of the strappo method was removed. The sentence now reads "specialists removed them by strappo and took them to Barcelona", supported by 860 (footnote 6, which also quotes the method).
- LM card 6 (LM-03, Monreale): "Monreale brought together the Western, Islamic and Byzantine traditions that met in Norman Sicily, in a style now called Arab-Norman" now reads "Monreale was built and decorated in the Arab-Norman style"; the footnote anchor moved with it.
- Approved by Rick, 2026-12-15 ("Approve trims and card 8").

### LM card 9 (LM-35, Lorscher Kopf), 2026-12-15
Already approved by Rick as EM-08 and moved to the Late Medieval deck (see "EM card 30 (EM-08, Lorscher Kopf)" above). Checked again against the rules Rick added later the same day.
- Words to Know not defined again: the intro's "joined them with strips of lead called cames" now reads "joined them with cames", and the Story's "held together by lead cames" now reads "held together by cames". The Words to Know box defines a came as a strip of lead.
- Ascending rule: the Story said the shading "modeled the face", but Modeling is taught later, on LM-13. It now reads "soft shading that made the face look rounded".
- Question unchanged: "How would the way this colored glass was made have shaped the way an artist designed a picture like this head?" It holds no clues to its answer, and the Story gives the fact the student needs (color running all the way through each piece of glass, 820) without giving the reasoning.
- Approved by Rick, 2026-12-15 ("Approve card 9").

### LM card 10 (LM-09, Sainte-Chapelle), 2026-12-15
Reviewed against the full Novice standard. Provisional until Rick approves.
- Words to Know: Stained glass (taught on LM card 9, LM-35) and Rib (taught as part of Rib vault on LM card 2, LM-04) were removed as repeats. Gothic is now taught here: the LM deck uses the word from this card onward and no earlier card teaches it (definition from 875). Lancet stays (glossary of 873); MO-11 repeats it and is flagged. Both terms appear in the Story and are not defined again there.
- Intro: the sentence saying that slender columns carry the roof so the walls could become almost all glass was removed, because it answered the new question. The figure of 1,113 scenes moved to the Story.
- Question: the two-part question ("What has taken the place of the wall in this room, and how does that change the height and the light?") was replaced by one production question with one review link, Durham (LM-04), whose massive pillars and walls make a real contrast: "Review Durham Cathedral. What evidence can you find that shows how the builders of this chapel held up its stone vault without thick walls or massive pillars?" The evidence (buttresses outside, between the windows) shows in the second detail photo; the supporting facts (873; 874; 187) are in the footnote on "Stone walls and vault", not in the Story.
- Second detail image added: the 1870s photograph of the outside (SC-Exterior.jpg), from Rick's original links. It was in the first draft and had dropped out of the card data.
- Story: the old two-paragraph override (single-quoted, sourced to 99 and 155) was replaced by a three-paragraph Story at 9th-11th grade sentence level: the relics and their cost (187), the two chapels and the unknown master builder (187), the consecration in April 1248 (876), the Gothic style as it developed in Paris (874; 875), the windows and their 1,113 scenes (873), the scenes too small to read from the floor (873), the three workshops (873), damage and the 1840-1863 restoration (187), two-thirds original glass (187; 873).
- Dating: 187 says built in under seven years; 873 dates the work 1241-1248 and 874 begins it in 1239. The Met essay (877) gives the consecration as April 26, 1246, against April 26, 1248 in 876. Both points are in footnotes.
- Notes panels: window sizes and glass area (873), height to the gable (874), setting, material. Footnotes: thirteen anchored notes and a scope note, in reading order. creditsOnly set; standard steps; guide line no longer names red and blue glass.
- Sources: 99 (Culturez-vous) and 155 (World History Encyclopedia image page) are no longer cited on this card. Added 873 (Centre des monuments nationaux, dossier on the windows), 874 (Cohen 2015, publisher's excerpt), 875 (Getty AAT, Gothic), 876 (Papanicolaou 1980, introduction read in a reproduction), 877 (Boehm, Met essay). 187 kept.
- Flags for later: MO-11 repeats Lancet and Came; LM-31 teaches Relic, a word already explained in the EM-06 Story.
- Revised the same day: Rick asked for the windows-and-restoration paragraph to be "written more clearly; perhaps with fewer compound sentences" and approved new wording ("Use this wording"). It is now two paragraphs with the same facts and footnotes; the last footnote anchor now reads "About two-thirds of the windows still hold their original glass".
- Approved by Rick, 2026-12-15 ("Keep it, approve card 10"); the Durham question stays as written.

### LM card 9 (LM-35, Lorscher Kopf): question replaced, 2026-12-15
- Rick: "Let's ask about production techniques and process technology of the period instead. How about something about joining the cames together and keeping the cames of a consistant diameter, etc." New single question: "Without modern machines, how might medieval craftsmen have made lead cames that stayed the same thickness from one end to the other?" Joining the cames is not asked as a second part (one question only at Novice level); it is covered in the new footnote.
- Rick: "We don't need the student to actually HAVE the answer. In the Novice level, want them thinking about the question." So the Story is unchanged and gives no hint of the method; the rule is added to STORY_AND_FOOTNOTE_STANDARD.md.
- New footnote on "held together by cames" (now footnote 5): casting in moulds as described by Theophilus and Antonio da Pisa, thicknesses, casting flashes planed off, soldering joints with tin-lead solder, from Sarah Brown 2019 (878, added). Theophilus and Antonio were not consulted directly; the footnote says so. No claim is made that any Lorsch lead survives.
- Approved by Rick, 2026-12-15 ("Approve card 9").

### LM card 11 (LM-18, Autun tympanum), 2026-12-15
Reviewed against the full Novice standard. Provisional until Rick approves.
- Words to Know: Mandorla was removed because EM-09 already teaches it. Tympanum and Last Judgment stay; the Tympanum definition no longer uses the word lintel, which no card teaches. Both terms appear in the Story and are not defined again there.
- Intro: rewritten to give the place, the pilgrims and the date only. The old intro described what the student can see.
- Question: the old compare with Taüll (LM-06) on the painted and carved almond frame was replaced, because the mandorla is taught at EM-09 and the answer showed in the picture. A first draft asked who Gislebertus was, with a review link to the Luttrell Psalter; Rick chose a production question instead ("Production question", 2026-12-15). New single question, with no review link because no earlier card makes a real comparison: "When this carving was new, how might the carvers have made the figures’ eyes stand out to pilgrims looking up from below?" The answer (eyes set with blue or black glass paste, and traces of original paint on the Virgin's crown, 879) is in the footnote on "Carved limestone", not in the Story. The Gislebertus debate stays in footnote 3 (160; 879; 880; 881). No scholarly account of how the tympanum's stones were cut and set could be opened (Serexhe's 2005 Freiburg dissertation and Zink 1985 could not be reached), so the question does not ask about that.
- Place of origin text: "was carved above the main door" changed to "stands above the main door", because no source consulted says whether the relief was carved before or after it was set in place.
- Story: the old single-quoted override was replaced by three paragraphs at 9th-11th grade sentence level: pilgrims and the relics of Lazarus (160; 881), the date (879; 160; 112), the Latin warning line (112), the plaster of 1766, the rediscovery in 1837 and the return of Christ's head in 1948 (879). The Gislebertus debate and the dating spread are in footnotes. The word "read" was taken out of the Story.
- Image note: now says the head was knocked off in 1766 and put back in 1948, and that the statue between the doors was replaced in the 1800s (879). Notes panels: scale (tympanum, lower band, three arches), setting, material (limestone, 879).
- Footnotes: seven anchored notes and a scope note, in reading order. creditsOnly set; standard steps.
- Sources: 113 (a blog) is no longer used. Added 879 (French Ministry of Culture, Palissy record IM71003311), 880 (Mariaux, Médiévales 44, 2003), 881 (Seidel 1999, publisher's description; book not consulted). 112 and 160 kept.
- Flags for later: RE-34 repeats Last Judgment, now taught here.
- Approved by Rick, 2026-12-15 ("Approve card 11"), with the question on the figures’ eyes.

### LM card 12 (LM-19, Uta of Naumburg), 2026-12-15
Reviewed against the full Novice standard.
- Words to Know: Naturalism removed, because EM-03 already teaches Naturalistic. Founder figure and Polychrome stay; this is the first card in play order to teach Polychrome, so LM-17 (card 19) repeats it and is flagged. Both terms appear in the Story and are not defined again there.
- "Choir" is not yet taught (LM-22, card 28, teaches it), so "west choir" in the intro, image note and map text became "west end"; the term stays only in quoted footnotes.
- Intro: the sentence saying the sculptor gave her an individual face and a natural gesture was removed, because it described what the student can see.
- Question: the compare with Autun ("How does each artist make a figure look like a particular person, or not?") was replaced by one question. A first draft asked how the statue was fixed in place; Rick chose a question on the paint instead ("Use the paint question", 2026-12-15), then asked for a review link to CL-09 ("Add the Augustus link", 2026-12-15), whose primer notes that its paint traces were confirmed in the 1999 cleaning and that the Vatican's painted replica is disputed: "Review the Augustus of Primaporta. Medieval statues were often painted more than once over the centuries. How might an art historian tell which paint on a statue like Uta is original?" The answer is in the footnote on "remnants of the original paint survive": the Dresden conservation study (883) dates the first paint to the 1200s and a complete repainting to the early 1500s, with further changes in the 1700s-1900s, and describes the methods (stereomicroscope, ultraviolet and infrared light, paint cross-sections from pinhead samples, Raman spectroscopy and X-ray fluorescence). The study reports no findings for Uta alone, so the card says "a statue like Uta". The construction facts (figures carved in one piece with the wall shafts; 162; 882; 189) stay in the footnote on the material.
- Story: the old two-paragraph override was replaced by three paragraphs at 9th-11th grade sentence level: Ekkehard and Uta and their estate (162; 114), the new west end of about 1250 and the workshop (189; 114; 162; 163), the 1249 document (162; 189), the dress of the 1200s (114), the original paint (114; 162), Walter Hege's photographs (114).
- Dating and identity: 114 gives Uta's death as 23 October 1045; 162 says the year is unknown. Both are in a footnote. The old material line said the figures "were also repainted later"; no source consulted says so, and it was removed.
- Footnotes: ten anchored notes and a scope note, in reading order. creditsOnly set; standard steps.
- Sources: 115 (Google Arts & Culture item whose tags list marble and gold leaf, conflicting with 114) is no longer cited. Added 882 (Stefan Bürger, "Die Naumburger Bildarchitektur", PDF of 2016) and 883 (Hochschule für Bildende Künste Dresden, conservation project on the west choir). 114, 162, 163 and 189 kept. Daniela Karl's book on the paint of the founder figures (Regensburg: Pustet) could not be opened.
- Flags for later: LM-17 repeats Polychrome; LM-13 repeats Naturalism (EM-03 teaches Naturalistic).
- Approved by Rick, 2026-12-15 ("Approve card 12"), with the paint question and the review link to the Augustus of Primaporta (CL-09). LM-17 (card 19) must drop Polychrome from its Words to Know when it is reached.

### LM card 13 (LM-27, The Bamberg Rider), 2026-12-15
Reviewed against the full Novice standard.
- Words to Know: Attribute removed, because EM-05 already teaches it. Equestrian and Canopy stay; both appear in the Story and are not defined again there. Polychrome (LM-19) and Relief (CL-10 primer) are already taught; "high relief" appears only in a footnote.
- Intro: the claim that the rider is "the first life-size equestrian statue made since ancient times" was too broad. The building study by Maren Zerbes (884, p. 14) says it is the first life-size stone rider of the Middle Ages north of the Alps; the rider of Saint Martin at Lucca belongs to about the same time (p. 136, n. 333). The sentence describing the crown and the missing weapons was removed, because it described what the student can see.
- Question: "What evidence would you need to settle it?" (identity) was replaced by a production question with no review link: "How might sculptors have built a life-size stone horse and rider that could stay safely on a pillar high above the floor?" The answer is in the footnote on "about 3.5 meters": eight stone pieces, seven surviving, joined with hidden iron dowels, resin glue and mortar; a high relief that depends on the pillar; two brackets, one an older bracket adapted for the figure; the canopy set into the pillar; a technique probably learned at Reims (884, pp. 20-21, 28-29, 135-136, 159).
- Story: the old two-paragraph synthesis was replaced by three paragraphs: the cathedral rebuilt after 1185 and the workshop from Reims (884, pp. 7, 136); setting in the late 1220s and the original position (884, pp. 137-138); first life-size stone rider north of the Alps, height, original canopy, paint (884, pp. 7, 14, 135, 137, 138); first mention as Saint Stephen in 1729, other proposals, Nazi use, wartime protection (884, pp. 23, 137; 165).
- Image note: the unsourced "Traces of color show it was once painted" was replaced; Zerbes says the paint is almost entirely missing (884, p. 138). Setting no longer says "pier", because Pier is taught at LM-22 (card 28).
- Footnotes: fourteen anchored notes and a scope note, in reading order. creditsOnly set; standard steps.
- Sources: added 884 (Zerbes, dissertation, Bamberg 2017, published 2021), read in volume I through the university's reader; 165 (Fozi, MAVCOR) kept. The old filter removing source 131 was taken out, since 131 is no longer listed. The cathedral's own page (bamberger-dom.de) agrees that the figure is pieced from several sandstone blocks and was painted, but gives no colors, so it is not cited.
- Flags for later: none new.
- Approved by Rick, 2026-12-16 ("Approve card 13"), with the production question and no review link.

### LM card 14 (LM-05, Annunciation relief at Conques), 2026-12-16
Reviewed against the full Novice standard.
- Words to Know: Voussoir removed, because EM-21 already teaches it. Relief removed, because the CL-10 primer (Ara Pacis) already teaches it. Annunciation stays; this is its first use in play order, so LM-28 (card 27) and RE-16 repeat it and are flagged. It appears in the Story and is not defined again there.
- Intro: the clause defining the Annunciation (now in Words to Know), the pilgrim sentence (now in the Story) and the sentence describing how the figures lean and gesture (what the student can see) were removed. The date "between about 1105 and 1115" was the tympanum's date, not a firm date for this panel, so the intro now says "the early 1100s" (90, §2).
- Question: "Gabriel leans toward Mary... How does their way of standing help tell the story?" opened by describing the picture and leaned toward appreciation. New single question, with no review link because no earlier card makes a real comparison: "How might an art historian tell whether this relief was made for the spot where it sits today, or moved there from somewhere else?" The answer is in the footnote on "about 6 meters": disturbed masonry above the window sills; the panel's size against the 3.50 x 1.40 m wall between the west doors (Rascol's and Pentcheva's proposal); the 1835 view by Nodier, Taylor and de Cailleux showing it inside; the opposing view of Sauerländer 2004 and Vergnolle et al. 2011 (not consulted); and the stone types that mark building campaigns (885). No scholarly account of how the panel was carved or set in place could be found, so a production question was not possible; the question is about evidence for the panel's placement instead.
- Story: the old two-paragraph override, which talked about the photographs, was replaced by three paragraphs at 9th-11th grade sentence level: Sainte-Foy, the theft of her relics from Agen in 866 and the pilgrims (90, §§1, 7); the date from the scroll lettering, the Luke quotation and the attribution to one master with the west tympanum and the Isaiah and John reliefs, given as Pentcheva's view (90, §§2, 6); the panel's present height and the figure behind Mary (90, §§2, 7; 91). The word "martyr" is avoided in the Story because BA-09 teaches it; it appears only in a footnote quotation. The location debate is in footnotes only.
- Image note: the height "about 2 meters" corrected to "about 2.1 meters" (90, §2); the note now names the north transept wall (see IMAGE_CREDITS). Notes panels: scale (2.1 x 1.35 x 0.35 m, 90), setting (north transept), material (limestone, 91).
- Footnotes: eleven anchored notes and a scope note, in reading order. creditsOnly set; standard steps. "Pier" is not used, because LM-22 (card 28) teaches it.
- Sources: 90 and 91 kept. Added 885 (French national heritage inventory record IA12000102, by Claire Fournier, survey 2008).
- Flags for later: LM-28 and RE-16 repeat Annunciation; LM-10 still links back to this card ("Review the carved figures at Conques"), which remains valid.
- Rick asked (2026-12-16, "Move both to footnotes") for Pentcheva's view of who carved the relief and the debate over the figure behind Mary to move from the Story into footnotes. The Story now says only that the west tympanum was carved at about the same time, and that some details are hard to see from the floor. The attribution (90, §6) joins the footnote on the tympanum's date; the identification of the figure (servant, Sainte-Foy, or the priest of the Protevangelium; 90, §7; 91) is in its own footnote. Nothing was cut. The answer footnote on "about 6 meters" is unchanged and is now footnote 7; the card has ten anchored notes and a scope note.
- Approved by Rick, 2026-12-16 ("Approve card 14"), with the question on whether the relief was made for its present spot and no review link.

### LM card 15 (LM-10, jamb figures at Reims), 2026-12-16
Reviewed against the full Novice standard.
- Words to Know: Contrapposto removed, because the CL-03 primer (Doryphoros) already teaches it. Drapery and Jamb figure stay; this is the first use of each in play order. Both appear in the Story and are not defined again there. The Jamb figure definition said the statue stands "beside the main door"; this row is on the north doorway, so the definition now says "set against the jamb, the side wall of a doorway, on a Gothic church". CL-07 teaches Wet drapery, a narrower term, so Drapery is not a repeat.
- Intro: the claim that Archbishop Aubry de Humbert laid the first stone in 1211 rested only on Hérodote (156), which is not scholarly; no scholarly source consulted names him or a first-stone ceremony, so it was removed. The sentence describing how the figures stand, tilt their heads and wear deep folds described what the student can see and was removed. The intro now names the north doorway of the west front (887).
- Identification: the old card called the work "Standing statues (west front)". The Art in the Christian Tradition record (887) identifies the row as the right jamb of the north portal and names the figures; the card now says so (see IMAGE_CREDITS).
- Question: "Review the carved figures at Conques. What do these figures do with their bodies and their cloth that is different?" asked the student to describe what can be seen. Replaced by a single production question, with no review link. The first replacement, "How might sculptors have set such large statues in place beside the doorway?", was set aside because it was too close to the question on LM card 13 (the Bamberg Rider), and Rick chose (2026-12-16, "I actually like question #2") "How might the work on these statues have been divided among the sculptors of one workshop?" Its answer is in the footnote on "came from different workshops and worked in different styles": Peter Kurmann (896, pp. 29-30) proposes that each team was led by a head of workshop who set the subjects with guidance from the clergy, sketched out the reliefs and statues and gave the team a shared stock of models and drawings, with the best sculptors as foremen over two or three stone carvers; no written source describes these workshops (p. 23). The findings on setting the statues in place stay in the footnote on "carved by many sculptors over several decades": Kurmann (reported by Prache, 886, pp. 450-451) found that only the jamb statues are not tied into the wall, so they are removable and even interchangeable, while the other carvings were set as the wall rose; fifteen statues were made before work on the west front began; the statues, up to 3.5 meters tall, were pieced from several blocks (884, p. 136); some sculptures were moved (190).
- Story: the old two-paragraph override, which told the student to compare poses and drapery, was replaced by three paragraphs at 9th-11th grade sentence level: coronations, the fire of 1210 and the start in 1211, and the late start of the west front (190; 888, p. 334; 886, p. 451); many sculptors from different workshops, the antique-style group and the Roman carvings at Reims, and the identification of Saint John (886, p. 451; 884, p. 136; 887); World War I damage, the Rockefeller-funded restoration, the 1938 reopening and paint traces (190). Dating and workshop debates are in footnotes only. "Façade" (LM-24), "choir" and "pier" (LM-22) and "martyr" (BA-09) are not used.
- Notes panels: scale (larger than life, up to 3.5 meters; 190; 884), setting (right side of the north doorway; 887), material ("Stone, originally painted"). The old material line was general and unsourced.
- Footnotes: fourteen anchored notes and a scope note, in reading order. creditsOnly set; standard steps.
- Sources: 156 (Hérodote) and 100 (Kohl, a record of the central portal, not this row) are no longer cited; the separate line adding 190 was folded into sourceNums. Added 886 (Anne Prache, review of Peter Kurmann's study of the west front, Bulletin Monumental 1991), 887 (Art in the Christian Tradition record 27164) and 888 (Anne Prache, "Le début de la construction de la cathédrale de Reims au XIIIe siècle", Bulletin de la Société nationale des Antiquaires de France 2002, published 2008). 190 and 884 kept. Added 896 (Peter Kurmann, "Mobilité des artistes ou mobilité des modèles?", Revue de l'Art 120, 1998) for the answer to the question. Kurmann's book and Demouy and Sauvageot (2000) were not consulted directly.
- Flags for later: BA-09 repeats Drapery; RE-02, RE-15 and NR-10 repeat Contrapposto (taught in the CL-03 primer).
- Approved by Rick, 2026-12-16 ("Approve card 15"), with the question "How might the work on these statues have been divided among the sculptors of one workshop?" and its answer in footnote 6 (Kurmann, 896).

## 2026-12-16 — Group A re-check: corrections to six approved cards

Rick asked (2026-12-16, "Re-check the top 14", then "Start with Conques") for the most-used claims on approved cards to be checked against scholarly sources. Each correction below was previewed and approved by Rick separately.

- LM card 14 (LM-05), Conques Annunciation: material line now "Stone, originally painted"; footnote 4 adds Deschamps's dating by letter forms (889, pp. 182–184); footnote 7 (the answer) adds Deschamps (planned as part of the building, 889, pp. 177–179) and Erlande-Brandenburg (from the choir screen, demolished 1840; 890, p. 242); footnote 8 cites Deschamps directly on the servant (889, p. 178); footnote 10 gives the paint traces (889, p. 178); scope note updated. Rick: "Fix the date wording": the Story now says the relief was carved "in the early 1100s" and the tympanum "at about the same time"; the exact years are in footnotes 4 and 6. Sources 889, 890 added. Approved ("Approve Conques").
- LM card 6 (LM-03), Monreale: the size line's 11-meter span (educational website only) replaced by "The figure of Christ fills the whole half-dome of the cathedral's main apse" (Brodbeck, 891, pp. 23, 25). Source 86 no longer cited on this card. Approved ("Approve Monreale").
- LM card 12 (LM-19), Naumburg: footnote 2 names all three death years given for Uta: 23 October 1045 (114), 1046 (189, pp. 53–54), unknown (162). The sandstone line (footnote 10) still rests on 114 alone. Approved ("Approve Naumburg").
- LM card 11 (LM-18), Autun: footnote 7 adds Quarré on the black shale-dust paste in the drilled irises of the capitals, tomb statues and Eve, and the chalky oolitic limestone (892, pp. 173–174). Rick: "Add the 1950 source too": footnotes 4 and 5 add Salet (893, p. 209) on Christ's head, sawn off in 1766, kept in the Autun museum and put back. Approved ("Approve Autun").
- LM card 7 (LM-20), Saint-Savin: size line now "Each painted band runs about 42 meters (138 feet) along the vault of the nave"; footnote 9 cites Baschet's 168 meters in four registers (894, p. 167), gives the 42 meters as derived from that total, and marks the 6-meter width as unconfirmed. Approved ("Approve Saint-Savin").
- CL-09, Augustus of Primaporta: the Story and caption no longer state that the marble copies a bronze; the Story says "many scholars think the marble copies a lost statue in metal." The footnote gives Petit's account of the precious-metal original, the competing dates, Heintze's view, and Petit's argument that the marble is the original, made under Tiberius (895, pp. 237–238, 253); scope note updated. Approved ("Approve Augustus").
- Card 15 (LM-10 Reims) is not part of this group; it was reviewed separately and approved by Rick on 2026-12-16 ("Approve card 15").

### LM card 7 (LM-20, Saint-Savin nave vault): sharper main photo, 2026-12-16
Rick found that the Magnifier showed only a blur on the main photo ("Find a sharper photo").
- Main photo: Gerd Eichmann's 2008 photo (shown at 1,600 x 1,067 px; soft even at full size) replaced by MOSSOT's 2010 photo, CC BY-SA 4.0, file SaintSavin-Vault-Mossot.jpg at 3,222 x 2,182 px (see IMAGE_CREDITS). Other candidates considered: GuyFrancis 2011 (4,081 x 2,499 px, CC BY-SA 3.0, wider view with smaller scenes) and the Eichmann file at full size (3,072 x 2,048 px, still soft).
- Click zones redrawn for the new photo: Registers and Earth colors each accept the three full bands; Long figures accepts three groups of standing figures in the middle band.
- Alt text: the medallion strip of the old photo is gone; the text now says the far side of the ceiling appears upside down, and describes the ship, the leafy strip and the bare plaster.
- Image note: now says the photo looks straight up, so the scenes on the far side appear upside down, and that lost paint leaves bare plaster.
- Credit line: MOSSOT, CC BY-SA 4.0.
- The small crop beside the detail photo now centres on the lower band (28%, 88%), because the ark now appears in the main photo. The ark detail photo is kept.
- Story, question, Words to Know and footnotes unchanged.
- Approved by Rick, 2026-12-16 ("Let's use it, commit and push it live").

## 2026-12-16 — Group B re-check: corrections to four approved cards

Rick asked (2026-12-16, "Okay, let's start revising your Group B problems") for the four corrections found in the Group B re-check to be made, one card at a time.

- EM card 4 (EM-10), Junius Bassus: footnote 3 said the father was praetorian prefect "from 318 to 331", from the Judaism and Rome database (14). Chastagnol (897, pp. 338–339) shows that the dedication of 364 gives the prefecture as fourteen years and the consulship as 331, and that the term began between 1 March 317 and 323, so 318 to 331 is only one possibility. Footnote 3 now says he was consul in 331 and praetorian prefect for fourteen years, beginning between 317 and 323. The Story is unchanged. Source 897 added. Approved by Rick, 2026-12-16 ("Approve Junius Bassus").
- EM card 31 (EM-33), Plan of Saint Gall: the intro said the plan "was drawn in the 820s" and the Story "This drawing was made in the 820s", which leaves out 819, a year given by the Abbey Library (829), the Historisches Lexikon der Schweiz (830) and Heitz. Heitz (898, p. 172) argues that the plan is an original drawn at Reichenau and dates its sending "probablement 819 ou 820." Intro and Story now say "about 820"; footnote 1 (anchor now "This drawing was made about 820") adds Heitz's dating and his view that the plan is an original. Source 898 added. At Rick's request (2026-12-16, "Change date line too"), the date line changed from "about 820–830 C.E." to "about 820 C.E." so that it matches; the timeline marker on the card is worked out from this line and now sits at 820. The older draft in the "EM Cards/EM-33" folder, which the site does not load, was left as it was. Approved by Rick, 2026-12-16.
- LM card 2 (LM-04), Durham: the scope note (footnote 15) called "the year the main body of the church was finished" unresolved, citing 1128 for the nave walls and 1133 for the nave vault (849), 1130 (87) and 1133 (88). Bilson (899, pp. 9 and 24) settles it: the chronicle says Bishop Ranulph Flambard, who died in 1128, had raised the nave walls up to the vault, and the nave was finished between 1128 and 1133; Salet (900, p. 62), summarizing Bony, says later work changes nothing in Bilson's chronology, which all accept. The 1130 of source 87 is a rounding, not a rival date. The scope note now states the nave dates as settled and keeps the Galilee date (c. 1175 or 1189) as unresolved; the rest of the note is unchanged. The Story already says the nave was built up to the vault by 1128 and the stone ceiling finished by 1133, so it is unchanged. Sources 899 and 900 added. Approved by Rick, 2026-12-16 ("Approve Durham").
- LM card 3 (LM-08), Notre-Dame, Portal of Saint Anne: footnote 6 rested on the Théophile database (855), which cites Sauerländer (not consulted), for the claim that the angels and foliage strips at the top were added in the thirteenth century, and gave 48 of 71 twelfth-century voussoirs from Théophile (856) and the Clark and Ludden abstract (857). It now rests on Kasarska (901, p. 184; the mid-twelfth-century tympanum and upper lintel, and the molded bands and the lunette with two angels added at the thirteenth-century assembly) and Salet 1970 (902; the upper lintel refitted and the doorway widened during assembly, p. 241; the older parts dated 1150–1165, p. 242). It reports both counts of the figured voussoirs, since they disagree: 48 twelfth-century in Théophile (856) and in Clark and Ludden's abstract (857, of 71), against 38 twelfth-century and 23 thirteenth-century, keystones included, in Kasarska citing the same article (901). The sentence saying the added pieces fill the space between the rounded top of the carving and the pointed arch was dropped, since neither new source says it. Source 855 removed from this card's list (no longer cited); sources 901 and 902 added. The Story ("about fifty years older") still fits and is unchanged. Approved by Rick, 2026-12-16 ("Approve Notre-Dame").

## 2026-12-16 — Group C re-check: corrections to four approved cards, and a repair to the sources file

Rick chose four of the changes found in the Group C re-check (2026-12-16, "Approve 1, 2, H, J"), then approved the wording and the Pantheon date line (2026-12-16, "Approve, use 112–126").

- LM card 14 (LM-05), Conques Annunciation: footnote 7 (the answer) now ends with Deschamps's figure for the height of the transept sculptures, about 8 meters, against 3.5 meters for the west tympanum, and his argument that the figures were lengthened to be seen from below (889, p. 180). The Story keeps "about 6 meters" (90).
- EM-28, Santa María del Naranco: footnote 17 (distance from Oviedo) rested only on the interpretation centre (67). It now cites Stefania Mele (803, p. 650), already on the card, for "about 3 km", with 67 as agreeing.
- CL-14, Pantheon: footnote 2 adds Christopher Siwicki, "Defining Rome's Pantheum" (2019) (903, p. 270), who follows Hetland for a start under Trajan but puts completion about 125/126; scholars therefore place the finish between about 123 and 126. The object line, the main image caption and the Classical card list change from "circa 112–125 C.E." to "circa 112–126 C.E." The Story ("finished under his successor Hadrian in the 120s") is unchanged.
- CL-16, Roman basilica: footnote 7 credited the Latin about Vespasian's Temple of Peace to Paolo de Angeli (1621). The words are Paul V's own inscription on the base of the 1614 column, which de Angeli's book engraves on the plate of the column. The footnote now says so and cites the plate at the Pitts Theology Library (904). Latin and translation unchanged.
- New sources: 903 (Siwicki 2019), 904 (de Angeli 1621, plate "The Column of the Virgin", Pitts Theology Library).
- Repair: content/sources.js had been missing the comma after source 890 since the Group A update, so the file did not load and the Sources page had no list. The comma is restored; every file in content/ now loads.

## 2026-12-16 — LM deck, play-order cards 16 to 35 (overnight batch for Rick's review)

Rick asked (2026-12-16) for the rest of the LM deck, play-order card 16 to the last card, skipping the VOC, Compare & Contrast and Case Review cards, to be reviewed overnight without stopping for approval, with each card kept separately approvable. Nothing in this batch is approved until Rick says so.

### LM card 16 (LM-11), Pisa Baptistery pulpit
- Words to Know: Classical removed (taught at EM-03 and CL-02); Spandrel added. Pulpit and Trefoil arch kept; the pronunciation guide on Trefoil arch removed.
- Intro: now one sentence. The claim that the pulpit's program draws on a sermon by Archbishop Federico Visconti is removed, because no source on the card supports it.
- Question: the review link to Reims and its comparison question are replaced by a single question about what the pulpit looked like when new; the answer (Graber on the colored backgrounds, gilding and inlaid eyes) is in the footnote on the material line.
- Story rewritten from Graber 1911, Vasari (de Vere translation) and Smarthistory; 13 footnotes; scale line now gives the V&A cast's height.
- Steps changed to the current model; bottom line now credits only.
- Sources: new 905 (Graber), 906 (V&A cast record), 907 (Vasari, de Vere vol. 1), 908 (Smarthistory). 101 and 157 are no longer linked from this card.

### LM card 17 (LM-12), Cimabue, Santa Trinita Maestà
- Words to Know: Tempera (taught at EM-09) and Byzantine (taught at EM-12) removed; Prophet removed as a Bible word rather than an art-history term; Altarpiece added (previously first taught at LM-28). Maestà kept.
- Intro now one sentence. Image note corrected from 385 cm to 384 cm, the Uffizi's figure.
- Question: the review link to the Pisa pulpit and its comparison question are replaced by a production question on preparing a gold-ground panel; the answer (Cennini's steps) is in the footnote on the material line.
- Story rewritten from the Uffizi record and online story and from Vasari; 13 footnotes.
- Sources: new 909 (Cennini, Herringham translation). Source 907 (Vasari, vol. 1) now cites the whole volume, with page numbers in the footnotes.
- Revision (Rick, 16 Dec 2026): the Story no longer tells the student where the four Old Testament figures are or that they hold scrolls; the names and the meaning of their texts stay. The footnote on the unusual placement now follows the Uffizi record's wording: what the record calls rather unusual is the depiction of Old Testament prophets under the throne.
- Revision (Rick, 16 Dec 2026): Gold leaf added to Words to Know, moved here from LM-17 so it is taught at the first gold-ground panel. The material line now reads "Tempera and gold leaf on wood." (its footnote anchor moved with it) and Feature A's text says "a flat background of gold leaf".
- Revision (Rick, 16 Dec 2026): question replaced. It no longer asks how the gold background was made but how gold leaf itself was made, starting from Cennini's 100 leaves from one gold coin. The answer footnote on the material line now opens with Theophilus, book 1, chapter 24 (946), dated by a German copy of 1150-1200 in the British Library (947), and Cennini, chapter 139; the earlier Cennini account of the background follows unchanged. The Gold leaf definition no longer says "hammered", which gave part of the answer.

### LM card 18 (LM-13), Giotto, Lamentation, Arena Chapel
- Words to Know: Naturalism removed (EM-03 teaches Naturalistic); Modeling removed here so that LM-30 (card 31), which also lists it, is the card that teaches it. Lamentation kept. The word naturalism is still used in the Story, for VOC-07, which follows this card.
- Intro now one sentence.
- Question: the review link to Cimabue and its comparison question are replaced by a production question on how a large fresco was divided up; the answer (Cennini on a day's plastering and blue added in secco, and Capanna on the chapel's blue areas) is in the footnote on the material line.
- Story rewritten from the City of Padua pages, Smarthistory and Capanna (ICR); 11 footnotes.
- Sources: new 910 and 911 (City of Padua), 912 (Capanna), 913 (Smarthistory part 1). 158 and 159 are no longer linked from this card.
- Revision (Rick, 16 Dec 2026): a photo of the whole inside of the Arena Chapel (José Luiz Bernardes Ribeiro, CC BY-SA 4.0) is added as a second detail image. It replaces the automatic close-up crop of Mary with the body of Christ, which only repeated part of the main image.
- Revision (Rick, 16 Dec 2026): the angels detail is shown smaller, beside the chapel interior photo on one row at equal height. app.js gains LM-13 in its list of paired detail images and one line that sets the two column widths for LM-13 only.

### LM card 19 (LM-17), Gero Cross
- Words to Know: Polychrome removed (taught at LM-19); Ottonian added. Crucifix and Gold leaf kept.
- Intro now one sentence. The height of 1.88 m in the intro and image note had no source; the image note and scale line now say "more than 6 feet (1.8 m)", from Maclean (110).
- Question: the review link to Giotto and its comparison question are replaced by a production question on how a large wooden figure was made; the answer (Mercier 2019 on separate arms joined with tenons, hollowed backs and the heart of the trunk) is in the footnote on the material line.
- Story rewritten from the Archdiocese of Cologne, the Met's essay, Thietmar's chronicle (book 3, chapter 2) and Maclean; 14 footnotes.
- Sources: new 914 (Archdiocese of Cologne), 915 (Met, Sorabella), 916 (Thietmar, ed. Kurze 1889), 917 (Mercier, Medievalista 2019), 918 (Cologne Cathedral chapter). 111 is no longer linked from this card.
- Revision (Rick, 16 Dec 2026): Feature B "Closed eyes" removed, because the main image has no close view of the face; replaced by "A Latin dedication", with zones on the inscribed oval plaque above the cross and the inscribed base. Dehio (944, p. 588) and Lauer (945) date the marble frame to 1683 (gift of Canon Heinrich Mering), so the Story, image note and footnote now say 1683. Question replaced, at Rick's request, by a history question (why the clergy kept the old crucifix when it was moved into the new cathedral about 1270); evidence in the footnote on Gero's burial place. Dehio's note that the figure is hollowed moved from the scope note to the material footnote; the INRI plaque's date added to the scope note as unresolved.
- Revision (Rick, 16 Dec 2026): the Story said Gero placed "a fragment of the cross on which Christ died" in the crack, which read as if it were certainly genuine. It now says "a relic that was believed to be a piece of the cross on which Christ died", and the footnote quotes Thietmar's words, partem unam salutifere crucis (book 3, chapter 2).
- Revision (Rick, 16 Dec 2026): the Story used "reliquary", which is not taught until LM-31. It now says the figure was a container for sacred objects and that, of all the Ottonian containers made for such objects, statues like this one were the most original. "Relic" stays (explained at EM-06).
- Revision (Rick, 16 Dec 2026): Words to Know now Crucifix, Reliquary, Ottonian (Gold leaf moved to LM-12; Reliquary moved here from LM-31). The Story now says the figure itself was also a reliquary and that, of all the reliquaries made in Ottonian times, statues like this one were the most original.

### LM card 20 (LM-16), Wilton Diptych
- Words to Know: Diptych removed (taught at EM-14). Emblem replaced by Livery badge, the term the National Gallery's catalogue uses, with a shorter definition. Ultramarine kept; its unsourced claim that a pound cost more than a laborer's yearly pay is removed.
- Intro now one sentence; it no longer describes the angels and their badges.
- Question: the review link to Cimabue and its two-part question are replaced by one production question on how ultramarine was made; the answer (Cennini, chapter 62) is in the footnote on the material line.
- Story rewritten from the National Gallery's 2024 catalogue entry (Gordon, with Billinge, Howard and Beard) and Cennini; provenance and dating debates moved to footnotes; 15 footnotes. Image note now says the 53 cm height includes the frame.
- The gold clue no longer redefines gold leaf, which LM-17 teaches.
- Sources: no new numbers. 142 (Gordon 2015) and 109 are no longer linked from this card; the separate `LM16.sourceNums.push(191)` line is folded into sourceNums.
- Revision (Rick, 16 Dec 2026): Rick asked for fewer production questions and for a question about pigment grinding in general rather than ultramarine alone, then chose a question on workshop training: "Cennino Cennini wrote that a young painter’s training in a master’s workshop began with grinding colors, years before painting a picture. Why might a workshop have started its newest members with this job?" The material-line footnote now opens with Cennini, chapter 104, p. 87 (the training years), Herringham's note on the twelve-year binding, and chapters 35–36, pp. 29–31 (how colors were ground); the ultramarine account follows. A question on why long grinding helps some colors and harms blues is held for a higher level.

### LM card 21 (LM-14), Ambrogio Lorenzetti, Effects of Good Government in the City
- Words to Know: Patron removed (taught at EM-02); Civic removed as everyday English rather than an art-history term. Personification kept, with an example that fits this room (Peace or Justice) in place of a winged woman.
- Intro now one sentence; it no longer describes what the wall shows.
- Question: the review link to Giotto and its question are replaced by one production question on why some colors went on after the plaster dried; the answer (the 2022 restorers' finding of oil and tempera passages, and Cennini's list of colors that cannot be used in fresco) is in the footnote on the material line.
- Story rewritten from Smarthistory, the Fondazione Musei Senesi record and Suggi (Finestre sull'Arte, 2022); 14 footnotes. Scale line now gives the room's size.
- Sources: new 919 (Fondazione Musei Senesi, Google Arts & Culture). 140 (Starn 1994) is no longer linked from this card.

- Revision (Rick, 16 Dec 2026): Crenellation added to Words to Know, because the city scene shows many crenellated walls and towers. No earlier card teaches it, and no later card teaches it either. The towers feature now says many of the buildings are topped with crenellations.
### LM card 22 (LM-21), Chartres Cathedral, nave
- Words to Know: Rib vault removed (taught at LM-04) and Clerestory removed (taught at EM-11); both are still used in the Story. Pointed arch kept and taught here, with its unsourced line on how the arch carries weight removed. Triforium added.
- Intro now one sentence. Vault height given as 121 ft, the conversion of the cathedral's 37 m (it was 120 ft).
- Question: the review link to Durham and its two-sentence question are replaced by one production question on how masons put up the vault ribs; the answer (Viollet-le-Duc on centering and setting the keystone first) is in the footnote on the material line.
- Story rewritten from the cathedral's own website and UNESCO; 13 footnotes.
- Sources: new 920 (Cathédrale de Chartres) and 921 (Viollet-le-Duc, vol. 3). 118, 119 and 143 are no longer linked from this card. The separate `LM21.sourceNums.push(195)` statement is removed (195 is now in sourceNums); the LM23 statements on the same line are unchanged.

### LM card 23 (LM-23), Borgund Stave Church
- Words to Know: Interlace removed (taught at EM-06). Stave kept. Finial kept, with its unsourced line comparing the dragon heads to Viking ship prows removed; the same comparison is removed from the dragon-head clue.
- Intro now one sentence. The claims that the carpenters drew on their grandfathers' longship skills, that the posts are pine, and that the carvings use a pre-Christian "decorative language" are removed, because no source on the card supports them.
- Image note: the unsourced line on tar coatings is replaced by the sourced fact that some dragon heads are later copies.
- Question: the review link to Durham and Chartres and its three-sentence question are replaced by one production question on how the frame was raised; the answer (the Technical University of Munich study of 2018–2019) is in the footnote on the material line.
- Story rewritten from Store norske leksikon (Leif Anker), the National Trust of Norway and NTNU's report on the tree-ring dating; 12 footnotes.
- Sources: new 922 (Store norske leksikon), 923 (Norwegian SciTech News), 924 (National Trust of Norway news, 2021). 122 and 145 are no longer linked from this card. The separate LM23 sourceNums filter-and-push statement is removed (196 is now in sourceNums).

- Revision (Rick, 16 Dec 2026): the Story now defines dendrochronology briefly where it first appears ("the dating of wood by its yearly growth rings"). EM-22 teaches the term in its Words to Know; this is a reminder, worded like the Oseberg card's.
- Revision (Rick, 16 Dec 2026): the carpenter question is replaced by a history question on the dragon heads: "Many people today think the dragon heads on Norway’s stave churches were left over from the Viking age, before Norway became Christian. Why might art historians doubt that idea?" The answer is in the dragon-head footnote: Anker (922) on Urnes-style traits, the comparison with church-shaped reliquaries and the doubtful pagan-survival view; new source 948 (Norwegian SciTech News, 2019) on the dragon as a Christian image of evil, absent from pre-Christian Scandinavian art. The Munich study stays in the material-line footnote. The scope note now lists the meaning of the dragon heads as unresolved.
### LM card 24 (LM-26), Tomb effigy of Eleanor of Aquitaine
- Words to Know: Patron removed (taught at EM-02). Effigy and Gisant kept.
- Intro now one sentence. The line that Eleanor chose "how she would be seen for the rest of time" and the contrast with Henry's closed eyes are removed from the intro and question; her commission of the effigies is now sourced to the abbey.
- Question: the review link to Uta of Naumburg and its three-sentence question ("Why a book?") are replaced by one question on telling the oldest layer of paint; the answer (Stothard's 1816 observation of three or four layers of paint and gilding, and Bromilow on the 1846 restoration) is in the footnote on the material line.
- Story rewritten from English Heritage, the abbey's site, Bromilow (Church Monuments Society) and Stothard and Kempe's Monumental Effigies; 12 footnotes. Scale line now gives the monument's size.
- Sources: new 925 (English Heritage) and 926 (Stothard and Kempe). 129 now names its author, John K. Bromilow, and its date, August 2010. 147 (Turner 2009) is no longer linked from this card.

### LM card 25 (LM-15), Nicholas of Verdun, Verdun Altar
- Words to Know: Enamel removed (taught at EM-15) and Register removed (taught at EM-10). Typology kept, with a definition that no longer uses the word "reading".
- Intro now one sentence. Its count of "forty-five enamel scenes" is removed; the abbey gives 51 plates today, six of them added after the fire of 1330.
- Question: the review link to the Sainte-Chapelle glass and its question are replaced by one production question on setting glass into metal; the answer (champlevé enamel, from Interguglielmi and the V&A) is in the footnote on the material line.
- Story rewritten from Klosterneuburg Abbey and Interguglielmi (Finestre sull'Arte); 12 footnotes.
- Sources: new 927 (V&A, champlevé enamelling). 141 (Gauthier 1972) is no longer linked from this card.

- Revision (Rick, 16 Dec 2026): Rick asked for a history question instead of another production question, and for HOW rather than why. New question: "In the 1170s, long before printed pictures or photographs, how might a goldsmith have come to know the art of ancient Greece and Rome?" The answer is in the footnote on the Story's last line: the Metropolitan Museum's The Year 1200 (new sources 949, Hoffmann, and 950, Deuchler ed., with Greenhill): Nicholas's sources are unknown; ancient and Byzantine art reached the north through portable objects (ivories, metalwork, manuscripts), Byzantine art, ancient monuments in Rome and former Roman lands, and earlier medieval copies. The champlevé account stays in the material-line footnote. Scope note updated.
### LM card 26 (LM-24), Doge's Palace, lagoon front
- Question: the two-link closing (Durham, Chartres; how builders wanted people to feel) is replaced by one method question on telling the 1870s copies among the arcade capitals from the originals. Answer in the material-line footnote (Museo dell'Opera 929, Italian guide 930, Ruskin 928). Review links removed.
- Words to Know: Façade removed (taught LM-08); Doge removed from the box and explained in the Story; Tracery added (not taught elsewhere); Loggia kept.
- Intro cut to one sentence; the unsourced "three worlds" and "heaviest wall on top" claims removed.
- Story rewritten from the museum (198, 124, 929), Ruskin's Stones of Venice vol. 2 (928) and the Carpaccio lion page (201): 1340 decree, the hall the arcades were built to carry, plague and 1362 order, Guariento 1365, first meeting 1419, Baseggio and Calendario, fires and the repair debate, the 1875 restoration, the lion.
- Second detail caption changed from "the doge and lion are a nineteenth-century replacement" to a neutral description: the replacement rests on source 202 (UNT Digital Library), which showed a verification screen this pass and could not be read. Restore if confirmed.
- Sources: 146 (Howard, not consulted) and 202 dropped from the card; the two extra sourceNums lines (push 201,202; filter 125/push 198) removed. New 928–930.
- Process fix in the same batch: the Story text of LM-21, LM-26 and LM-15 contained "&rsquo;", which the Story renderer escapes and would show literally; replaced with ’ in those cards' own commits.

### LM card 27 (LM-28), Simone Martini and Lippo Memmi, Annunciation
- Question: the review-link question (Giotto's Lamentation; "which would a person kneeling ... have found more convincing, and why?", two-part and preference-like) replaced by one production question on raised letters on gold. Answer in the material-line footnote: Uffizi (raised inscription) and Cennini ch. 124 (gesso relief on panels), with a note that no technical study of this panel was found.
- Words to Know: Annunciation (LM-05) and Altarpiece (LM-12) removed; Gold ground kept with a shorter definition (the unsourced "set holy figures apart" sentence removed); Punchwork added (not taught elsewhere).
- Intro cut to one sentence; the "Most earlier painters showed Mary quiet" comparison and the description of the figures removed.
- Story rewritten from the Uffizi (132), the ICCD national catalogue record (932), Finestre sull'Arte (931) and Cennini (909): signature, workshop and shares, the altar and saints, gold and punchwork, the move to Castelvecchio, the 1799 transfer, the nineteenth-century frame, wartime storage and the 2000-2001 restoration.
- Size added from the ICCD record (265 x 305 cm with frame); the Uffizi's 184 x 168 cm noted as the central panel.
- Not used: Finestre's statement that the Virgin holds the olive branch (the angel holds it). Sources: 148 (Martindale, not consulted) dropped; the LM28 part of the shared filter line removed. New 931-932.

- Revision (Rick, 16 Dec 2026): Gold ground removed from Words to Know, because earlier altarpieces, including Cimabue's (LM-12, which teaches Gold leaf), already cover the idea. Punchwork remains. The Story now says the workshop covered the background with gold leaf. No earlier card teaches Gold ground; RE-17 and RE-30 still list it.
- Revision (Rick, 16 Dec 2026): Rick asked for a Story sentence on specialists who travelled with their punches to work for several studios. No source consulted describes such specialists. The Story now says, as far as the sources go, that a painter's handbook of about 1400 counts stamping among every painter's skills, that punches changed hands (lent, sold, passed down), and that scholars use matching punch marks to trace workshops. New footnotes cite Cennini (909, ch. 4 and 140), Polzer's caa.reviews review of Frinta (951) and Kanter and Palladino, Yale catalogue no. 54 (952). Scope note adds the outside-craftsman question as unresolved. Searched: Polzer review; Yale Sienese catalogue; National Gallery Technical Bulletin (Fungai); the Florence punch-mark archive (omeka.sagas.unifi.it). Not used: erudit.org RACAR 1985 and the Heidelberg Mitteilungen article (verification pages); caareviews.org could not be reopened this time (blocked), so the Polzer wording rests on the earlier reading.
### LM card 28 (LM-22), Beauvais Cathedral, choir
- Question: the review-link question (Chartres; "what did they gain, and what did they give up?", two-part, answered by the "doubled supports" clue) replaced by one method question: how historians and engineers might work out why the vault fell. Answer in the material-line footnote: Viollet-le-Duc's analysis (933) and Como's structural analysis (121, abstract).
- Words to Know: Choir, Pier and Flying buttress kept (first taught here); Choir definition shortened.
- Vault height corrected from about 47 m (155 ft) to 48.2 m (158 ft), as given by the cathedral (120), in the intro, image note and scale line.
- Intro cut to one sentence; the "tallest church in the world" aim and the list of Gothic ideas removed as unsourced.
- Story rewritten from the cathedral's site (120): Milon de Nanteuil, choir about 1240-1260, the 1284 fall, rebuilding to about 1340-1347 with intermediate piers, the transept from 1500, the tower of 1569 and its fall, the unbuilt nave and the Basse-Oeuvre, later repairs.
- Sources: 144 (Murray, not consulted) dropped; new 933 (Viollet-le-Duc vol. 4). The full Como paper (University of Genoa host) was refused; only its abstract was read.

### LM card 29 (LM-29), Apocalypse Tapestry, Angers
- Question: the review-link question (Bayeux Tapestry; "which method ... harder to correct", a preference-like "which") replaced by one production question on turning a painter's designs into woven pictures. Answer in the material-line footnote: Met essay by Thomas P. Campbell (936) on cartoons, looms and weaving from the back, plus the Angers press kit (935) on Robert Poisson translating the painted models.
- Words to Know: Register removed (EM-10); Apocalypse removed from the box (a religious subject, now explained in the Story); Tapestry kept.
- Date changed from 1377-1382 to 1375-1382 (château 199: commissioned 1375, seven years; press kit 935: 1375-1382); intro, origin text and date line updated.
- Image note corrected: "about seventy of its ninety woven scenes" became 67 of 84 (935), and "about 140 m" became "more than 140 m".
- Story rewritten from the château (199), the Ministry of Culture (134), Clémentine Mathurin of the DRAC (934) and the press kit (935): the patron, the six pieces and their readers, the designer, workshop and organizer, the 1474 bequest, the failed sale of 1782, cutting up after the Revolution, Angebault and Joubert, state ownership, the 1954 gallery and the 2023 UNESCO listing.
- Sources: the shared filter/push line for LM29 removed; new 934-936.

### LM card 30 (LM-25), Virgin and Child from the Sainte-Chapelle
- Question: the two-link closing (Gero Cross, Reims; "which came first", preference-like) replaced by one production question on carving a figure from a tusk. Answer in the material-line footnote, from the Louvre teaching file (126, p. 5): sawn blocks from the solid upper tusk, rasps, gouges, chisels, scrapers and drill.
- Words to Know: S-curve removed (CL-05); Gilding removed (close to Gold leaf, LM-17); Hanchement kept.
- Intro cut to one sentence; "cut ... from a single elephant tusk" kept in the Story. Origin text no longer says the ivory was carved in Paris for the treasury (not stated in the source).
- Story rewritten from the Louvre file (126): the Sainte-Chapelle and the relics explained, the 1265-1279 inventory, the tusk's curve, the Paris ivory trade, the lost crown and Charles V's base, the Revolution, Lenoir, Debruge-Duménil, Soltykoff and the 1861 purchase. Width (12.4 cm) added.
- Sources: the LM25 part of the shared filter line removed. No new sources.

### LM card 31 (LM-30), Master Theodoric, Saint Jerome
- Question: the review-link question (Christ at Taüll; "This is the last case in the file. What has changed between the first case and this one?") replaced by one method question: how an art historian might work out which panels Theodoric painted with his own hand. The old closing also called this the last case, though four LM cards follow in play order. The material-line footnote sets out how the sources credit the panels (Theodoric and his workshop in 939; Theodoric alone in 200, 937 and 938). No source reached explains how the hands are told apart, so the footnote gives no method.
- Guide line no longer says these are "the last features in the Late Medieval file".
- Words to Know: Attribute removed (EM-05); Modeling removed, because no source reached describes Theodoric's style, so the Story cannot use the term on history alone (NR-26 now teaches Modeling first); Panel painting kept.
- Intro cut to one sentence; "one of 129" moved to a footnote with the other counts (129, 130, 134, "more than 100"); the description of the face built from shadow removed (visible, and unsourced).
- Story rewritten from the castle (200), Malý (938), Uličný (939) and the Met (937): Charles IV and the founding of Karlštejn, the chapel and its consecration in 1365, the stone facing and the panels, the army of Christ, Jerome as a church father.
- Sources: 150 (Belting, not consulted) dropped; the shared filter/push line for LM30 removed; new 937-939. The National Gallery Prague collection site and the Met's PDF of the 2005 catalogue (cdn.sanity.io) were refused, so the panel size and the panel's date were not checked.

### LM card 32 (LM-31), Reliquary statue of Sainte-Foy, Conques
- Card format: LM-31 was in the short format, with no steps, no observations box, no intro, guide, headline or clue definitions. It is now in the full format used by the other cards (steps, observations box, one-sentence intro, guide, headline, clue definitions, image note, creditsOnly), with the same images, zones and map.
- Question: the review-link question (Annunciation relief at Conques; "What choices ... might have made it a memorable object for pilgrims", preference-like) replaced by one production question: how goldsmiths around the year 1000 might have covered a carved wooden figure in gold. Answer in the material-line footnote: Garland (941: wooden core roughly shaped, gold sheet with repoussé motifs, bands of filigree, gems and carved stones added about 1000) and the Palissy record (940: materials and techniques).
- Words to Know: Relic removed (explained at EM-06); Spolia removed (CL-13, EM-27) but used in the Story without a definition; Reliquary kept; Cameo added (not taught elsewhere).
- Date line changed from "9th–11th centuries" to "Late 9th century to about 1000 C.E., with later additions" (Garland 941; Palissy 940).
- Story rewritten from Toussaint-Jackson (318), the Palissy record (940) and Garland (941): Foy of Agen, the theft of the relics around 866, Bernard of Angers, the stages of the statue, the late-antique head, the later additions, the 1954 restoration, listing in 1895.
- Removed: the claim that this statue contains part of the saint's skull. Toussaint-Jackson (318, p. 38) reports the 1878 examination of skull bones in a different reliquary; moved to the scope note as a related topic.
- Sources: 318 citation completed (author, full title, PhD thesis, 2022); new 940-941. The thesis's chapters on the making of the statue (pp. 65-88) could not be read (the reader stops near p. 41; the direct download host was refused). The Taralon study of the statue (Bulletin monumental 1997) on Persée could not be fetched.
- Flag: the detail2 credit reads "close-up supplied for review" and points to the same cropped Commons file as the detail image; not changed.
- Revision (Rick, 16 Dec 2026): Reliquary removed from Words to Know, because LM-17 now teaches it; Cameo remains. No replacement term.

### LM card 33 (LM-32), Bernward Doors, Hildesheim
- Card format: rebuilt from the short format into the full card format (steps, observations box, intro, guide, headline, clue definitions, image note, creditsOnly), with the same images and zones.
- Question: the review-link question (Gero Cross; "How do the figures and their gestures help tell a story", answerable from the picture) replaced by one production question: how metalworkers around 1015 might have cast a door more than 15 feet tall in one piece. Answer in the material-line footnote: the Met catalogue essay (320, pp. 11-14): lost-wax casting, one piece per leaf, a technological breakthrough, metal from the Rammelsberg.
- Words to Know: Relief removed (CL-10, CL-13, CL-15); Typology removed (LM-15), and the Story no longer teaches it; Bronze kept (first taught here; RE-15 repeats it).
- Date line "1015 C.E." changed to "About 1015 C.E." (the cathedral says commissioned in 1015, the Met says completed about 1015).
- Origin text: the unsourced statement that scholars have proposed both the cathedral and Saint Michael's as the first setting removed; the doors are placed at the cathedral's west entrance (319). Where they first hung is listed as unresolved.
- Story rewritten from the Met catalogue essay (320) and the cathedral (319): Bernward, Willigis's door, the sixteen scenes and their pairing, the Tours Bible model and Old Saint Peter's, the unsigned doors with only "B . Ep.", the present setting.
- Size: 4.72 x 2.26 m (320, 319).
- Sources: 320 citation completed (editors, 2013). No new sources. The full paper in the International Journal of Metalcasting (2025) on the doors could not be fetched.

### LM card 34 (LM-33), Saint-Denis, ambulatory and chevet
- Card format: rebuilt from the short format into the full card format (steps, observations box, intro, guide, headline, clue definitions, image note, creditsOnly), with the same images and zones.
- Question: the review-link question (Durham; "What do the large windows and slender stone supports do to the walls", answerable from the picture) replaced by one production question: Suger claimed the chevet was finished in three years, three months and three days; how might the builders have worked so fast? Answer in the material-line footnote: Crosby (942): Suger's management and funding, skilled workmen from many regions, the crypt with the same plan as a foundation, his search for roof beams; the basilica (321): the best workers of the day.
- Words to Know: Ambulatory removed (EM-24), now used in the Story without a definition; Chevet and Radiating chapels kept (first taught here), with definitions that use Choir (LM-22) and Ambulatory.
- Story rewritten from the basilica (321) and Crosby's essay in the Met's 1981 catalogue (942): the royal abbey and its burials, Suger, the crowded old church, the legend that stopped him pulling it down, the west front and the chevet, the 1144 consecration, the spread of the new style and the name Gothic, the 1200s nave.
- Sources: 322 (Smarthistory) dropped from the card, since the new Story does not use it; new 942.

### LM card 35 (LM-34), Duccio, Maestà
- Rebuilt from the short card format into the full format (steps, observations box, bonus, intro, guide, headline, image note, clue descriptions), as for LM-31 to LM-33.
- Words to Know: removed Maestà (taught at LM-12) and Pinnacle (taught at LM-04); kept Predella panel; added Gesso, which the Story uses.
- Be An Art Historian: replaced the review-link question (Cimabue, LM-12) with a production question on how the workshop built one wooden altarpiece painted on both sides. Answer in the footnote on the material line (Gordon 2011, p. 178; Boskovits, NGA).
- Story rewritten from the National Gallery catalogue (Gordon 2011): the 1308 agreement and its terms, the workshop, the two painted sides and the payment for the back scenes, the procession of June 9, 1311, and the later sawing apart and dispersal (details in footnotes). Material line changed to "Egg tempera and gold on wood."
- Source 323 cite completed (Dillian Gordon, The Italian Paintings before 1400, 2011); new source 943 (Boskovits, NGA online catalogue, Nativity predella panel).

### LM cards 29 to 35, follow-up revisions after review (Rick, 16 Dec 2026)
- LM-29 (card 29): the Story names the Book of Revelation, the last book of the Christian Bible, as the source of the tapestry's scenes. Be An Art Historian: the weaving question, which assumed knowledge of the weaving process, is replaced by a history question on the 1782 sale.
- LM-25 (card 30): Be An Art Historian is now a review question that links the Reims statues (LM-10); new source 953 (Gaborit-Chopin, Encyclopaedia Universalis).
- LM-30 (card 31): Words to Know adds Diaper and Pastiglia, which describe the patterned background.
- LM-31 (card 32): Be An Art Historian asks how an art historian might work out when each part of the statue was added. Words to Know adds Furta sacra (the Story no longer repeats its definition) and Repoussé (the material line now names the technique). Reliquary stays at LM-17 (card 19). Words to Know: Cameo, Furta sacra, Repoussé.
- LM-32 (card 33): no change.
- LM-33 (card 34): Be An Art Historian asks why Suger described the building time as three years and three months. The Story adds that Suger saw meaning in numbers and that three recalled the Trinity, with a footnote on den Hartog (new source 954), who reports Christopher Wilson's view and cautions that the symbolism cannot be proved without written evidence. "Three days" dropped from the question: Suger's own words give three years and three months; the added three days come only from source 321.
- LM-34 (card 35): Be An Art Historian is now a review question linking Cimabue's Santa Trinita Maestà (LM-12): why might Siena's cathedral have wanted its altarpiece painted on both sides? New footnote setting out the scholarly answers from Gordon (323, pp. 176 and 178-179); the question remains unresolved.

## Vocabulary, Compare and Contrast, and Case Review pages: footnotes (16 Dec 2026)

Plan approved by Rick on 16 Dec 2026 ("Yes, approved. Finish all the cards without my per-card approval."). Held for his review as a batch; not yet applied.

### App (app.js)
- Vocabulary pages: footnotes box added, shown once the card is complete, with markers placed in the definition, Look for lines and Think question. The bottom Sources line is hidden when the card is creditsOnly. The footnote markers skip text inside the answer box and buttons.
- Case Review pages: footnotes box added, shown with the art historian's answer, with markers placed in the lead, traits, the last work's lede, captions, answer and closing. Sources line hidden when creditsOnly.
- Compare and Contrast: the "Review this card" link now shows for every pair with cards, not only in the Renaissance deck.
- Compare and Contrast dates now match the main cards: Lindisfarne Gospels "about 700–720 C.E." (EM-06); Monreale "about 1180–1190 C.E." (LM-03).

### Early Medieval vocabulary (VOC-EM-1 to VOC-EM-5)
- Each card gets a footnote quoting its glossary definition (837 to 841) and footnotes for facts the example card does not show; bottom line is image credits only.
- Aisle: the plan caption said "begun circa 330 C.E."; Kinney (6) does not give that year and EM-04 says "built in the 300s C.E.". Caption changed to match EM-04; the debate over who began the church is in the footnote (695, 697, 698).
- Half-dome: the Think question's measurements are footnoted to Diker (711), the same figures as on EM-12.
- Colophon: footnote on the Aldred colophon in the Lindisfarne Gospels (32). Folio: footnote on the 24 surviving folios of the Vienna Genesis (176, Christa Hofmann).

### Late Medieval vocabulary (rebuilt)
- Old cards removed: Stylized (VOC-10; word not used on any LM card), Romanesque (VOC-12; Words to Know on LM-01), Naturalism (VOC-07), Gothic (VOC-13; Words to Know on LM-09), Patronage (VOC-08). None followed the 15 Dec 2026 vocabulary rules (glossary definition, Think question, plain Look for lines).
- New cards, in the same places in play order, each with a glossary definition, three Look for lines, one Think question and footnotes:
  - VOC-LM-1 Inscription (after case 5; example LM-02, Bayeux): AAT (955). Used on twelve LM cards; not a Words to Know term anywhere.
  - VOC-LM-2 Naturalism (after case 12; example LM-19, Uta): AAT (956). Used on LM-06 and LM-13. Review-type Think question. Note: EM-03 teaches Naturalistic in Words to Know.
  - VOC-LM-3 Gilding (after case 18; example LM-12, Cimabue): AAT (957). Used on five LM cards (gilded on twelve).
  - VOC-LM-4 Boss (after case 24; example LM-21, Chartres): Vadnal, Pitt glossary (958). Used on LM-21 and LM-27.
  - VOC-LM-5 Patronage (after case 30; example LM-26, Eleanor): AAT (959). Used on LM-11. Note: EM-02 teaches Patron in Words to Know.
- Transept, Nimbus and Tempera were considered and set aside because each is a Words to Know term in the EM deck. Trumeau, giornata and lintel appear only in footnotes, not in text the student sees.

### Case Review, Early Medieval (Chapel of San Zeno)
- Lede said "finished about 820 C.E." while the caption said "about 817–824". The sources give no year of completion, only Paschal I's papacy (960, 78). Lede now reads "built by Pope Paschal I between 817 and 824 C.E."
- Window detail caption now says the arch stands between two of the ancient columns reused at the corners of the chapel (960, p. 14). Doorway spolia footnoted (960; inscription under the lintel, 78).
- Square nimbus (64) and Theodora (78, 960) footnoted. "The vault above them" becomes "The curved ceiling above them", since Vault is not taught in the EM deck.
- New source 960 (Mackie's 1984 MA thesis on the Zeno chapel).

### Case Review, Late Medieval (Stefaneschi Triptych)
- Date, attribution, patron, the two sides and the priest-and-congregation line footnoted to the Vatican record (138), checked on 16 Dec 2026. The record names the kneeling figure on the right of the Saint Peter side as Pope Celestine I.
- "He kneels again on the other side" now adds "at the foot of Christ's throne" (138; visible in the second detail).
- "Pulled down in the sixteenth century" replaced: the new church was begun in 1506 and the old one taken down in stages over the next hundred years (696, 701, as on EM-04).
- Closing: "three hundred years apart" becomes "five hundred years apart" (San Zeno, 817–824; Stefaneschi, about 1320).
- Traits: the face trait now says "in one of these cases we are still arguing" (only the Bamberg Rider, LM-27, is unidentified); the patron trait's "nineteen locks" (not on LM-30) becomes "more than a hundred painted saints" (LM-30 footnotes); LM-06 removed from the gold trait, since its background is colored bands, not gold.

## 2026-12-16 — RE deck, play-order card 1 (RE-03), Ospedale degli Innocenti: full Novice rebuild for Rick's review

- Card was in the old format (no footnotes; Story of two general sentences plus a pushed line on negative space). Rebuilt to the card standard, with `creditsOnly:true`.
- Words to Know: Arcade (taught EM-28), Classical (EM-03) and the pushed Negative space removed. Now Proportion (kept; first use in play order), Pietra serena (new; used in the material line) and Glazed terracotta (new; MO-06 later teaches Terra cotta, a flag for the MO deck). Pron guide only on Pietra serena.
- Features: "The spacing across the front" (a question, not a feature) replaced by "Roundels between the arches", with a new zone along the roundel band.
- Intro: removed the unsourced claim that medieval arches "were intended to lift the eye to heaven" and the description of what the student can see.
- Story: guild of Por Santa Maria and Datini's gift (961, 962); Brunelleschi in charge 1419–1427 (203, 962); the anonymous early life on the drawing without a model and the changes made in his absence (963, pp. 335–336); Vasari's Francesco della Luna anecdote (964, p. 223); opening and first child, 1445 (961, 962); Andrea della Robbia roundels, 1487 (203, 962, 964 p. 126).
- Be An Art Historian: old question ("Why might a builder want a place for abandoned children to feel calm and orderly…") asked about feeling, close to preference. New history question on how a parent could leave a baby at the hospital; answer (the pila under the loggia, the barred window, closure in 1875) in the footnote on "the saint of the day" (961, 203).
- New sources 961–964. Removed stale lines: `RE03.context.push(Negative space)`, `RE03.backward.synthesis.text.push(...)`, and the RE03 parts of the shared sourceNums lines (203 and 238 are kept in the card's `sourceNums`).
- Accounts differ: opening date January 25, 1445 (ICCD 962) or February 5, 1445 with the first child (museum 961); model or drawing only (963 against 964).
- Research route: the ICCD record was read through a stored copy (the cloud network refuses sigecweb.beniculturali.it, and Rick's Chrome showed an error page for the print view). Not used: Gavitt, *Charity and Children in Renaissance Florence* (1990), and Saalman, *Filippo Brunelleschi: The Buildings* (1993), both lending-only on Internet Archive; JSTOR opened in Rick's Chrome but full texts need a library sign-in; Smarthistory showed a human check in Rick's Chrome (left for him).

- Dec 16: Rick approved this card (RE-03, play-order card 1).

## 2026-12-16 — RE deck, play-order card 2 (RE-07), Bramante's Tempietto: full Novice rebuild for Rick's review
- Words to Know: Doric order removed (taught at CL-04) and High Renaissance removed (period label; RE-23 now teaches it first). New: Centrally planned (kept, new definition), Peristyle, Travertine. Martyrium is used in the Story without a definition because EM-24 teaches Martyria.
- Features: replaced the made-up "levels" and "ringed form" features with Ring of Doric columns, Carved panels in the frieze and Round steps; zones placed so the three markers sit apart.
- Story rebuilt from Vasari (de Vere vol. 4, 967), Serlio's Third Book (1540, 966) and Arciniega 2014 (965), with Smarthistory (204). The dating debate (1498–1502 or later) moved to the footnotes.
- Be An Art Historian: new history "how" question on how an architect around 1500 learned what ancient Roman buildings looked like; answer in footnote 1 (Vasari on Bramante measuring the ruins; Vitruvius).
- Removed stale lines: RE07.sourceNums=[204] in the shared line, RE07.backward.synthesis.text.push, and the RE-07 quick-definition override.
- Research route: Smarthistory still showed a security check in Rick's Chrome; its text was read from a stored copy. The Frommel 2017 PDF (Heidelberg) was not opened; the Freiberg 2014 excerpt (Cambridge) and the Complutense journal article could not be reached.
- Flag: RE-28 later teaches "Central plan," close to Centrally planned.
- Dec 16: Rick approved this card (RE-07, play-order card 2).

## RE-12 Dome of Florence Cathedral (RE card 3), Dec 16, 2026
- Full Novice rebuild. Words to Know now Drum, Centering, Double-shell dome. Oculus removed (taught CL-14); Herringbone brickwork removed because it is the answer to the question.
- Features now White ribs, Marble lantern, Eight-sided drum, each with a small first zone so the markers sit apart (rib on the right side of the dome, lantern on top, drum on its left round window). The old "bricks" feature was dropped: the herringbone courses cannot be seen in the main image.
- Size field cleared: the old figures (114 m high, 42 m inner diameter) did not match the Opera di Santa Maria del Fiore's figures (45.5 m inside, 55 m outside), which now sit in the scale line.
- Story rewritten from the Opera's own pages (968-970) and Vasari (964); Vasari's egg story is marked as a tale he says was told.
- Question changed to how the builders kept the brick rings from sliding inward without centering; answer in footnote 4 (Opera 968, Princeton 971); the 2020 engineering study (972) is cited in the scope note for what is still unproven.
- Cleared the old sourceNums [205] line, the synthesis push line, and the quick-definition override ('RE-12':{}).
- Detail 2 caption and alt no longer point to the brick pattern (it would give away the answer) or claim life size.
- Flags: NR-01 repeats Drum (now taught RE-12). The Opera's dome page meta description gives 1418-1434, its text and Opera Magazine give 1420-1436; the card follows the text.
- Dec 17: Rick kept the production-technique question and approved this card (RE-12, play-order card 3).

## RE-02 Donatello, Saint George (RE card 4), Dec 17, 2026
- Full Novice rebuild. Words to Know now Guild and Tabernacle. Contrapposto (taught CL-03) and Niche (taught EM-09) removed.
- Features now Tall shield, Clenched hand, Armor, with small first zones so the markers sit apart. The old Contrapposto feature was dropped (Smarthistory notes the weight rests on both legs, "not quite" contrapposto); the old face feature was dropped because the face is small in the main image.
- Story rewritten: Orsanmichele as grain market turned church, the guild statues, the armorers' commission, the relief, the lost metal parts, Vasari's and Bocchi's praise, the 1892 move. Sources 973-976 added (Zeri catalogue, V&A cast record, Balcarres 1903, Bocchi via Memofonte); 206 and 964 kept.
- Question changed to a history question on how carving for a niche a few feet above the street differs from carving for a high cathedral position; answer in footnote 2 (Balcarres p. 36; Vasari's Saint Mark story, pp. 242-243).
- Detail alt no longer says the curls were carved separately (unsupported).
- Cleared the old sourceNums [206] line, the synthesis push line, and the quick-definition override ('RE-02':{}).
- Dec 17: Rick approved this card (RE-02, play-order card 4).

## RE-01 Ghiberti, Sacrifice of Isaac (RE card 5), Dec 17, 2026
- Full Novice rebuild. Words to Know now Quatrefoil and Renaissance. Classical revival removed (not an authentic field term in this form; Classical counts as taken). Renaissance is already used freely in the Classical deck (CL-03 Story); Rick asked to define it on this card (Dec 17). Baptistery not added because LM-11 already uses and explains it.
- Title changed from "A Contest That Opened a New Age" to "A Contest for the Baptistery Doors": the old title made an interpretive claim, and Shapley (979) argues the panel shows the Renaissance already mature, not its beginning. Date now 1401-02 (Smarthistory 207).
- Alt text corrected: the angel is at upper right, the ram on the rocks at upper left, Abraham in the center, Isaac on the altar at right, two servants and the donkey at lower left. The old alt placed the knife man upper right and added a stream that is not there.
- Features now Quatrefoil frame, Ram in the rocks, Isaac on the altar, with small first zones spread across the panel (bottom point of the frame, upper left, right). The old "Figures in the Classical style" feature claimed Isaac copies an ancient athlete pose; Shapley (979, p. 33) finds no direct ancient model.
- Size field cleared; the old 45 x 38 cm did not match the backward line. Scale line now 53 x 43 cm (Smarthistory 207, 53.3 x 43.2 cm).
- North Doors caption corrected: the doors do not hold twenty-eight Life of Christ scenes (twenty scenes of the life of Jesus plus eight evangelists and Fathers, per Wills 978).
- Story rewritten from Vasari (964, pp. 144-147), Smarthistory (207), the V&A electrotype record (977), Wills (978) and Shapley (979). Ghiberti's age given as early twenties (Wills: 23; Vasari: not more than 20, in the footnote).
- Question changed to a history question on what else the judges might want to learn from a trial panel, for a job lasting many years; answer in footnote 5 (Vasari's verdicts on each entry, the choice of subject, Smarthistory on one-piece casting and less bronze, Shapley on finished works).
- Image credit filled in: Wikimedia Commons file from the Web Gallery of Art (PD-Art), same 873 x 981 file.
- Cleared the old sourceNums [207] line and the quick-definition override ('RE-01':{}).
- Research route: Ghiberti's Commentarii and Manetti's life of Brunelleschi were not found in a readable public-domain edition; Krautheimer's monograph was not reachable.
- Dec 17: Rick approved this card (RE-01, play-order card 5).

## RE-15 Donatello, bronze David (RE card 6), Dec 17, 2026
- Full Novice rebuild in the long card format; title now "A Bronze Hero for the Medici Courtyard"; date "1430s–early 1450s C.E." (sources disagree: Smarthistory 208, V&A 980).
- Words to Know: all three old terms were already taught (Contrapposto CL-03, In the round EM-18, Bronze LM-32), so they were removed. New: Lost-wax casting (not taught anywhere else in the decks). Contrapposto is now used in the Story without a definition, which also keeps VOC-RE-2 (Contrapposto) out of a Words to Know box.
- Main image: the full statue (Commons File:David_Donatello_01.JPG, Miguel Hermoso Cuesta, CC BY-SA 4.0), rotated upright and cropped, saved as Donatello-David-Full.jpg; the old waist-up crop could not show the sword, contrapposto or Goliath's head. Features now Leaf-crowned hat, Goliath's sword, Goliath's head.
- Question changed to a history question: why the new government of Florence wanted the statue for its town hall after 1494. Answer in the footnote on the town hall (lost inscription, Judith as tyrant slayer, marble David at the Palazzo dei Priori).
- Removed unsupported claims: "unthinkable" for a church or square, and that the statue "declared that Florence had equaled" ancient sculpture.
- Sources added 980 (V&A article), 981 (Siano and Agresti 2015), 982 (Stone, Met 2007), 983 (1 Samuel 17, NABRE). Cleared the shared sourceNums [208] line and the quick-definition override for RE-15.
- Vasari (964, p. 244) says the statue moved to the government palace on Cosimo's exile; the V&A (980) gives 1494. The Story follows the V&A; the disagreement is in the scope note.
- Dec 17: Rick approved this card (RE-15, play-order card 6): "Yes, card 6 is approved."

## RE-05 Michelangelo, Pietà (RE card 7), Dec 17, 2026
- Full Novice rebuild in the long card format; title now "A Name Carved Across a Sash"; date "1498–1500 C.E." (Vatican Museums 984 gives 1498–1499, Smarthistory 209 gives 1498–1500); location now St. Peter's Basilica, Vatican City.
- Words to Know: Composition was already taught (LM-06) and Marble is everyday English, so both were removed. Pietà stays (not taught earlier). Pyramidal composition (taught NR-11) was left out.
- Features now Signed sash, Mary's open left hand, Deep drapery folds (Drapery is taught LM-10, used here only as a label). The old "outline of the group" feature covered the whole image.
- Question changed from the review link to Giotto's Lamentation (LM-13), whose answer the Story spelled out, to a history question: why it mattered to a young sculptor that people knew who made the statue. Answer in the footnote on the signature (Vasari 986 pp. 15, 21; Symonds 985 p. 70).
- Removed unchecked claims from the intro: "a single block", "Her figure is carved larger than his".
- Sources added 984 (Vatican Museums, The Three Pietàs), 985 (Symonds, Life of Michelangelo, vol. 1, 1893), 986 (Vasari, de Vere vol. 9). Cleared the shared sourceNums [209] line, the Carrara push line and the quick-definition override for RE-05.
- The chapel where the statue first stood differs by source: Santa Petronilla (984) or the Madonna della Febbre (985, 986). The cardinal's name also differs (984, 985, 986). Both are in the scope note.
- Dec 17: Rick approved this card (RE-05, play-order card 7): "Approve card 7".

## CL-04 Parthenon: Words to Know, Dec 17, 2026
- Rick (Dec 17) asked to add Entasis and to remove "Classical balance," which is not an authentic field term.
- Entasis defined only as what it is (a slight outward swelling partway up a column); the existing scope note on the disputed optical-correction explanation is unchanged. "What to notice" now says the columns taper "with a very slight entasis," so the term is used on the card.
- Checked: no other card, VOC card or review page uses "Classical balance" or "entasis."
- Flag: source 597 names the authors as "Stathopoulos, and others"; the arXiv preprint and Smithsonian (Sept 18, 2026) name the author as Alain Goriely (University of Oxford). Fixed Dec 17 at Rick's request: source 597 now reads "Goriely, Alain", Royal Society Open Science 13, no. 9 (September 2026), as Scientific American's citation of the paper gives it.
- Dec 17: Rick approved this change (CL-04: Entasis added, Classical balance removed, four Words to Know kept) and asked to correct source 597 to Alain Goriely.

## RE-23 David by Michelangelo (play-order card 8), Dec 17, 2026
- Features replaced: the old ones pointed to a right hand and sling not shown in the waist-up photo. Now Furrowed brow, Sling in the raised hand, Tensed neck, with new zones.
- Words to Know: Colossal (taught CL-18), High Renaissance (RE-07) and Tension (not an art term) removed; Canon (CL-03) removed; Terribilità added (988).
- Story, intro and closing question rewritten; review link removed. Head detail replaced with a true crop of the main image.
- Footnotes rebuilt to the standard (10 notes and a scope note). Sources 987 to 993 added; 249 removed from the card.
- Note 6 quotes the 1504 minutes from Gotti (993), read in a Wikisource transcription of the printed book.
- To check: page numbers for Holroyd (989) and Hirst (990) against page images; publisher and date for Holroyd.
- Open: all three photo credits name Michelangelo as photographer. Source links for the photos are needed.
- Dec 17: Rick approved this card.

## RE-21 The Dead Christ by Mantegna (play-order card 9), Dec 17, 2026
- Date changed from about 1480 to about 1483 (Brera, 211); the dispute is set out in footnote 2.
- Features replaced with Wounded feet, Ointment jar and White handkerchief, with new zones.
- Words to Know: Lamentation and Tempera (already taught) removed; Stone of Unction added. Pronunciation guide removed from Foreshortening.
- Story, intro, image note, alt text, origin note and closing question rewritten. Rick approved the closing question as an exception for this card only.
- Footnotes rebuilt (11 notes). Sources 994 to 1000 added.
- Detail images replaced with true crops of the main image.
- Open: the photo credit names Mantegna as photographer and has no source link.
- Dec 17: Rick approved this card with the crops.

## RE-13 Gates of Paradise by Ghiberti (play-order card 10), Dec 17, 2026
- Features replaced with Hunting dogs, Kneeling son and Hunter on the hillside, with new zones.
- Words to Know: Continuous narrative added; Schiacciato pronunciation corrected; Gilt bronze kept, without a pronunciation guide.
- Story, intro, image note, alt text, detail caption and closing question rewritten. Review link to RE-01 added.
- Footnotes rebuilt (12 notes). Sources 1001 to 1006 added.
- Open: not confirmed that the main panel photo shows the original rather than the replica; the photo credit has no source link.
- Dec 17: Rick approved this card with the question about the arches.

## RE-14 The Tribute Money by Masaccio (play-order card 11), Dec 17, 2026
- Corrected "Roman tax" to the temple tax (Matthew 17:24-27).
- Features replaced with Man at the water's edge, Man seen from behind and Meeting hands, with new zones.
- Words to Know are now Atmospheric perspective and Giornata. Rick removed Cast shadow as unnecessary for a high school student.
- Closing question: Rick's wording on the golden halos and the Medieval nimbus. He rejected questions that only send the student back to another card.
- Story, intro, image note and alt text rewritten. Footnotes rebuilt (12 notes). Sources 1007 to 1012 added.
- Detail images are now crops of the main image.
- Open: main image is small, so the crops look soft. Source 1012 passage was read in a different online copy.
- Dec 17: Rick approved.
