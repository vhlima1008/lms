# Phase 02 — One Music visual architecture and component modernization

**Review date:** 2026-12-04
**Status:** Implemented; runtime-verified on the review fixture. Changes are staged without a commit, per the repository owner’s instruction.

## 1. Executive summary

Phase 02 adds a responsive One Music shell, a compact desktop sidebar, responsive album and artist grids, a three-region persistent player, structural design tokens, and borderless button and input styling. The desktop player now spans the full bottom edge, including the strip beneath the sidebar. This keeps the compact sidebar arrangement the owner preferred while using that otherwise empty area. The later sidebar distribution experiments were removed.

The Phase 01 semantic color sheet was preserved. One Music assets are used for the sidebar brand, compact mark, and favicon. No application framework, API, authentication rule, data schema, or playback model was replaced.

## 2. Initial interface problems

The Wt application used Bootstrap Solar for most geometry and a narrow horizontal navbar above a single content container. Album and artist columns were fixed at breakpoint-defined counts. The player was a compressed horizontal row with progress in its own strip. Page headings had no shared shell, and secondary actions, filters, and account controls competed for space in the navbar.

The redesign reuses the existing Wt widgets, Bootstrap Solar theme, XML templates, and semantic color tokens rather than adding a second component framework.

## 3. Implemented application shell

- `LmsApplication` supplies a persistent shell, route-aware heading, active route marker, and the existing filter widget in a shared toolbar.
- The desktop sidebar keeps the compact arrangement: brand and four library destinations at the top. Administration and account controls sit at the shell’s upper-right, outside the sidebar and player, with toolbar space reserved so they do not cover the filters.
- The sidebar ends above the player. The player covers the entire viewport width from the left edge, so the area under the sidebar becomes part of the player rather than an unused strip.
- Existing routes, Wt navigation history, active filter widget, account menu, and administrator-only menu conditions remain in place.
- The account and administration dropdowns open below their upper-right controls, above the player. Their 44px hit areas and popup bounds were checked across the target viewports.
- The `/playqueue` heading uses the queue control’s localized accessible label.
- A WebStorage callback statement terminator was corrected after runtime navigation surfaced adjacent Wt-generated JavaScript calls failing to parse.

## 4. Final structural design tokens

These are project-specific web tokens, not Samsung-published measurements.

| Token | Final value | Use |
|---|---:|---|
| `--lms-font-family` | `Inter, "Source Sans Pro", system-ui, -apple-system, "Segoe UI", sans-serif` | Font fallback chain; fonts are not bundled |
| `--lms-font-size-page` | `clamp(32px, 2.3vw, 36px)`; `25px` mobile | Page title |
| `--lms-font-size-section` | `clamp(22px, 2vw, 24px)` | Section heading |
| `--lms-font-size-subsection` | `20px` | Subsection heading |
| `--lms-font-size-card` | `15px` | Card title |
| `--lms-font-size-body` | `14px` | Body text |
| `--lms-font-size-metadata` / `player-metadata` | `13px` / `12px` | Supporting information |
| `--lms-space-1/2/3/4/6/8/12` | `4/8/12/16/24/32/48px` | Shared spacing scale |
| `--lms-radius-sm/md/lg/xl/pill` | `8/12/16/24/9999px` | Controls, artwork, overlays, pills |
| `--lms-sidebar-width` / `--lms-rail-width` | `240px` / `72px` | Desktop sidebar / tablet rail |
| `--lms-player-height` | `92px` desktop; `116px` mobile | Persistent player |
| `--lms-mobile-nav-height` | `62px` mobile | Primary bottom navigation |
| `--lms-icon-size` / `--lms-target-size` | `22px` / `44px` | Navigation glyph / minimum control size |
| `--lms-content-padding` | `clamp(16px, 2.2vw, 32px)` | Main content gutters |

The square artwork ratio is expressed with `aspect-ratio: 1`; album and artist grids use auto-fill with minimum card widths. The retained colors are documented in [ONE-UI-COLOR-SYSTEM.md](ONE-UI-COLOR-SYSTEM.md).

