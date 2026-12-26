# Vishal Kumar Thakur — Portfolio

A Next.js App Router portfolio with project case studies, an accessible HTML résumé,
and a downloadable A4 PDF at `/resume.pdf`. The current production domain is
[vishalthakur.tech](https://vishalthakur.tech).

## Development

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run resume:pdf
npm run build
```

Edit identity and skills in `src/content/site.ts`, case studies in
`src/content/projects.ts`, and résumé-specific entries in `src/content/resume.ts`.
Case-study routes and the sitemap derive from the project list.

After changing résumé content, run `npm run resume:pdf` to regenerate the one-page A4
PDF at `public/resume.pdf` from the same TypeScript content as `/resume`. Check that the
download opens and its text is selectable.

The contact form prepares an email draft locally. To enable website delivery later,
first approve a provider and a verified recipient, then add a server-side integration
with validation, rate limiting and spam protection. Keep provider secrets on the server.

Run `npm run start -- --port 3216` after building and `npm run test:smoke` in another terminal.
The smoke tests cover the route inventory, canonical URLs, the www redirect, the resume
and social images.

The Content Security Policy is report-only. It allows Next.js inline bootstrap scripts
and keeps analytics requests on the same origin. Review browser violations on the target
deployment before considering enforcement.

## Assets

Newsreader and DM Sans are served locally using Next.js and Fontsource. Both
Fontsource packages include their SIL Open Font License. The letter wheel in
`src/components/LetterWheel.tsx` is an original decorative SVG.
The Kryptonite artwork is from Team Kryptonite’s public repository, under the MIT
license included beside it in `public/projects`. The Hungriees and Diamond Jewellers captures are existing portfolio assets.
The DKOM screenshot shows the public catalogue at https://www.dkom.store/ on December 27, 2026. The social marks are Font Awesome
6 brand icons via React Icons (https://fontawesome.com/license/free, CC BY 4.0).
