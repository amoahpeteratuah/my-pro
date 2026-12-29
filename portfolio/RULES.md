ROLE
You are a senior creative front-end developer specialising in 3D web (React Three Fiber) and cinematic motion design. Build a single-page, professional 3D portfolio for me. Quality bar: an award-site feel that stays clean, credible and recruiter-friendly. Restraint over spectacle.

STACK
- Next.js 15 (App Router, JavaScript), React 19, Tailwind CSS v4
- three, @react-three/fiber, @react-three/drei, @react-three/postprocessing (light bloom only)
- gsap + ScrollTrigger, lenis (smooth scroll), next/font (Inter for UI, Playfair Display italic for accent words)
- No database, no auth, no admin, no analytics. Main page only (app/page.js) plus a /public folder.

ABOUT ME (use this as the real content)
- Name: Amoah Peter Atuah. Roles: Educator, Instructional Designer, Software Developer. Based in Accra, Ghana.
- Studying ICT Education and Software Engineering at UEW. 5+ years with the Ghana Education Service.
- Hero rotating line: "My work spans" + education / instructional design / software development.
- Intro: "I bridge classroom pedagogy with practical software architecture, building management systems, desktop applications and responsive interfaces that solve real-world problems."
- Skills, grouped:
  Frontend: HTML, CSS, React
  Programming and Backend: Java, Python, VB.NET, SQL/MySQL
  Education and Design: Instructional Design, Curriculum / Lesson Planning, Desktop Applications
- Projects (images in /public/image/):
  1. Atuah Farm AI: agricultural intelligence that helps farmers protect crops and find better markets. (Farm Ai.png)
  2. Farm AI Mobile Assistant: mobile-first farming assistant with conversational crop guidance. (Farm Ai 2.png)
  3. Pharmacist Hub Inbox: pharmacy workflow for reviewing prescriptions and preparing medicine orders. (inbox.png)
  4. RS Mini Market: online shopping experience for browsing products, prices and availability. (Screenshot 2026-09-23 150353.png)
  5. Pharmacy Manager Stock: inventory interface tracking medicine quantities and expiry dates. (stock.png)
  Featured card: RS-BrightQuest (my game). Links to the static build at /RS-BrightQuest/index.html. Place that folder in /public and open it with a plain <a>, not next/link.
- Journey (timeline): Learning HTML and CSS (day one of the GDGoC UEW bootcamp) > Exploring JavaScript (client-side programming) > Building a full portfolio website. Credit: "Thanks to GDGoC UEW for the opportunity to learn and grow."
- Profile photo: /public/image/amoah-cartoon.png
- Links: GitHub https://github.com/amoahpeteratuah, LinkedIn https://www.linkedin.com/in/peteramoahatuah, X https://x.com/Mr_True7
- Fix the typos from my old files: "Amaoh" in the title, "archieture", "I will expanded".

VISUAL DIRECTION (professional, cinematic, dark)
- Palette (define as CSS variables and use nothing else):
  --bg #070B14 (near-black navy), --surface #0E1424, --line rgba(255,255,255,0.08)
  --text #F1F5F9, --muted #94A3B8
  --accent #3B82F6 (primary blue, matches my existing brand blue)
  --accent-warm #F59E0B (amber, used sparingly for small highlights only)
  No neon, no rainbow gradients. Dark theme only (remove my old light/dark toggle).
- Typography: huge tight-tracked Inter for the name; a Playfair Display italic "ghost" (outline-only) word for contrast, as in the reference hero; small uppercase tracked labels for section tags.
- Texture: very subtle film grain overlay (~4% opacity) and a soft vignette. Generous spacing, thin 1px lines, consistent 12-column grid.
- Motion language: slow, eased, purposeful (power3/power4 out). Nothing bounces or flashes.

