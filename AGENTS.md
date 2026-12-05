# Kordus Website

Static marketing site for `kordus.ai` built with Next.js (`output: "export"`) + Tailwind CSS v4, based on `cruip/open-react-template`, deployed via GitHub Actions to GitHub Pages.

## Rules

1. **Keep it statically exportable:** `next.config.js` must keep `output: "export"` and `images: { unoptimized: true }`. Do not add server-only routes or runtime APIs.
2. **Keep messaging aligned:** Copy should stay consistent with `repos/kordus-brain/product/pitch-vision-icp.md`.
3. **Preserve `public/CNAME`:** Do not delete `public/CNAME` (`kordus.ai`) — it gets copied into `out/CNAME` for GitHub Pages custom domain routing.
4. **Verify build before pushing:** Run `npm run build` to confirm static export succeeds cleanly.
