# Asmitha A Port Folio

Single-page portfolio of Asmitha A, a .NET full stack / backend developer: hero, about, skills, experience, projects, education and contact, with a dark and a light theme.

## Libraries used

1. **React 19** – builds the page from reusable components.
2. **TypeScript** – typed code for every component and for the content file.
3. **TanStack Start + TanStack Router** – the app framework: serves the page, and sets the page title, description and social share tags.
4. **Vite** – development server and production build.
5. **Tailwind CSS v4** – all styling; the colour palette and fonts are defined as theme tokens in `src/styles.css`.
6. **GSAP** – the animation engine behind every entrance, parallax and magnetic effect.
7. **GSAP ScrollTrigger** – GSAP plugin that ties animations to scrolling (section fade-ups and the sliding "DEVELOPER" word).
8. **shadcn/ui Button** (built on **Radix UI Slot** and **class-variance-authority**) – the button component and its variants.
9. **lucide-react** – icons (arrow, map pin, mail, copy, download, menu, external link, sun and moon).
10. **clsx + tailwind-merge** – combine class names without conflicts.
11. **Google Fonts** – Bebas Neue (hero name), Inter (text) and JetBrains Mono (small tech labels).
12. **HTML Canvas API** (built into the browser, no library) – draws the cursor dot background.
13. **Vitest + Testing Library** – automated tests.
14. **ESLint + Prettier** – code checking and formatting.

## Animations and effects

### On page load (hero)

1. **Name letters rise in** – each letter of "ASMITHA A" moves up and fades in, one after another.
2. **Glow scales up** – the soft orange glow behind the photo grows from 75% to full size while fading in.
3. **Photo fades in** – the cut-out portrait appears after the glow.
4. **Text fades up** – role label, value statement, location and buttons fade in and move up 16px, one after another.
5. **Chips and badge pop in** – the three floating labels (.NET, C#, React) and the round badge scale up from 85% and fade in.

### Continuous

6. **Rotating text badge** – the circular "FULL STACK DEVELOPER" text turns one full circle every 24 seconds.

### On mouse move

7. **Hero parallax** – glow, photo, badge and chips shift with the cursor at different depths (5, 10, 12 and 15px at most), and settle back when the cursor leaves.
8. **Magnetic buttons** – "View Projects" and "Contact Me" drift up to 8px towards the cursor while hovered.
9. **Cursor dot background** – a grid of gray 1px dots, 14px apart, visible only within 140px of the cursor and fading smoothly at the edge. It sits behind all content and never blocks clicks.

### On scroll

10. **Sliding backdrop word** – the large outlined "DEVELOPER" text behind the hero slides sideways slowly as the page scrolls.
11. **Section fade-up** – each section's heading and content fade in and move up 28px the first time they enter the screen.
12. **Smooth scrolling** – navbar links glide to their section.

### Hover and static effects

13. **Buttons** – orange outline that fills with orange on hover.
14. **Links and icons** – navbar links, social icons and contact links change to orange on hover.
15. **Project cards** – on hover the border turns orange, a soft shadow appears and the card lifts by 2px.
16. **Glass chips and badge** – semi-transparent with a background blur.
17. **Photo bottom fade** – the lower part of the portrait fades into the page background.
18. **Theme toggle** – switches between dark (default) and light and remembers the choice.

### Accessibility and performance rules

19. **Reduced motion** – visitors who turned on "reduce motion" on their device get a static page with no entrance, scroll or parallax animation.
20. **Touch devices** – parallax, magnetic buttons and the dot background are switched off where there is no mouse.

## Where things live

- `src/data/portfolio.ts` – all text, links, skills and projects.
- `src/components/portfolio/` – the page sections.
- `src/components/portfolio/motion.ts` – GSAP setup and the reduced-motion and mouse checks.
- `src/components/portfolio/Hero.tsx`, `Magnetic.tsx`, `DotField.tsx`, `Section.tsx` – the animations listed above.
- `src/styles.css` – colours, fonts and theme tokens.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://asmitha-a-port-folio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3efa01f9-36ca-5cdc-9861-2661910dcc6b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
