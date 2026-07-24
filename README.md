# Stickflingers · Manitoba Bowhunts — concept site

**Built:** 2026-07-24 by 2 Lake for Aoraki Creations · **Prospect:** Stickflingers (Ryan Derlago), Winnipeg, Manitoba
**Live:** https://buckeyebait.github.io/stickflingers/ · **Their current site:** https://stickflingers.com

A concept redesign built entirely from their own content and their own photography. Every page carries `noindex` and a concept-demo badge. Verified facts and the honesty ledger live in [FACTS.md](FACTS.md).

---

## The identity

**"A stick, a string, and about twenty yards."** Their name is traditional-archery slang, and their own copy says they specialize in traditional bowhunts. The whole design is built on that instead of on generic outfitter tropes.

| Element | Choice |
|---|---|
| Logo | **Their real logo**, isolated from the parchment header strip of their 2010 site by keying out the background. Two variants generated; the dark-background one ships. |
| Accent red | **#CE0A36**, sampled straight out of their logo artwork |
| Palette | Warm near-black ink, walnut and bark card surfaces, bone and buckskin, all pulled from traditional bow materials (walnut riser, bone nock, buckskin, cedar shaft) |
| Type | **Fraunces** for display (a carved, wonky old-style serif that reads hand-cut) with **Karla** for working text |
| Signature motif | The **cedar arrow rule**: fletch, shaft, broadhead, drawn in SVG. It echoes the arrow already sitting inside their logo. |
| Second motif | A **riser lamination stripe** (walnut / buckskin / blood) under CTA headings |
| Heritage nod | A **deckled paper edge** between dark and bone sections, a quiet callback to their torn-parchment header without copying it |
| Favicon | The archer figure lifted out of their own logo, on the brand red |

## Pages

| File | What it does |
|---|---|
| `index.html` | Hero, the two-camps announcement, color phase proof, the ground, Ryan, track-record placeholder |
| `bow-camp.html` | GHA 13. The no-guns rule, the six day format, camp, the tackle spec, published rates and policies |
| `all-weapons-camp.html` | GHA 18. Bed and breakfast, meals, all legal weapons, a side-by-side camp comparison, and honest blanks |
| `bears.html` | Color phase explainer, 14 photo masonry gallery with lightbox, 7 Vimeo films as click-to-load facades |
| `plan.html` | Getting here, gear lists, what camp already has, 10 FAQs lifted from their own FAQ page |
| `about.html` | Ryan Derlago, the guide crew, how the outfit runs |
| `book.html` | Text / call / email, deposit terms, cheque details, enquiry form (demo only, not wired) |

## Build notes

- Static HTML, one shared `assets/site.css` and `assets/site.js`. No framework, no build step.
- **Home** gets a full-bleed cinematic hero. **Interior pages** get a contained masthead instead, because their photos top out at 1144px and several are ~320px scans. A full-bleed hero would upscale those into mush. The framed treatment shows each photo at close to native size and crops nothing.
- The gallery uses CSS columns, so every photo keeps its native aspect ratio. No face gets cropped anywhere.
- Vimeo videos are facades with locally stored thumbnails; the iframe loads only on click.
- `?noanim` disables scroll reveals, and `prefers-reduced-motion` is respected.
- No em or en dashes anywhere in the copy.

## The honesty ledger

**Real:** every fact, price, policy, date, phone number, address and photo. Prices are shown exactly as published on stickflingers.com and labelled as such. The "highest color phase percentage in the province" claim is quoted as their own wording, with no number attached to it.

**Labelled placeholders, never invented:** success and opportunity rates, harvest counts, bear measurements, testimonials, bait-site counts, and the all-weapons camp's price, dates, capacity and photos. Each one renders as a visibly dashed empty slot.

**Needs Ryan before anything goes live:** high resolution originals, real success figures, hunter quotes with permission, confirmed rates for the current year, season dates, and the full all-weapons camp detail. Also confirm the bio photo before captioning him by name.

## The sales hook

1. **Their site is not mobile.** A 2010 fixed-width WordPress theme, on the device where hunters actually research outfitters.
2. **The whole second camp is invisible.** It exists only as a parenthetical "text us for info" buried mid-paragraph on two interior pages.
3. Footer still reads **©2010**; the blog's only post is from **February 2014**.
4. A **WordPress comment form sits on every page**, including Prices and Bio, spam-trap field showing.
5. Their outbound resource links are **dead** (Starwood, the old Manitoba conservation URL, the old RCMP path). This build points them at pages that are live today.
6. Prices page still carries a stale "subject to change for years beyond 2022" line next to 2026 and 2028 rates.

## One thing to confirm with Evan

The brief said the first camp is **trad only**. Their published copy says **"no guns, no crossbows, no exceptions"** and **"we specialize in traditional bowhunts"**, and the bio says the guides know "both modern and traditional bowhunting equipment". So the site is written as **bows only with a traditional specialty**, which compounds are not excluded from. If Ryan has actually gone traditional-tackle-only, that is a one line change on `bow-camp.html` and the home page camp card.
