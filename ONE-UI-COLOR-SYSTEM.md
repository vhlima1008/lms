# One Music visual system

One Music adapts Samsung One UI principles to the existing LMS web application. The library canvas is gray in light mode and black in dark mode. Navigation, playback, lists, and dialogs use neutral surfaces with distinct tones. Blue identifies actions, selections, focus, and playback progress. Feedback uses a foreground and surface reserved for its meaning.

## References

- [Samsung One UI color system and usage](https://developer.samsung.com/one-ui/color/system.html)
- [Samsung One UI theme](https://developer.samsung.com/one-ui/color/theme.html)
- [Samsung One UI color and contrast](https://developer.samsung.com/one-ui/accessibility/color.html) returned HTTP 404 during review.
- [Samsung One UI overview](https://developer.samsung.com/one-ui/)
- [Samsung One UI basic layout](https://developer.samsung.com/one-ui/layout/basic.html)
- [Samsung One UI grid system](https://developer.samsung.com/one-ui/layout/grid.html)
- [Samsung One UI visual depth](https://developer.samsung.com/one-ui/structure/visual-depth.html)
- [Samsung One UI large-screen guidance](https://developer.samsung.com/one-ui/largescreen-and-foldable/intro.html)
- [Samsung One UI accessible layout and typography](https://developer.samsung.com/one-ui/accessibility/layout-and-typo.html)
- [Samsung One UI lists](https://developer.samsung.com/one-ui/comp/list.html)
- [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

The illustrated Messages screens informed the neutral canvas, restrained selected-state blue, and hierarchy between titles and supporting information. Samsung's contained-button examples informed the role of `primary-dark`. LMS uses a dark label on the dark-mode blue to meet text contrast.

## Integration

`LmsTheme` loads Solar for Bootstrap geometry and existing component behavior. It loads `docroot/css/one-ui-colors.css` for semantic colors, `lms.css` for existing LMS-specific rules, and `one-music-layout.css` for the Phase 02 structural tokens and responsive component layout. Wt widgets and XML templates use those shared rules; the Phase 01 palette remains in its own stylesheet.

`color-scheme.js` follows `prefers-color-scheme` on startup and when the preference changes while the app is open. It sets Bootstrap's root `data-bs-theme` and reflects the navigation surface in the browser's theme-color metadata. The baseline exposed no application theme setting. The browser or OS owns theme persistence. Without the script the stylesheet defaults to light.

## Phase 02 structural system

The structural values below are project-specific web implementation tokens. They adapt One UI's content-first hierarchy, consistent spacing, grid behavior, visual depth, and large-screen guidance to LMS routes and existing Wt components; they are not Samsung-published measurements.

| Token | Value | Use |
|---|---:|---|
| `--lms-font-family` | `Inter, Source Sans Pro, system-ui, sans-serif` | Existing font fallback chain; no new font dependency |
| `--lms-font-size-page` / `section` / `subsection` / `card` / `body` / `metadata` / `player-metadata` | `clamp(32px, 2.3vw, 36px)` / `clamp(22px, 2vw, 24px)` / `20px` / `15px` / `14px` / `13px` / `12px`; page title `25px` on mobile | Reusable type scale |
| `--lms-space-1` / `2` / `3` / `4` / `6` / `8` / `12` | `4` / `8` / `12` / `16` / `24` / `32` / `48px` | Shared spacing scale |
| `--lms-radius-sm` / `md` / `lg` / `xl` / `pill` | `8` / `12` / `16` / `24` / `9999px` | Control, card, overlay, and pill shapes |
| `--lms-sidebar-width` | `240px` | Expanded desktop navigation |
| `--lms-rail-width` | `72px` | Compact tablet navigation |
| `--lms-player-height` | `92px` desktop; `116px` mobile | Persistent playback bar |
| `--lms-mobile-nav-height` | `60px` desktop baseline; `62px` mobile | Fixed primary navigation on narrow screens |
| `--lms-icon-size` | `22px` | Primary navigation glyphs |
| `--lms-target-size` | `44px` | Minimum control and form target height |
| `--lms-content-padding` | `clamp(16px, 2.2vw, 32px)` | Responsive content gutters |

The shell uses a fixed desktop sidebar, a 72px tablet rail, and a four-destination mobile bottom bar. The toolbar provides a route-aware page heading and the existing scoped filters. Administration and account controls stay in the shell’s upper-right, separate from the sidebar; the toolbar reserves room for them and their menus open below, above the player. Album and artist collections use auto-filling grids with minimum card widths; square and circular artwork retain their original image pixels. Track lists keep their existing row behavior. The mini-player uses track, transport/progress, and queue/volume regions on desktop and a compact two-row arrangement on mobile. It spans the full viewport width along the bottom edge on desktop and tablet, including the area beneath the sidebar; on mobile it sits above the bottom navigation. Its mobile volume range remains available.

Buttons and text inputs have no visible hairline borders. Inputs use a soft secondary-surface fill; neutral and semantic outline buttons use their corresponding subtle surface fills. The primary action keeps its blue fill. Keyboard focus retains a visible semantic focus ring.

### Component usage

- Read semantic colors from `one-ui-colors.css`; use spacing, type, radius, layout, and target tokens from `one-music-layout.css`.
- Keep Bootstrap and Wt component behavior. Add a component alias only when the existing template needs a distinct visual responsibility.
- Use `.Lms-library-grid` for artwork collections, `.Lms-primary-nav` for the existing library destinations, and the `.Lms-player-*` classes for the existing persistent player parts.
- Provide accessible names for icon-only controls, retain visible keyboard focus, and use the existing semantic surface and focus tokens.
- Preserve the existing route links, filters, authorization checks, playback model, artwork URLs, and keyboard shortcuts when styling a component.
- Prefer `surface`, `surface-secondary`, and `surface-elevated` for structure. Reserve primary blue for actions, progress, focus, or selection. Do not recolor media artwork.

The sidebar chooses the light or dark supplied One Music logo from the active `data-bs-theme` value. The compact tablet mark and favicon use the independent supplied symbol. Branding is independent of Samsung; Samsung references guide interface principles only.

The shared blue primitives supply the three Samsung semantic colors and the information alias. Single-use raw values live with their semantic role. Bootstrap and component aliases point to semantic colors. The `--lms-` prefix is omitted from the palette tables.

### Official Samsung system colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `primary-dark` | `#0072DE` | `#3E91FF` | Contained actions |
| `primary` | `#0381FE` | `#0381FE` | Progress and slider thumb |
| `control-activated` | `#3E91FF` | `#3E91FF` | Checked and enabled control fills |

### Project structural colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `background` | `#F2F2F2` | `#000000` | Page canvas |
| `surface` | `#FFFFFF` | `#171717` | Navigation, player, cards, and queue |
| `surface-secondary` | `#F8F8F8` | `#212121` | Striped rows and secondary containers |
| `surface-elevated` | `#FFFFFF` | `#292929` | Menus, dialogs, and neutral chips |
| `text-primary` | `#171717` | `#F5F5F5` | Track titles and main content |
| `text-secondary` | `#626262` | `#B3B3B3` | Artists, album metadata, durations |
| `text-tertiary` | `#606060` | `#A3A3A3` | Supporting labels and placeholders |
| `text-disabled` | `#ABABAB` | `#606060` | Unavailable labels |
| `icon-primary` | `#252525` | `#F5F5F5` | Transport and volume icons |
| `icon-secondary` | `#6E6E6E` | `#A3A3A3` | Contextual icons |
| `border` | `#D9D9D9` | `#383838` | Container boundaries |
| `divider` | `#E5E5E5` | `#303030` | Decorative separators |
| `control-inactive` | `#767676` | `#858585` | Control and track boundaries |
| `control-disabled` | `#D6D6D6` | `#383838` | Disabled control fill |
| `surface-selected` | `#E0EFFF` | `#142D4D` | Selected navigation, playing tracks, and active filter chips |
| `surface-hover` | `#EAEAEA` | `#262626` | Hovered rows and controls |
| `surface-pressed` | `#DDDDDD` | `#333333` | Pressed neutral controls |
| `slider-track` | `#EDEDED` | `#303030` | Inactive playback and volume tracks |
| `focus-ring` | `#0072DE` | `#3E91FF` | Keyboard focus |
| `on-primary` | `#FFFFFF` | `#101010` | Text on contained primary actions |
| `overlay` | `#00000066` | `#00000099` | Modal backdrop in CSS RGBA notation |
| `artwork-placeholder` | `#E5E5E5` | `#292929` | Default art backing |
| `skeleton-base` | `#E5E5E5` | `#212121` | Placeholder base |
| `skeleton-highlight` | `#F5F5F5` | `#303030` | Placeholder highlight |
| `scrollbar` | `#858585` | `#626262` | Scrollbar thumb |
| `shadow` | `#0000001A` | `#00000040` | Existing Bootstrap shadow color in CSS RGBA notation |

### Project feedback colors

| Token | Light | Dark | Role |
|---|---|---|---|
| `success` | `#0DBA74` | `#0DBA74` | Success base |
| `success-surface` | `#E4F7ED` | `#102D22` | Success surface |
| `success-text` | `#087A48` | `#54DCA0` | Success foreground |
| `error` | `#F20D48` | `#F20D48` | Error and destructive action base |
| `error-surface` | `#FDE8ED` | `#38141E` | Error and destructive action surface |
| `error-text` | `#B90A36` | `#FF7295` | Error and destructive action foreground |
| `warning` | `#FF7629` | `#FF7629` | Warning base |
| `warning-surface` | `#FFF0E5` | `#362416` | Warning surface |
| `warning-text` | `#995000` | `#FFAC70` | Warning foreground |
| `information` | `#0381FE` | `#0381FE` | Information base |
| `information-surface` | `#E0EFFF` | `#142D4D` | Information surface |
| `information-text` | `#0065C4` | `#80B8FF` | Information foreground |
| `notification` | `#FF7629` | `#FF7629` | Notification base, alias of warning |

### Additional component aliases

| Token | Light | Dark | Role |
|---|---|---|---|
| `accent-text` | `#0065C4` | `#3E91FF` | Readable action text |
| `selected-text` | `#0065C4` | `#80B8FF` | Readable navigation or menu text on selected surface |
| `activation-edge` | `#0065C4` | `#3E91FF` | Visible checked-control boundary |
| `on-activated` | `#171717` | `#101010` | Queue toggle label on activated blue |
| `on-status` | `#000000` | `#000000` | Foreground on filled functional colors |
| `button-state-tone` | `#000000` | `#F5F5F5` | Mix input for contained button hover and press |

The close icon filter is `invert(1)` in light mode and `none` in dark mode. The neutral switch thumb is black in light mode and white in dark mode. Its checked thumb is opaque white in both.

## Usage and contrast

- A filled Play or Save action uses `primary-dark` with `on-primary`. A borderless transport action retains its existing button shape. Previous and Next use `icon-primary`; Play/Pause uses the readable accent. The progress bar and volume thumb use `primary`.
- A currently playing row uses `surface-selected` and an underlined title. Active navigation and selected dropdown items also use underlines. Queue repeat and radio use the existing checked inputs, a blue fill, and an underline. A starred track keeps the filled star shape and uses readable accent ink.
- A release title uses `text-primary`. Its artist and release metadata use `text-secondary`. Disabled form controls retain disabled semantics and use `control-disabled` and `text-disabled`.
- A feedback message uses the corresponding status text and surface with its existing message or status label. The filled destructive action uses `error` and black ink. Placeholder and notification tokens are available for future components where those roles are absent.
- Use semantic colors for new components. Prefer an existing Bootstrap or LMS alias for the same role. Validate each foreground against the actual adjacent surface, including focus, hover, and selected states. Retain a visible label, marker, or existing control shape when color carries state.

| Decision | Proposed pair or value | Implemented pair or value | Contrast |
|---|---|---|---|
| Light tertiary text on the page canvas | `#757575` on `#F2F2F2` | `#606060` on `#F2F2F2` | 4.12:1 → 5.62:1 |
| Dark tertiary text against a pressed surface | `#949494` on `#333333` | `#A3A3A3` on `#333333` | 4.16:1 → 5.01:1 |
| Light active playback blue against track | `#0381FE` on `#D6D6D6` | `#0381FE` on `#EDEDED` | 2.59:1 → 3.22:1 |
| Dark active playback blue against track | `#0381FE` on `#404040` | `#0381FE` on `#303030` | 2.75:1 → 3.50:1 |
| Light scrollbar against its gutter | `#B5B5B5` on `#F2F2F2` | `#858585` on `#F2F2F2` | 1.83:1 → 3.30:1 |
| Dark scrollbar against its gutter | `#525252` on `#000000` | `#626262` on `#000000` | 2.69:1 → 3.44:1 |
| Light selected label | `#0072DE` on `#E0EFFF` | `#0065C4` on `#E0EFFF` | 4.03:1 → 4.91:1 |
| Dark selected label | `#3E91FF` on `#142D4D` | `#80B8FF` on `#142D4D` | 4.43:1 → 6.76:1 |

Track and range boundaries use `control-inactive` because the inactive fill is intentionally close to its surrounding surface. Light checked controls keep the official blue fill and use a darker outer edge against the neutral surface. White glyphs on activated blue measure 3.14:1. Disabled controls and decorative dividers do not carry essential contrast information. Modal scrims dim inactive content and keep readable dialog text on a solid elevated surface.

## Artwork and raw-color exceptions

LMS uses image resources for media artwork and has no artwork-driven palette generation in the reviewed web UI. The missing-cover and missing-artist illustrations use their existing SVG artwork on a semantic placeholder backing. Images retain their source pixels and existing hover treatment. Media Session uses the original artwork resource and its existing fallback.

The bundled Bootstrap/Solar stylesheet retains upstream source colors and embedded icon assets. The LMS adapter overrides rendered color roles. Component SVG ink for the menu, select arrow, and switch remains encoded in the image where needed. The search glyph is also an embedded SVG; its light ink (`#626262`) and dark ink (`#A3A3A3`) match the secondary icon colors because data URI SVGs cannot read CSS variables. Icon silhouettes use their existing geometry. The supplied One Music icon is served at the existing stock favicon URL. Its design colors, the default artwork SVG strokes, and user media are intrinsic to those assets. Deployments can still supply a separate `ui-favicon-url`.

The source audit found no raw hexadecimal colors in the authored application CSS outside the semantic palette; the search data URI is the encoded exception above. Upstream values remain in the bundled Solar stylesheet. `docroot/js/appearance.js` has a black/white contrast helper but is not referenced by the application; the active `color-scheme.js` follows the system theme. No artwork-derived palette generator is loaded by the reviewed web UI.