## 5. Navigation architecture and responsive behavior

| Viewport | Navigation | Runtime result |
|---|---|---|
| Desktop, 1200px and wider | 240px sidebar with Albums, Artists, Tracks, Playlists; admin and account actions at the shell’s upper-right | Verified at 1920×1080 and 1440×900 |
| Tablet, 768–1199px | 72px icon rail; all four library destinations retained | Verified at 1024×768 and 768×1024 |
| Mobile, below 768px | Four-item bottom library bar; account/admin menus remain available at top right | Verified at 390×844 |

The active destination exposes `aria-current="page"`. Detail routes map to their existing library parent. No routes or authorization rules were added.

## 6. Branding integration

The supplied `one-music-light.svg`, `one-music-dark.svg`, and `one-music-icon.svg` assets are used for the shell and compact rail. The existing `favicon.svg` already contains the One Music symbol and remains the default favicon; the `ui-favicon-url` configuration override is preserved. No Samsung branding is used in the product identity.

## 7. Music library improvements

- Release and artist collections use responsive auto-filling grids rather than fixed column counts.
- Album artwork remains square, original, and unfiltered; artist images remain circular where the existing component requires it.
- Titles, artist metadata, placeholders, hover/focus treatment, and existing click/context-menu widgets remain in their existing templates.
- Tracks and playlists retain their row and playlist behaviors while receiving shared shell spacing and control styling.
- Empty search results and detail error routes rendered in the review runtime.

## 8. Mini-player improvements

The player groups track artwork and metadata, transport controls and timeline, and volume and queue controls. Previous/next remain outlined-style controls with borderless tonal fills; Play/Pause retains the primary blue fill. Elapsed and total time share the progress row. The artwork follows the current track’s existing media metadata, with the supplied One Music icon as the existing neutral fallback.

At desktop and tablet widths the player begins at viewport x=0 and spans the browser content width; its height is 92px. At mobile widths it sits above the bottom navigation, uses 116px, and keeps volume, queue, seek, and transport controls reachable. The responsive check confirmed the library card remained above the player and the queue target remained at least 44px.

## 9. Reusable components created or refactored

- Shared application shell, page heading, toolbar, and filter slot.
- Shared navigation classes for primary and secondary destinations.
- Shared auto-fill release and artist grids.
- Shared player regions and control classes.
- Shared button/input surface states, focus ring, card radius, dropdown, dialog, metadata, and notification positioning rules.

No frontend dependency was added. Wt and Bootstrap Solar remain the component/runtime foundation.

## 10. Accessibility and contrast

- Icon-only player queue and volume buttons have accessible labels; navigation exposes its current page.
- Visible keyboard focus remains in place. Chromium reported a 3px search focus outline in both themes after focus was applied.
- Search and outline button borders are `0px`; inputs use `surface-secondary`, neutral buttons use tonal fills, and semantic outline buttons use their corresponding feedback surfaces. The main Play button retains its solid primary color.
- Browser-measured text contrast on active library selection was 15.33:1 for title and 5.22:1 for metadata in light mode, and 12.74:1 / 6.62:1 in dark mode.
- The contained Play action measured 4.71:1 (white on `#0072DE`) in light mode and 6.07:1 (`#101010` on `#3E91FF`) in dark mode.
- Playback progress measured 3.22:1 in light mode and 3.50:1 in dark mode. Search icon contrast measures 5.74:1 (`#626262` on `#F8F8F8`) in light mode and 6.38:1 (`#A3A3A3` on `#212121`) in dark mode. Focus-ring contrast is above 3:1 against the field fill in both themes.
- Full keyboard-only journey, screen reader behavior, forced-colors mode, and 200% text enlargement were not verified.

## 11. Before-and-after screenshots

