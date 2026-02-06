# Specification

## Summary
**Goal:** Restore mall photo visibility in the deployed preview by fixing generated-asset filenames/paths, making asset URLs base-path safe, and adding a clean fallback for broken images.

**Planned changes:**
- Audit all image references used by the hero section, design shop image block, and the `mallGalleryConfig`-driven gallery; ensure each referenced file exists under `frontend/public/assets/generated/` with the exact filename, extension, and any `.dim_*` suffix.
- Replace hard-coded `/assets/generated/...` paths with base-URL-aware URL construction (e.g., using `import.meta.env.BASE_URL`) and apply consistently across `HeroSection`, `DesignShopAreaSection`, and the gallery config/rendering.
- Add a user-visible fallback UI for gallery tiles when an image fails to load (e.g., neutral placeholder + “Image unavailable”), keeping the grid layout intact and not breaking lightbox for working images.

**User-visible outcome:** Mall photos reliably load in the hero, design shop section, and gallery on both mobile and desktop (including non-root deployments), and any missing/broken images display a clean “Image unavailable” placeholder instead of a broken image icon.
