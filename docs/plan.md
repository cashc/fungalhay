# Fun Gal Hay — Website Plan

> **Status:** Plan complete; ready to implement. No code yet.
> **Legend:** ✅ = decided

---

## 1. Overview

|                  |                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| **Site title**   | Fun Gal Hay \| Dr. Haley Burrill                                                                  |
| **Subtitle**     | Education, Consulting, connecting ecology with community                                          |
| **Domain**       | fungalhay.com (GitHub Pages, `public/CNAME`)                                                      |
| **Audience**     | Everyday people in the community, **not** academics                                               |
| **Primary goal** | Help people learn who Haley is and what she offers, and make it easy and inviting to get in touch |

### Background / positioning

- Haley has spent ~9 years in academia and is pivoting to offer education and services directly to people now that grant funding has dried up.
- Her credentials should be visible at a high level to build trust, but written plainly and kept brief.
- The site will grow over time: new photos (Haley, students, garden projects), new offerings, new testimonials, new events.
- Tone: warm, open, curious. She welcomes inquiries beyond what's listed ("reach out your mycelia to connect!").

### Look & feel ✅

- **Mood:** earthy and forest-like. Welcoming to all audiences: a little playful, not overly playful.
- **Logo:** none yet. Use a simple placeholder (SVG, e.g. a mushroom/leaf mark + "Fun Gal Hay" wordmark) that is easy to swap out later as a single file.
- **Colors/fonts:** defined in one SCSS theme file (see §10). Haley likes browns, pinks, purples, and greens.
- ✅ **Tentative choice: A. Forest Floor.** Keep B and C in the theme file as commented-out alternatives so switching is a copy-paste.
- ✅ **Fonts:** Fraunces (headings) + Nunito Sans (body).

### Palette options

Each palette maps onto the same theme variables, so switching later is a matter of changing a few hex values.

**A. Forest Floor** — green-led, grounded

| Role                     | Color         | Hex       |
| ------------------------ | ------------- | --------- |
| Primary (buttons, links) | Moss green    | `#4F6B3A` |
| Secondary                | Bark brown    | `#6B4A35` |
| Accent 1                 | Mushroom pink | `#D99A9E` |
| Accent 2                 | Lilac         | `#8E7BA6` |
| Background               | Cream         | `#F7F1E8` |
| Text                     | Soil          | `#2E2A24` |

**B. Wild Mushroom** — purple-led, a little more whimsical

| Role       | Color                    | Hex       |
| ---------- | ------------------------ | --------- |
| Primary    | Plum                     | `#6E4A7E` |
| Secondary  | Cedar green              | `#3F5E4A` |
| Accent 1   | Clay / chanterelle brown | `#A0673F` |
| Accent 2   | Rose pink                | `#E3B5B8` |
| Background | Oat                      | `#F5EFE6` |
| Text       | Deep aubergine           | `#2B2530` |

**C. Twilight Meadow** — pink-led, soft and warm

| Role       | Color                                         | Hex       |
| ---------- | --------------------------------------------- | --------- |
| Primary    | Dusty rose (deepened for readable white text) | `#9E5A66` |
| Secondary  | Fern green                                    | `#2F4F3A` |
| Accent 1   | Cocoa brown                                   | `#5A3E36` |
| Accent 2   | Heather purple                                | `#A08CB8` |
| Background | Pale sage                                     | `#EEF1E8` |
| Text       | Charcoal brown                                | `#2A2826` |

All primaries meet WCAG AA contrast with white button text. The lighter accents (pink, lilac, heather) are for backgrounds, borders, and decorative touches only, not for small text.

**Fonts (proposal, same for any palette):** a warm serif for headings (e.g. _Fraunces_, which has a slightly playful, organic feel) and a clean, readable sans for body text (e.g. _Nunito Sans_ or _Source Sans 3_). Both are free Google Fonts.

---

## 2. Site Structure ✅ Multiple pages

| Page                   | Route                  | Contents                                                                                                                                      |
| ---------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**               | `/`                    | Hero (title, subtitle, portrait, call to action), short intro, offering previews, a featured testimonial, next upcoming event, contact prompt |
| **Offerings**          | `/offerings`           | Teaching & Workshops, Garden Support, (hidden) Yoga — together on one page, with testimonials in context                                      |
| **Knitwear Repair** ✅ | `/knitwear` (own page) | "Additional services": repair details, pricing, knitting showcase/gallery, knitting testimonials, Ravelry link                                |
| **Events**             | `/events`              | Upcoming workshops/classes with dates and sign-up links; past events archive                                                                  |
| **About**              | `/about`               | Bio, highlights line, education & experience timeline, Teachers & Inspirations                                                                |
| **Contact**            | `/contact`             | Inquiry-specific mailto links with generous spacing, profile links                                                                            |

