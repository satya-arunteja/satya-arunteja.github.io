# satya-arunteja.github.io

Personal portfolio of Satya ArunTeja, Mechatronics Engineer.
Live at **https://satya-arunteja.github.io**.

Built with Next.js, React and Tailwind CSS, exported as a static site and
published by GitHub Actions on every push to `main`.

## Editing content

All the text lives in five files. You don't need to touch anything in `src/components/`.

| What | File |
|---|---|
| Name, title, intro, links | `src/data/profile.ts` |
| Path cards (work, study, internships) and courses | `src/data/path.ts` |
| Project cards and filter buttons | `src/data/projects.ts` |
| CAD and analysis gallery | `src/data/cad.ts` |
| The six front-page panels and the repo row | `src/data/showcase.ts` |

## Pictures and files

| To change | Do this |
|---|---|
| Profile photo | Replace `public/media/profile.jpg` (keep the same name) |
| A showcase panel | Put the photo or `.mp4` in `public/media/projects/` and set `src` in `showcase.ts` |
| A project card image | Same folder; set `image` in `projects.ts` |
| A CAD gallery image | Put it in `public/media/cad/` and add it to `images` in `cad.ts` |
| CV | Replace `public/pdf/Satya_ArunTeja_Resume.pdf` |

Every push to `main` rebuilds the site in about 2 minutes (see the **Actions** tab).

## Running it on your computer (optional)

```bash
npm install
npm run dev        # open http://localhost:3000
npm run build      # static site goes to out/
```
