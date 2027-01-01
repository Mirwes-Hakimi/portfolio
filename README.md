# KBL Web Solutions

Marketing and portfolio site for [KBL Web Solutions](https://www.kblwebsolutions.com), a web development and AI integration business based in the Bay Area, California.

Built with React (Create React App), Tailwind CSS and lucide-react. No runtime animation library: scroll reveals are CSS + `IntersectionObserver`.

## Scripts

```bash
npm install        # install dependencies
npm start          # dev server at http://localhost:3000
npm run build      # production build in ./build
```

Deployed on Vercel (`vercel.json` adds security and cache headers).

## Project structure

```
public/
  index.html       # title, meta, Open Graph, Twitter, JSON-LD, self-hosted @font-face
  sitemap.xml, robots.txt, 404.html, manifest.json
  favicon.*, icon-*.png, apple-touch-icon.png, og-image.png
  fonts/           # Inter (variable) + JetBrains Mono, latin subset
  images/projects/ # optimized WebP screenshots (720w + 1280w)
src/
  data/content.js  # ALL copy: contact info, services, projects, AI capabilities, process
  components/      # Navbar, Hero, TechStrip, Services, VoiceAgent, Projects, AICapabilities,
                   # Process, About, Contact, Footer
  components/ui/   # Button, Icon, Logo, Reveal, SectionHeading
  hooks/           # useActiveSection
```

## Updating content

Almost everything you'll want to change lives in [`src/data/content.js`](src/data/content.js):

- **Contact details / links:** `site`
- **Add a project:** add an entry to `projects` and drop `<slug>-720.webp` and `<slug>-1280.webp` (16:10 screenshots) into `public/images/projects/`. The first project is rendered as the featured card.
- **AI phone receptionist section:** `voiceAgent` (features, the Best Driving School call flow, and `demoPhone`).
- **Contact phone / demo line:** `site.phone` (contact section and footer) and `voiceAgent.demoPhone` ("Call the demo" button). Also update the JSON-LD `telephone` in `public/index.html`.
- **Placeholders to fill (search for `TODO(Hakimi)`):** `startingPrice` on each service (shown on the card when set).
- **Contact form:** sends through EmailJS (`emailjs` in `content.js`; fields `user_name`, `user_email`, `message`). The "What do you need?" selection is prepended to `message`.

Only add claims you can demonstrate: real links, real features, no invented metrics.

## SEO checklist when the domain or copy changes

- Update the canonical, `og:*`, `twitter:*` and JSON-LD in `public/index.html`
- Update `public/sitemap.xml` and `public/robots.txt`
- Re-generate `public/og-image.png` (1200×630)