Every page: shared header (logo + nav) and footer (profile links, copyright).

---

## 3. Offerings

✅ Garden support and teaching/workshops are presented **together** on the Offerings page.
✅ Yoga will join that same page later.

### 3.1 Teaching & Workshops (a.k.a. "Science Communication")

- Hands-on, community-based, workshop-style learning.
- Topics: fermentation and microbes, fungi and foraging, starting veggies from seed, growing food.
- Formats: classroom lectures, multi-session courses, field trips / forays.
- ✅ **Price:** $60–120 depending on time and content.
- ✅ **Sliding scale** based on participants' socioeconomic status, **for all paid services** (workshops, garden support, knitwear, paid calls). One reusable `SlidingScaleNote` component, with the text set once in JSON:
  > Payment is flexible, don't let financial barriers keep you from attending.
  > (The wording can vary per service: "attending" fits workshops, so each service may override the text.)
- Testimonials: CMS students (see §7).

**Reference example — "The Science of Fungi" (Cascade Mycological Society, Nov 2026)**

- Two 2-hour evening lectures at Lane Community College + one 3-hour field foray near Eugene
- 12 participants, adults; she'd like to offer a family-friendly / all-levels version in future
- $60 for the full series
- Lecture 1: what a mushroom is (fruiting body vs. mycelium, spores), reproduction, taxonomy, Asco vs. Basidio
- Lecture 2: iNaturalist intro, fungal ecology (mycorrhizae, pathogens, saprotrophs), small-group specimen exploration
- Field trip: carpool, safety-buddy pairs, Haley floats between groups, reconvene to share findings
- Good candidate for the first entry in the Events past-events archive.

### 3.2 Garden Support

- Garden maintenance, consultation, and support.
- **Price range:** $50–200
- **Tiers (from Squarespace):**

| Tier                  | Details                                       | Price    |
| --------------------- | --------------------------------------------- | -------- |
| Intro consultation    | 30-minute phone or video call                 | Free     |
| Extended consultation | 1-hour visit                                  | $50      |
| Monthly support       | 1×/month, 1–2 hr visit including instruction* | $150–200 |

\* Includes access to start-veggies-from-seed workshops.

- ✅ Sliding-scale note shown.
- Testimonials: Lana (coming later).

### 3.3 Additional Services — Knitwear Repair

- Specializes in mending knitwear: color-matching yarn, giving new life to pieces thought to be lost causes.
- Also a place to showcase her knitting in general (photo gallery; before/after repair shots would work well).
- **Price:** $40–80, depending on extent of repair and cost of matching yarn. ✅ Sliding-scale note shown.
- ✅ Own page at `/knitwear`, linked from the main nav and from the bottom of Offerings ("Additional services").
- Link to Ravelry profile.
- Testimonials: Tc, Natalie (coming later).

### 3.4 Yoga (coming soon — hidden) ✅

- She is about to complete 200-hour yoga teacher training.
- Content is written and present in JSON with `"hidden": true`; flipping it to `false` makes it appear on the Offerings page. No code changes needed.

---

## 4. Events ✅

- List of upcoming workshops/classes, plus an archive of past ones.
- Upcoming vs. past is determined automatically by date, so events move to the archive without editing.
- Each event (JSON fields, draft):
  - `title`, `summary`
  - `dates` (one or more sessions, with start/end times)
  - `location`
  - `host` (e.g. Cascade Mycological Society), optional
  - `price` / sliding-scale note
  - `capacity`, `audience` (e.g. "Adults")
  - `registrationUrl` (external) **or** a mailto fallback
  - `image`, optional
  - `hidden`, optional
- Empty state when nothing is upcoming: friendly message + link to the teaching inquiry email.
- Home page shows the next upcoming event, if any.

---

## 5. Get in Touch ✅

- Simple `mailto:` links to **haleymorganb@gmail.com**.
- Each link pre-fills a **custom subject line** and a **short body prompt** (two lines max), both editable in `contact.json`.
- Generous spacing; should feel open to broad inquiry.
- The same contact-link component is reused in context (e.g. a "Book a garden consult" button on Garden Support uses the garden subject and body).

Each inquiry in JSON: `id`, `label`, `description` (one line shown on the page), `subject`, `body`.

