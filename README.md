# Clients Block

A standalone WordPress Gutenberg block for displaying a continuously scrolling row of client logos.

The block is built for modern WordPress editor workflows and includes controls for selecting logos, replacing and reordering existing entries, setting logo width, and adjusting the marquee speed.

## Features

- Infinite, horizontal logo marquee
- Multi-logo Media Library selection
- Replace, add, remove, and reorder logos in the editor
- Gallery selection replaces the managed logo list while preserving matching custom alt text
- Configurable logo width and scrolling speed
- Sidebar pause control, plus hover pause behavior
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
   - **Pause marquee**: pause the animation without relying on hover
4. When the block is selected, use the editor controls to:
   - Edit each logo's alt text
   - Replace a logo
   - Move a logo up or down
   - Remove a logo
   - Replace or manage the complete logo gallery

The logo set is repeated enough times to cover wide layouts, while the animation moves by exactly one set. The duplicate copies are marked `aria-hidden` so assistive technologies do not repeat the logos.

## Preview

A GIF or screenshot of the block in the WordPress editor and on the frontend should be added here before publishing to the WordPress plugin repository or a public GitHub marketplace.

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

This is a native WordPress Gutenberg block. It uses `block.json`, React editor components, block attributes, and `useBlockProps`; it does not require Advanced Custom Fields (ACF). Use ACF only if you need to integrate this logo data with an existing ACF-based theme or field workflow.

## Accessibility and Motion

- Primary logos retain their configured alt text; duplicate logo markup uses empty alt text and is marked `aria-hidden`.
- The marquee pauses on hover or through the **Pause marquee** block setting.
- When `prefers-reduced-motion: reduce` is enabled, the animation is disabled and the duplicate sets remain in the markup but are hidden with CSS. The primary set is rendered as a static, centered, wrapping grid.

## Building and Distribution

`npm run build` copies `block.json` into `build/clients` and generates the JavaScript, CSS, RTL CSS, and asset dependency files. WordPress registration checks `build/clients/block.json` and `build/clients/index.asset.php` before registering the block.

A development server is available with:

```bash
npm start
```

## License

GPL-2.0-or-later
