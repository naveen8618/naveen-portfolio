# Naveen M — Portfolio

A premium, dark-themed personal portfolio for **Naveen M**, a Python Full Stack Developer and Generative AI enthusiast. Built with semantic HTML5, modern CSS and vanilla JavaScript — no frameworks, no build step.

All editable content lives in one file: **`js/data.js`**.

---

## Highlights

- Premium dark visual system with purple and electric-blue accents
- Fully responsive layout: desktop, tablet and mobile
- Sticky header, mobile menu, active-section tracking and smooth scrolling
- Subtle reveal-on-scroll animations with `prefers-reduced-motion` support
- Data-driven skills, projects, certificates, achievements and resumes
- Accessible resume picker using the native `<dialog>` element
- Resume links always visible; a download is only hidden if the PDF returns 404
- Scroll progress bar, hero highlights, copy-email button with toast
- Real `mailto:` and `tel:` contact links
- SEO metadata, Open Graph tags, JSON-LD structured data and a social preview image
- Ready to deploy on Cloudflare Pages (`_headers`, `404.html`, `robots.txt` included)

---

## Project structure

```text
portfolio/
├── index.html                  Page shell and section mount points
├── css/
│   └── style.css               Design system, layout and responsive styles
├── js/
│   ├── data.js                 ALL editable content (single source of truth)
│   └── main.js                 Rendering, navigation, animations and interactions
├── assets/
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile.jpg         Hero portrait
│   │   ├── og-image.jpg        Social sharing preview (1200 × 630)
│   │   └── projects/           Project cover images
│   ├── certificates/           Optional certificate images (currently empty)
│   └── resume/
│       ├── Naveen_Python_Full_Stack_Resume.pdf
│       └── Naveen_Generative_AI_Resume.pdf
├── favicon.ico
└── README.md
```

---

## View the site locally

The site works from `index.html`, but the resume availability check needs a web server. Use any static server from the project folder:

```powershell
# Python
python -m http.server 4173

# or Node.js
npx serve .
```

Then open <http://localhost:4173>.

> Opening the site with `file://` still works; the resume links simply assume local files exist.

---

## Editing content

Open **`js/data.js`** and edit the exported `window.PORTFOLIO_DATA` object. Refresh the browser to see changes. No HTML or CSS edits are needed for normal content updates.

### Personal details and hero

| Field | Purpose |
| --- | --- |
| `personal.name` | Full name used in branding and structured data |
| `personal.initials` | Two-letter monogram in the header and footer |
| `personal.email` / `phone` / `phoneHref` | Contact details; `phoneHref` is digits with country code for `tel:` |
| `personal.location` | Displayed location |
| `personal.availability` | Green status pill in the hero |
| `hero.*` | Greeting, role, intro, buttons and floating cards |
| `meta.*` | Page title, description, keywords and social image |

Hero buttons support these fields:

- `label` — button text
- `href` — link target (`#projects`, `#contact`, etc.)
- `style` — `primary`, `secondary` or `ghost`
- `icon` — icon key such as `arrowRight`, `mail`, `download`
- `action: "resume-picker"` — opens the resume chooser instead of navigating

### About, education and training

- `about.paragraphs` — one string per paragraph
- `about.focus` — focus-area chips
- `about.currently` — the “Currently” card
- `education` and `training` — timeline entries with `type`, `title`, `organisation`, `location`, `period`, `description` and optional `meta`

The “Education & training” timeline is built automatically by combining both arrays.

### Skills

Skills are grouped by category:

```js
{
  id: "programming",
  title: "Programming & Web",
  icon: "code",
  description: "The foundations I use to build web experiences.",
  items: ["Python", "HTML", "CSS", "JavaScript (Basic)"],
  wide: false
}
```

- **Add a category:** append another object to `skills`
- **Remove a category:** delete its object
- **Add or remove a skill:** edit its `items` array
- **Make a category full-width:** set `wide: true`

Available icon keys include `code`, `server`, `sparkles`, `brain`, `wrench`, `graduation`, `star`, `calendar`, `mail`, `phone` and `file`.

### Projects

Each project accepts:

| Field | Notes |
| --- | --- |
| `name`, `category`, `description` | Core card content |
| `involvement` | Short context line, e.g. “Full-stack development project” |
| `status` / `statusTone` | Label and colour: `live`, `source` or `progress` |
| `image` / `imageAlt` | Cover image path and accessible description |
| `tech-tags` via `technologies` | Array of technology labels |
| `liveUrl` | Omit or leave empty to hide the live button |
| `githubUrl` | Omit or leave empty to hide the source button |
| `features` / `featureLabel` | Optional feature list |
| `note` | Optional accuracy note shown beneath features |

Buttons are only rendered when a URL exists. Keep claims accurate: the two client websites are labelled **showcases**, and the AI chatbot remains **In Progress** with **Planned capabilities**.

To add a project cover, place an image in `assets/images/projects/` (a 16:10 ratio works best, around 1600 × 1000) and point `image` to it.

### Certificates

```js
{
  id: "python-basic",
  title: "Python (Basic)",
  platform: "HackerRank",
  status: "Verified",
  url: "https://www.hackerrank.com/certificates/…",
  visible: true
}
```

