# Clients Block

A standalone WordPress Gutenberg block for displaying a continuously scrolling row of client logos.

The block is built for modern WordPress editor workflows and includes controls for selecting logos, replacing and reordering existing entries, setting logo width, and adjusting the marquee speed.

## Features

- Infinite, horizontal logo marquee
- Multi-logo Media Library selection
- Replace, add, remove, and reorder logos in the editor
- Gallery selection replaces the managed logo list while preserving matching custom alt text
- Configurable logo width and scrolling speed
- Visitor-facing pause button, plus hover pause behavior
- The pause button appears on all screen sizes and is hidden with reduced motion enabled
- Repeated logo sets with translation moving by exactly one set
- Lazy-loaded images with intrinsic dimensions and responsive `srcset` data
- Reduced-motion support that displays logos in a static wrapped layout
- Full-width and anchor block supports
- Custom `NJ Blocks` Gutenberg category
- Translated text strings using the `clients-block` text domain

## Requirements

- WordPress 6.6 or newer
- PHP 8.0 or newer
- Node.js and npm for development

## Installation

### Install as a WordPress plugin

1. Clone or download this repository.
2. Place the repository folder inside `wp-content/plugins/`, using the folder name `clients-block`.
3. Make sure the `build/clients` directory is present.
4. Activate **Clients Block** from **Plugins > Installed Plugins** in WordPress.
5. Open the block editor and add **Clients** from the **NJ Blocks** category.

### Install with ZIP packaging

Include the PHP entry file, `build` directory, and plugin assets in a ZIP archive, then install it from **Plugins > Add New Plugin > Upload Plugin**.

## Usage

1. Add the **Clients** block to a post or page.
2. Select one or more images from the WordPress Media Library.
3. Open **Scrolling Settings** in the block sidebar to configure:
   - **Logo Width (px)**: from 80 to 300 px
   - **Seconds per Logo**: from 1 to 8 seconds
4. When the block is selected, use the editor controls to:
   - Edit each logo's alt text
   - Replace a logo
   - Move a logo up or down
   - Remove a logo
   - Replace or manage the complete logo gallery

The logo set is repeated enough times to cover wide layouts, while the animation moves by exactly one set. The duplicate copies are marked `aria-hidden` so assistive technologies do not repeat the logos.

Visitors can also use the **Pause marquee** toggle below the block settings to pause and resume the marquee without changing the saved block settings. The pause control in the block settings and the visitor-facing pause button both control the marquee's animation state, allowing for immediate preview and interaction in the editor and on the front end.

## Development

Install the JavaScript dependencies:

```bash
npm install
```

Create a production build:

```bash
npm run build
```

Start the development watch process:

```bash
npm start
```

Run source linting:

```bash
npm run lint:js
npm run lint:css
```

## Project Structure

```text
clients-block/
├── clients-block.php       # Plugin bootstrap and block registration
├── package.json            # npm scripts and WordPress scripts dependency
├── src/
│   └── clients/
│       ├── block.json      # Block metadata and attributes
│       ├── edit.js         # Editor interface and controls
│       ├── save.js         # Frontend markup
│       ├── index.js        # Block registration
│       ├── style.css       # Frontend and base block styles
│       └── editor.css      # Editor-only logo management styles
└── build/
    └── clients/            # Compiled block assets and metadata
```

## Block Details

- **Block name:** `nj/clients`
- **Plugin text domain:** `clients-block`
- **API version:** 3
- **Default logo width:** 150 px
- **Default speed:** 2.5 seconds per logo
- **Supported alignment:** Full width
- **HTML editing:** Disabled
- **Anchor support:** Enabled

The animation duration is calculated from the number of logos multiplied by the selected seconds-per-logo value. Fewer logos therefore produce a shorter track, while additional logos increase the complete loop duration.

## ACF vs. Native Blocks

I used ACF for earlier WordPress builds when a fast deadline mattered more than maintaining a fully native editing experience. ACF fields let those projects get into the editor quickly and worked well with established theme templates, but the implementation depended on field configuration, field names, and theme-side rendering.

This block is a rebuild with the native WordPress API. It uses `block.json`, React editor components, block attributes, and `useBlockProps`, so the block's data and editor behavior live together instead of depending on ACF field setup. Native blocks take more initial work and require a deliberate build process, but they are more portable across themes and WordPress installs. ACF remains useful for theme-specific content models or when extending an existing ACF-based site, while this marquee is meant to be a self-contained Gutenberg block.

## Accessibility and Motion

- Primary logos retain their configured alt text; duplicate logo markup uses empty alt text and is marked `aria-hidden`.
- The marquee pauses on hover and through the **Pause animation** checkbox shown in the block's front-end markup.
- When `prefers-reduced-motion: reduce` is enabled, the animation is disabled and the duplicate sets remain in the markup but are hidden with CSS. The primary set is rendered as a static, centered, wrapping grid.
- The **Pause marquee** button control is accessible and announced by screen readers. It updates the `aria-pressed` state and the visible icon, conveying the current animation state.

## Building and Distribution

`npm run build` copies `block.json` into `build/clients` and generates the JavaScript, CSS, RTL CSS, and asset dependency files. WordPress registration checks `build/clients/block.json` and `build/clients/index.asset.php` before registering the block.

A development server is available with:

```bash
npm start
```

## Why `save.js`

This block uses static rendering with `save.js` so the repository demonstrates WordPress block serialization and keeps the front end from requiring PHP template logic. It is also intentionally a standalone plugin without a server-rendered block dependency.

The tradeoff is that changes to the saved markup require a Gutenberg block deprecation or reinserting existing blocks to avoid validation warnings. A small `viewScript` enhances the saved markup to let every visitor use the accessible pause button; it updates `aria-pressed`, the visible icon, and the marquee animation state without changing the saved block attributes.

For production on multisite or sites with non-administrator authors, server-rendered markup with `render.php` would provide a more flexible upgrade and permissions path. Dynamic rendering is a sensible next step for a theme or plugin that needs to evolve independently of the block's serialized markup.

## License

GPL-2.0-or-later