The baseline was captured from the pre-Phase-02 repository snapshot using a review fixture. Final screenshots were captured from the running application with headless Google Chrome through the Chrome DevTools Protocol (CDP) harness. Both themes are available. Screenshot and responsive artifacts are in the ignored local `build/one-ui/evidence/` directory.

| Screen | Before, light / dark | After, light / dark |
|---|---|---|
| Main library | [light](build/one-ui/evidence/before-library-light.png) / [dark](build/one-ui/evidence/before-library-dark.png) | [light](build/one-ui/evidence/after-library-light.png) / [dark](build/one-ui/evidence/after-library-dark.png) |
| Album detail | [light](build/one-ui/evidence/before-album-light.png) / [dark](build/one-ui/evidence/before-album-dark.png) | [light](build/one-ui/evidence/after-album-light.png) / [dark](build/one-ui/evidence/after-album-dark.png) |
| Music player | [light](build/one-ui/evidence/before-playback-light.png) / [dark](build/one-ui/evidence/before-playback-dark.png) | [light](build/one-ui/evidence/after-playback-light.png) / [dark](build/one-ui/evidence/after-playback-dark.png) |
| Queue | [light](build/one-ui/evidence/before-queue-light.png) / [dark](build/one-ui/evidence/before-queue-dark.png) | [light](build/one-ui/evidence/after-queue-light.png) / [dark](build/one-ui/evidence/after-queue-dark.png) |
| Settings | [light](build/one-ui/evidence/before-settings-light.png) / [dark](build/one-ui/evidence/before-settings-dark.png) | [light](build/one-ui/evidence/after-settings-light.png) / [dark](build/one-ui/evidence/after-settings-dark.png) |
| Menus and dialogs | [menu light](build/one-ui/evidence/before-menu-light.png), [dialog light](build/one-ui/evidence/before-dialog-light.png) | [menu light](build/one-ui/evidence/after-menu-light.png), [dialog light](build/one-ui/evidence/after-dialog-light.png) |
| Responsive library, final | — | [1920×1080 light](build/one-ui/evidence/phase02-1920x1080-light.png), [1440×900 dark](build/one-ui/evidence/phase02-1440x900-dark.png), [1024×768 light](build/one-ui/evidence/phase02-1024x768-light.png), [768×1024 dark](build/one-ui/evidence/phase02-768x1024-dark.png), [390×844 light](build/one-ui/evidence/phase02-390x844-light.png) |

Additional artifacts cover artist, playlist, empty search, error, setup, toast, and mobile navigation states. The Play split menu opened and exposed its existing actions, but the review runtime’s screenshot did not reliably preserve the open state; it is not presented as visual evidence.

## 12. Browser scenarios and results

The available browser automation is a small Node/Chrome CDP harness rather than a Playwright package. It interacted with the actual running Wt app.

- **Responsive harness:** `node build/one-ui/phase02-responsive.mjs` — passed in light and dark at 1920×1080, 1440×900, 1024×768, 768×1024, and 390×844. It checked no horizontal document overflow, 240px desktop sidebar, 72px tablet rail, 62px mobile navigation, top-right account menu bounds, full-width player, 44px queue target, mobile volume visibility, and content not obscured by the player.
- **Interaction harness:** `node build/one-ui/browser.mjs after` — passed in both themes for startup, library-to-album navigation, Play dropdown open/close, Play and pause, seek, volume, next/previous, queue navigation, repeat toggle, save dialog, settings/account menus, theme media changes, search and empty results, artist/playlist views, admin destinations, and a detail error route.
- Theme selection follows the operating system. Runtime theme changes were simulated and confirmed, including the browser theme-color metadata. The app has no in-app light/dark selector to test for preference persistence.
- No `Runtime.exceptionThrown` events appeared in the successful browser runs. The harness does not separately aggregate failed network requests or browser console API warnings, so those remain unverified.
- The review Play dropdown displayed Wt fallback strings such as `??play-next??` in this test runtime. The dropdown opened; action selection and localization are pre-existing behavior and remain a follow-up check.

