# fungalhay

Website for **Fun Gal Hay | Dr. Haley Burrill** at [fungalhay.com](https://fungalhay.com).
Built with Vite, React, TypeScript, Bootstrap 5 (Sass), and React Router. The full plan is in [docs/plan.md](docs/plan.md).

## Develop

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # checks content + builds to dist/

Pushes to `main` build and deploy to GitHub Pages via `.github/workflows/deploy.yml`.

---

## Editing content

All text lives in JSON files in [`src/content/`](src/content). You never need to touch the page code to change wording.

| File                | What's in it                                                                         |
| ------------------- | ------------------------------------------------------------------------------------ |
| `site.json`         | Site title, subtitle, menu, footer, profile links, default sliding-scale note        |
| `home.json`         | Home page: hero photo and intro, preview cards, featured testimonial, closing banner |
| `offerings.json`    | Teaching & Workshops, Garden Support, Yoga (hidden)                                  |
| `knitwear.json`     | Knitwear Repair page                                                                 |
| `events.json`       | Workshops and classes (upcoming and past)                                            |
| `about.json`        | Bio, highlights, education, experience, photo gallery                                |
| `teachers.json`     | Teachers & inspirations                                                              |
| `testimonials.json` | All testimonials                                                                     |
| `contact.json`      | Email address and the inquiry links (subject + short email prompt)                   |

After editing, run `npm run build`. If something is misspelled or missing (like a missing comma or a field name typo), the build stops and tells you which file and field to fix.

**JSON tips:** text goes in `"double quotes"`; items in a list are separated by commas, with **no** comma after the last one; to use a `"` inside text, write `\"`.

### Hiding something without deleting it

Add `"hidden": true` to any offering, event, testimonial, teacher, or photo. Remove it (or set it to `false`) to show it again.

**To launch Yoga:** in `offerings.json`, find the entry with `"id": "yoga"`, update its description, and change `"hidden": true` to `"hidden": false`.

### Adding a testimonial

In `testimonials.json`, copy an entry and change it. `context` decides where it shows up: `"teaching"`, `"garden"`, `"knitting"`, or `"yoga"`. Lana, Tc, and Natalie already have hidden placeholder entries: paste in their quote and remove `"hidden": true`.

### Adding an event

In `events.json`, copy the existing event and change the details. Dates are `YYYY-MM-DD` and times are 24-hour (`"18:00"`). Events move from Upcoming to Past automatically once their last date has passed. Use `registrationUrl` for an external sign-up page, or `"inquiry": "teaching"` to have people sign up by email instead.

### Adding a teacher

In `teachers.json`, copy an entry. Required: `name`, `description`, `location`, `link`. Optional: `quote`, `image`.

### Changing contact links

In `contact.json`, each inquiry has a `subject` and a `body` (a list of up to two short lines) that are pre-filled when someone clicks the link. The `id` is used by buttons elsewhere on the site, so don't change ids.

---

## Adding photos

1. Put the original photo in `original-images/` (or `original-images/garden/`, `original-images/knitting/`). This folder is not committed to git, so keep your own copy of the originals. Use a descriptive filename with no spaces. JPG, JPEG, PNG, and HEIC all work.
2. Run `npm run images`. This makes web-sized copies in `public/images/` (macOS only).
3. Reference it in JSON by its path inside `original-images/`, exactly as named, with alt text describing it:

       { "src": "garden/my-new-photo.jpg", "alt": "Haley planting tomatoes", "credit": "Photo by …" }

`credit` and `caption` are optional and show under the photo.

---

## Changing colors, fonts, and the logo

- **Colors:** [`src/styles/_theme.scss`](src/styles/_theme.scss). The active palette is _Forest Floor_; _Wild Mushroom_ and _Twilight Meadow_ are there too, commented out. Swap which block is active to switch.
- **Fonts:** Fraunces (headings) and Nunito Sans (body), loaded in `index.html` and named in `_theme.scss`.
- **Logo:** replace [`public/logo.svg`](public/logo.svg). It's used in the header, the footer, and as the browser tab icon.

## Styling rule of thumb

Use Bootstrap's own classes for layout, spacing, and color (`py-5`, `col-lg-8`, `card`, `ratio ratio-4x3`, `bg-primary bg-opacity-10`, `border-accent`, etc.) rather than writing custom CSS. `src/styles/main.scss` only passes the theme to Bootstrap. The two accent colors are available as Bootstrap colors named `accent` (pink) and `lilac`.