| Inquiry type                       | Draft subject               | Draft body prompt (≤ 2 lines)                                                                      |
| ---------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------- |
| Teaching opportunity / workshops   | Teaching / workshop inquiry | Hi Haley, I'm interested in a workshop or class about… / Group size, location, and timing:         |
| Site consultation / garden support | Garden support inquiry      | Hi Haley, here's a bit about my garden and what I'd like help with: / Location:                    |
| 30-minute Zoom call                | Free 30-minute call request | Hi Haley, I'd love to chat about… / A few times that work for me:                                  |
| Knitwear repair                    | Knitwear repair inquiry     | Hi Haley, I have a knit piece that needs mending: (photos welcome!) / What it is and what's wrong: |
| Something else / other ideas       | Hello from fungalhay.com    | Hi Haley, I have an idea I'd love to talk about:                                                   |

- ✅ **30-minute Zoom call:** a free 30-minute consultation on any topic (separate from the garden intro consult). Longer meetings are paid, sliding scale depending on topic. The page says this in one line next to the link.

### Profile links in context ✅

In addition to the footer (all five), links also appear where they're relevant:

| Link           | Also shown on                    |
| -------------- | -------------------------------- |
| Google Scholar | About (Highlights line)          |
| LinkedIn       | About                            |
| iNaturalist    | Offerings → Teaching & Workshops |
| Ravelry        | Knitwear page                    |
| GitHub         | Footer only                      |

### Profile links

| Platform           | URL                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------- |
| Google Scholar     | https://scholar.google.com/citations?user=o6m-g4kAAAAJ&hl=en&oi=ao                        |
| iNaturalist        | https://www.inaturalist.org/observations?place_id=any&user_id=haleyburrill&verifiable=any |
| LinkedIn           | https://www.linkedin.com/in/haley-burrill-059b0313b/                                      |
| GitHub             | https://github.com/hburrill                                                               |
| Ravelry (knitting) | https://www.ravelry.com/people/hayfungflowers                                             |

---

## 6. About

### 6.1 Bio

Haley is an ecologist, microbiologist, and mycologist (in addition to many other things). She went to UC Santa Cruz for her bachelors in Plant Science, where she did undergraduate research on "Sudden oak death" pathogen _Phytophthora ramorum_ with Dr. Greg Gilbert in the mixed evergreen forest. She spent a year in Utah and Nevada working as a conservation field technician and botany technician before starting graduate school at the University of Kansas.

She received her masters in 2020 and stayed to earn her PhD in 2023. At KU she studied the plant microbiome, below ground in the soil and roots as well as above ground on the leaves. She found evidence for the role of native plant pathogens in mediating plant community diversity and promoting biodiversity. During this time, she was also co-president of the KU Community Garden, which grew produce for students and local food banks.

After graduating in 2023 she moved to Eugene for a postdoctoral research position with Dr. Bitty Roy at UO, where she worked on the CliMush project. In fall 2024 Haley revived the UO Mycology course and lab, having last been taught in 2021 by Dr. Jeff Stone. Since UO has not agreed to continue offering the course, Haley is seeking new ways to teach, sharing her knowledge and skillset.

In 2026 she held a postdoctoral position at Washington State University with Dr. Jana U'Ren, studying fungal endophytes in Alaskan plants and how fruit-plant microbiomes assemble.

> ✅ WSU sentence confirmed. Haley is based in Eugene, OR.

These offerings are ever-evolving and Haley is open to inquiries that exceed the bounds of what is listed here at this time. Please reach out your mycelia to connect!

### 6.2 Highlights ✅ (one short line + Google Scholar link)

Draft:

> 7+ peer-reviewed publications (including _Nature Communications_ and _New Phytologist_) · Research grant from The Nature Conservancy · [See her research on Google Scholar →]

Full award list for reference (not all displayed): The Nature Conservancy grant (2021, native-pathogen biocontrol of invasive Lespedeza), KU Field Station Award (2020), Rachel Snyder Scholarship, Grassland Heritage Foundation (2020), UCSC Senior Thesis Honors (2017).

### 6.3 Education (brief timeline)

| Years     | Degree                              | Institution          | Location       |
| --------- | ----------------------------------- | -------------------- | -------------- |
| 2020–2023 | PhD, Ecology & Evolutionary Biology | University of Kansas | Lawrence, KS   |
| 2018–2020 | MA, Ecology & Evolutionary Biology  | University of Kansas | Lawrence, KS   |
| 2013–2017 | BS, Plant Sciences                  | UC Santa Cruz        | Santa Cruz, CA |

### 6.4 Experience (brief timeline, plain language)