The automated screenshot fixture used a Wt backend at `http://127.0.0.1:15082/` and a localhost-only proxy at `http://127.0.0.1:15083/`. That proxy supplied `X-Forwarded-User: one-ui-review`; the full browser flow passed through it without browser-side header injection. For hands-on review with the owner’s existing library and music mount, the existing `lms-dev` instance runs at `http://127.0.0.1:5082/`; it was restarted after the final CSS change and continues to mount `/home/vhlima/Músicas` at `/music`.

## 13. Build and automated test results

- `build/dev/lms-dev build` — passed. Final C++ rebuild compiled `LmsApplication.cpp` and linked `lms`. CMake reported existing CMP0167 policy warnings; optional `libonnxruntime` was not installed. Audio output configuration found PulseAudio and ALSA.
- `build/dev/lms-dev test` — **1071 total, 0 failed**; 28 optional audio-format round-trip cases were skipped by their test definitions (1043 executed and passed). Final run completed in 26.73 seconds.
- No package manifest or JavaScript lint/type-check workflow was found. C++ compile and CTest are the repository’s available build and test workflows.

## 14. Repository changes

**Modified:**

- `ONE-UI-COLOR-SYSTEM.md`
- `approot/artists.xml`
- `approot/main.xml`
- `approot/mediaplayer.xml`
- `approot/releases.xml`
- `docroot/js/mediaplayer.js`
- `src/lms/ui/LmsApplication.cpp`
- `src/lms/ui/LmsTheme.cpp`
- `src/lms/ui/MediaPlayer.cpp`
- `src/lms/ui/WebStorage.cpp`

**Created:**

- `docroot/css/one-music-layout.css`
- `PHASE-02-REPORT.md`

**Removed:** none. **Dependencies added or removed:** none. **Phase 01 color values:** preserved; its documentation now also records the Phase 02 account/settings placement. **Commit:** none; changes are staged for owner review.

## 15. Known limitations and unverified behavior

- Theme follows `prefers-color-scheme`; the application does not currently expose a theme preference UI. The existing `docroot/js/appearance.js` helper is not loaded by the application.
- No physical mobile device, screen reader, full keyboard-only session, or 200% text zoom was available for validation.
- The review database contains a small fixture (one album and three tracks), so very large libraries, long localized labels, and sparse/missing-media combinations were not stress-tested.
- Network request failures were not separately captured by the CDP harness.
- Wt fallback strings appear for Play dropdown actions in the review runtime and should be checked against a normal locale/user setup.
- The raw Wt screenshot-fixture port requires the configured forwarded-identity header. Its local proxy is test-only and does not change application authentication. The owner’s music-library instance on port 5082 uses its existing configuration.

## 16. Remaining visual inconsistencies

- Existing Font Awesome icons remain; the phase did not replace the icon family.
- Inter is a preferred CSS font but is not bundled. Existing Source Sans Pro/system fallbacks remain.
- Several Wt/Bootstrap legacy components retain their original markup and interaction semantics; the shared CSS modernizes their surfaces without replacing every native widget.
- The screenshot fixture is intentionally sparse and does not show a full populated library grid.

## 17. Recommendations for subsequent phases

Recommendations only; no Phase 03 work is included:

- Review typography choices and decide whether to bundle a font after licensing and deployment review.
- Audit content density and localized long-title behavior with a full library dataset.
- Consider a later icon-family consistency pass while preserving the current Font Awesome infrastructure during this phase.
- Review mobile playback ergonomics and navigation with touch-device testing.
- Conduct a complete keyboard, screen-reader, forced-colors, and 200% zoom accessibility review.
- Revisit motion preferences and card hover movement with `prefers-reduced-motion` coverage.
- Verify Play dropdown localization strings in all supported locales and in an authenticated production-like setup.

## 18. Scope completion

Phase 02 is implemented and runtime-verified on the review fixture. The remaining items above are validation limitations or recommendations, not work started for a later redesign phase.
