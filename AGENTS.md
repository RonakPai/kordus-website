# Kordus Website

Static marketing site for `kordus.ai` built with Next.js (`output: "export"`) + Tailwind CSS v4, based on `cruip/open-react-template`, deployed via GitHub Actions to GitHub Pages.

## Rules

1. **Keep it statically exportable:** `next.config.js` must keep `output: "export"` and `images: { unoptimized: true }`. Do not add server-only routes or runtime APIs.
2. **Keep messaging aligned:** Copy should stay consistent with the idea marked `status: pursuing` in `repos/kordus-brain/ideas/`; until one exists, ask before changing site messaging. Keep the site deliberately vague (no vertical/ICP lists, no metrics like "99%", no platform/API claims) and in the plain light editorial style (serif headlines, no gradients, glows, badges, or card grids).
3. **Preserve `public/CNAME`:** Do not delete `public/CNAME` (`kordus.ai`) — it gets copied into `out/CNAME` for GitHub Pages custom domain routing.
4. **Verify build & render before pushing:** Run `npm run build` and visually inspect the rendered site (avoid scroll-hide libraries like AOS or broken Tailwind v4 `[mask-composite:exclude_!important]` hacks that can hide content).