- Set `visible: false` to hide a certificate without deleting it
- `url` should be the individual credential page
- `image` is optional; add a certificate image under `assets/certificates/` and set the path if you want it displayed

### Achievements

- `value` and optional `suffix` — large number, e.g. `200+` or `5★`
- `label` and `description` — supporting text
- `tone` — `purple`, `blue` or `green`
- `url` — optional; the card becomes a link when present
- `visible` — set to `false` to hide

### Resumes

`resumeSection.items` controls both resume cards and the resume picker:

| Field | Purpose |
| --- | --- |
| `title`, `subtitle`, `description` | Card copy |
| `file` | Path to the PDF inside `assets/resume/` |
| `downloadName` | Filename suggested to the visitor |
| `tags` | Small focus labels |
| `icon` / `tone` | Visual style (`purple` or `blue`) |
| `visible` | Set to `false` to remove a card and picker option |

To update a resume:

1. Replace the PDF at the existing path, **or** put a new PDF in `assets/resume/` and update `file`.
2. Keep `downloadName` descriptive and role-specific.
3. Refresh the site — the browser checks that the PDF is reachable before showing the download button.

If a file is missing, its download button is hidden and the status reads “PDF unavailable”. No broken links are shown.

> **Important:** `Naveen_Generative_AI_Resume.pdf` is currently a copy of the Python Full Stack resume placeholder. Replace it with the real Generative AI resume before publishing.

### Photo, social links and contact

- Replace `assets/images/profile.jpg` to change the hero portrait. Use a portrait-orientation image (roughly 1200 × 1400 or taller); the frame crops to 4:5.
- Add, remove or reorder social profiles in the `socials` array. Supported icon keys: `linkedin`, `github`, `leetcode`, `hackerrank`.
- Contact buttons use `personal.email` and `personal.phoneHref` directly. There is no contact form and no fake submission flow.

### Navigation and footer

- `navigation` controls the header links, footer quick links and active-section behaviour. Each item needs `label` and `href` (an in-page anchor).
- `footer.tagline` is shown in the footer brand area.

---

## Customising the design

Design tokens are at the top of `css/style.css`:

```css
:root {
  --bg: #080812;
  --bg-soft: #101020;
  --card: #151528;
  --purple: #8b5cf6;
  --blue: #38bdf8;
  --muted: #a1a1b5;
}
```

Change these variables to adjust the palette globally. Typography uses **Sora** for display text and **Manrope** for body text, loaded from Google Fonts in `index.html`.

---

## Deploying to Cloudflare Pages

### Option A — Direct upload

1. Go to the Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Name the project.
3. Upload the entire `portfolio` folder (or drag it into the upload area). Do **not** upload only `index.html`; the `css`, `js` and `assets` folders are required.
4. Deploy. Cloudflare serves `index.html` as the root document.

### Option B — Git integration

1. Push this folder to a GitHub or GitLab repository.
2. In Cloudflare Pages, create a project and connect the repository.
3. Use these build settings:
   - **Framework preset:** None
   - **Build command:** leave blank
   - **Build output directory:** `/` (the repository root)
4. Deploy.

### After deploying

- Set a custom domain in **Pages → Custom domains** if desired.
- Update the Open Graph and Twitter image URLs in `index.html` and `meta.ogImage` in `js/data.js` to the full public URL (for example `https://your-domain.com/assets/images/og-image.jpg`). Most social platforms require absolute URLs for previews.
- Once the final domain is known, add a canonical URL and `og:url` to `index.html` using that domain, so search engines and social platforms reference the correct address.
- Add the live URL to your LinkedIn, GitHub and resume.

No environment variables, server code or build tooling are required.

---

## Accessibility and performance notes

- Skip link, visible focus styles, labelled landmarks, `aria-current` on the active nav link and keyboard-operable menu/dialog
- Native `<dialog>` handles focus trapping and Escape
- Decorative SVGs are hidden from assistive technology
- Images include dimensions and lazy loading below the fold
- Animations are disabled automatically under `prefers-reduced-motion: reduce`
- The resume picker closes with Escape, the close button or a backdrop click

To re-test after changes:

1. Open the site over HTTP, not `file://`, so the resume availability check can run.
2. Check the browser console for errors.
3. Test at widths around 1440, 1024, 768, 600 and 390 pixels.
4. Tab through the header, resume picker and all links.

---

## Content accuracy

This portfolio deliberately avoids invented employment, testimonials, statistics and project claims:

- Client websites are presented as **showcases**, not solo builds.
- The AI chatbot is marked **In Progress**, and its features are labelled **planned**.
- Certificates link to their individual HackerRank verification pages.
- Achievement numbers reflect the supplied information only.

Please keep this accuracy when editing `js/data.js`.

---

## Licence

Personal portfolio content and images belong to Naveen M. The site code may be reused and adapted for personal portfolio purposes.

---

## Before you go live

1. Replace `assets/resume/Naveen_Generative_AI_Resume.pdf` with the real Generative AI resume (it is currently identical to the Full Stack one).
2. After Cloudflare gives you your URL, make `og:image` / `twitter:image` in `index.html` absolute (e.g. `https://your-site.pages.dev/assets/images/og-image.jpg`) and add `<link rel="canonical">` and `og:url`.