| Years     | Role                                                    | Organization                                 | Location             | Plain-language summary                             |
| --------- | ------------------------------------------------------- | -------------------------------------------- | -------------------- | -------------------------------------------------- |
| 2026      | Postdoctoral researcher                                 | Washington State University (Dr. Jana U'Ren) | Pullman, WA          | Fungi living inside Alaskan plants                 |
| 2023–2026 | Postdoctoral researcher; revived Mycology course (2024) | University of Oregon (Dr. Bitty Roy)         | Eugene, OR           | CliMush project; Lane County macrofungi with CMS   |
| 2018–2023 | Graduate researcher & teaching assistant                | University of Kansas                         | Lawrence, KS         | Plant microbiome; co-president KU Community Garden |
| 2018      | Botany technician                                       | Great Basin Institute                        | Spring Mountains, NV | Rare plant & butterfly pollination surveys         |
| 2017      | Conservation crew member                                | Utah Conservation Corps                      | Escalante, UT        | Field conservation work                            |
| 2016–2017 | Research assistant; Natural Reserve crew lead           | UC Santa Cruz (Gilbert Lab)                  | Santa Cruz, CA       | Sudden oak death research                          |
| 2014–2016 | Nursery assistant                                       | UCSC Arboretum                               | Santa Cruz, CA       | Propagating native plants                          |

### 6.5 Teachers & Inspirations ✅

People who have taught or inspired Haley. ✅ Haley and the user will add more entries themselves, so `teachers.json` must be simple and obvious to edit (copy an entry, change the values).

Fields per teacher:

| Field         | Required | Notes                                                  |
| ------------- | -------- | ------------------------------------------------------ |
| `name`        | yes      |                                                        |
| `description` | yes      | Short, 1–2 sentences on who they are / their influence |
| `location`    | yes      | e.g. "Berkeley, CA"                                    |
| `link`        | yes      | Profile or website URL                                 |
| `quote`       | no       | Shown as a pull quote if present                       |
| `image`       | no       |                                                        |
| `hidden`      | no       |                                                        |

First entry:

| Name        | Description                           | Location     | Link                       | Quote                                                                                           |
| ----------- | ------------------------------------- | ------------ | -------------------------- | ----------------------------------------------------------------------------------------------- |
| Joanna Macy | User will draft (leave a placeholder) | Berkeley, CA | https://www.joannamacy.net | "Walk boldly through your life with an open, broken heart." (Haley signs her emails with this.) |

---

## 7. Testimonials

✅ One consistent, reusable testimonial component that works in different contexts (inline in an offering, featured on Home, etc.). Entries are tagged with a `context` (`teaching`, `garden`, `knitting`) so each section pulls its own. Sections with no testimonials yet simply show none.

| Context  | Attribution             | Quote                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Teaching | CMS student (anonymous) | "Dr. Haley's passion for science is infectious! It felt really good to be back in a classroom setting with a teacher who cares so much. I learned a lot in a very short time about fungi and the processes that allow them to exist. I'm seeing the world with more awe and wonder thanks to this course!" |
| Teaching | CMS student (anonymous) | "This class was very detailed and contained very specific scientific information. It was extremely informative and interesting."                                                                                                                                                                           |
| Garden   | Lana                    | _coming later_                                                                                                                                                                                                                                                                                             |
| Knitting | Tc                      | _coming later_                                                                                                                                                                                                                                                                                             |
| Knitting | Natalie                 | _coming later_                                                                                                                                                                                                                                                                                             |

✅ Spelling typos in testimonials are corrected (e.g. "specefic scientifc" → "specific scientific").

---

## 8. Media / Photos

- Source photos live in `original-images/` (not committed to git; organized by the user, descriptive filenames). Images need resizing/compression for web (target well under 500 KB each; generate multiple sizes for responsive loading).
- Every image needs alt text, stored in JSON next to the image path. Filenames are a good starting point for alt text.
- Photos with a credit (e.g. "photo by Darrell of CMS") show a small caption credit.

### Inventory & proposed placement

| Use                                                          | Files (`original-images/…`)                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Home hero / portrait** ✅                                  | `haley-mushroom-fall-sunny-day.HEIC` (HEIC isn't supported by most browsers, so convert it to JPG/WebP)                                                                                                                                                                                                                                                                                          |
| **Extra portraits** (About, Offerings, social preview image) | `haley-laughing-in-forest-with-mushrooms-on-colorful-log.jpg`, `haley-with-purple-mushroom.jpg`                                                                                                                                                                                                                                                                                                  |
| **Background / banner**                                      | `prairie-sunset.jpg`                                                                                                                                                                                                                                                                                                                                                                             |
| **Teaching & Workshops**                                     | `haley-and-student-on-mushroom-foray-helping-id-with-book-photo-by-DarrellofCMS-1/2/3`, `haley-helping-student-with-basked-id-mushrooms-in-forest.jpeg`, `haley-lecturing-projector-filled-seat-audience.jpg`, `haley-teaching-field-ecology-course.jpg`, `haley-teaching-children-in-class.jpg`, `haley-helping-elementary-school-students-at-native-plant-restoration-along-the-Kaw-river.JPG` |
| **Garden Support**                                           | `garden/haley-raised-beds-lana-garden*.jpg` (3), `garden/bare-raised-beds-1.jpg`, `garden/bare-raised-beds-with-mulch.jpg` (before/after style progression)                                                                                                                                                                                                                                      |
| **Garden — KU Community Garden story**                       | `garden/haley-planting-at-KU-comm-garden.JPG`, `garden/carrots-radish-onion-harvest-from-KU-community-garden.jpg`, `garden/radish-harvest-KU-comm-garden-1/2.JPG`                                                                                                                                                                                                                                |
| **Knitwear Repair**                                          | Before/after pair: `knitting/grey-sweater-before.jpg` → `knitting/grey-sweater-after.jpg`; showcase: `knitting/red-sweater-in-progress.jpg` → `knitting/red-sweater-finished.jpg`                                                                                                                                                                                                                |
| **About**                                                    | `haley-with-native-plant-photo-by-SarahWheelerofMckenzieRiverTrust.jpeg`, `haley-in-field-taking-notes-1/2/3.jpeg`, `haley-with-wild-carniverous-plants.jpg`, `haley-taking-measurement-in-experiment.JPG`, `haley-talking-about-pathogen-experiemnt-in-greenhouse-with-undergraduate-researchers.JPG`, `haley-on-stage-with-projector-presentation-on-praries.JPG`                              |

- ✅ Knitwear before/after pairs get a side-by-side `BeforeAfter` component.
- ✅ No video for now.
- ✅ Permissions (photos with children; Darrell of CMS and Sarah Wheeler of McKenzie River Trust) are likely fine. The user is confirming. Until then, any photo can be pulled with `"hidden": true`.

---

## 9. Content Editing Workflow

- All text lives in JSON files in `src/content/`. Editing a JSON file and pushing to `main` redeploys the site.
- Hidden/draft content: set `"hidden": true` on any offering, event, testimonial, or teacher.
- README gets a short "How to edit content" guide with examples (adding an event, a testimonial, a photo; unhiding Yoga).

---

## 10. Technical Architecture

**Existing scaffold (keep):** Vite + React 19 + TypeScript + Bootstrap 5, auto-deployed to GitHub Pages on push to `main`.

✅ All written content in **JSON** (replaces current `src/content/site.ts`).
✅ Reusable components, consistent styling throughout.
✅ An **SCSS** file defines the custom color palette and fonts. ✅ Sizes and spacing use Bootstrap's built-in scale (no custom sizes).

Approach:

- **Styling:** Use Bootstrap's SCSS source and override its color and font variables from a single `src/styles/_theme.scss`, so all Bootstrap components pick up the custom palette. Pages are styled with Bootstrap utility and component classes; `main.scss` contains no custom classes. The accent colors are added to Bootstrap's theme colors as `accent` and `lilac`. Add `sass` as a dev dependency.
- **Routing:** `react-router` for multiple pages. GitHub Pages has no server-side routing, so copy `index.html` to `404.html` at build time so deep links like `/about` work.
- **Content files** (draft): `src/content/site.json` (title, nav, footer, profile links, sliding-scale note), `offerings.json`, `knitwear.json`, `events.json`, `about.json` (bio, highlights, timeline), `teachers.json`, `testimonials.json`, `contact.json` (email, inquiries with subject + body).
- **Types:** TypeScript types for each JSON file so mistakes surface at build time.
- **Components** (draft): `Layout`, `Header`/`Nav`, `Footer`, `Logo`, `Hero`, `Section`, `OfferingCard`, `PriceTiers`, `SlidingScaleNote`, `Testimonial`, `TestimonialList`, `EventCard`, `EventList`, `Timeline`, `TeacherCard`, `ContactLink`, `ContactLinks`, `PhotoGallery`.
- **Accessibility & SEO:** semantic headings, alt text, sufficient color contrast, page titles and meta descriptions per page.