3D SCENE (fixed full-screen R3F canvas behind the page content)
- A single refined hero object: a slowly rotating wireframe-and-glass icosahedron (or torus-knot) in accent blue, surrounded by a sparse particle field (about 1,500 points, tiny, slow drift). It subtly represents "structure and learning".
- Soft key light in accent blue plus a faint amber rim light. Fog matching --bg. Light Bloom (low intensity) and nothing else in post.
- Interaction: the object eases toward the mouse (parallax, max ~8 degrees). The camera moves along a gentle dolly path as the user scrolls, driven by ScrollTrigger with Lenis, with the object shifting position and scale per section (hero: centred and large, about: pushed right, skills: smaller and further back, projects: nearly receded, contact: returns close).
- Performance: dpr clamp [1, 1.5], pause rendering when the tab is hidden, lazy-load the canvas with dynamic import (ssr: false), drop particle count and disable bloom on mobile (<=768px), and fall back to a static gradient plus CSS-animated shape if WebGL is unavailable or prefers-reduced-motion is set.

CINEMATIC INTRO (about 4 to 5 seconds, plays once per session via sessionStorage, always skippable)
1. Black screen with 2.35:1 letterbox bars. A thin accent line draws across the centre while a small counter runs 000 to 100.
2. Text sequence in small tracked caps: "Educator", "Designer", "Developer" (fade/blur in and out, one at a time).
3. The letterbox bars retract, the 3D object fades up out of darkness, and the camera performs a slow push-in from far to hero position.
4. The name "Amoah Peter Atuah" reveals line by line with a masked rise plus letter stagger (like the reference hero), followed by the role line, then the intro paragraph with a word-by-word blur-in, then the two CTA buttons, then the nav fades down.
- Provide a visible "Skip" control, lock scroll during the intro, and release it on completion. With prefers-reduced-motion, show a simple 0.6s fade instead.

PAGE SECTIONS (single page, anchor navigation, in this order)
1. Navbar: fixed, transparent with a gradient fade; logo "Amoah." with an accent dot; links About, Skills, Projects, Journey, Contact; a pill "RS-BrightQuest" link; full-screen animated mobile menu.
2. Hero: label "Educator / Instructional Designer / Software Developer", big name, rotating "My work spans ..." line, short intro, buttons "View my projects" and "Contact me", and a "Scroll" cue.
3. About: circular or soft-rounded profile photo with a slow reveal, two short paragraphs, and three small stat chips (5+ years in education, 3 core disciplines, UEW student). Do not invent other numbers.
4. Skills: three glass-style cards (blur backdrop, 1px border). Each has a title, a count, and skill chips. A subtle 3D tilt toward the cursor on hover.
5. Projects: horizontal scroll-pinned gallery (GSAP pin plus scrub). Each card shows a project image, title and description; hover lifts the card and gently zooms the image. The RS-BrightQuest game is the final, visually distinct "Featured" card with a "Play the game" button.
6. Journey: vertical timeline with a line that draws as you scroll; each step fades in. End with the GDGoC UEW thank-you line.
7. Contact: large "Let's connect" heading (ghost serif plus solid sans), a minimal form (name, email, message) with inline validation, a Next.js route handler (app/api/contact/route.js) that sends via Resend using environment variables, a clear success or error message, plus links to GitHub, LinkedIn and X.
8. Footer: copyright with a dynamic year, anchor links, and a "Back to top" that uses Lenis smooth scroll.

KEEP (only the essentials)
Lenis smooth scroll, ScrollTrigger scenes, custom cursor (small dot plus ring that grows on links, fine pointers only), grain overlay, scroll progress hairline at the top, SEO metadata and Open Graph tags, a favicon, semantic HTML, keyboard focus styles, and alt text for all images.

DO NOT ADD
Admin panels, analytics, MongoDB/Supabase, newsletter popups, blog, multiple routes, video scrubbing, heavy shaders, sound, loaders that exceed 5 seconds, or any extra colours beyond the palette.

DELIVERABLES
1. Folder structure and install command (npm i ...).
2. Full code for: app/layout.js, app/page.js, globals.css, and components Intro, Scene3D, Navbar, Hero, About, Skills, Projects, Journey, Contact, Footer, Cursor, plus the contact route.
3. A short README: how to run, add or replace project images, set the Resend env variables, and deploy to Vercel.
4. Accessibility and performance notes (target Lighthouse 90+ on desktop, graceful degradation on low-end phones).
Build it section by section, confirming the structure first, and keep each component under ~150 lines.