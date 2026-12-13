---
title: "Solitude for Astro"
description: "Start from a template and build a static blog with Markdown and MDX."
---

# Solitude for Astro {#introduction}

Astro Solitude is a ready-to-use blog template with posts, categories, tags, pages, search, and comment integrations.

## Related guides

1. [Install Solitude](./installation) and [start the local preview](./first-run).
2. [Configure your site](../configuration/site) and [write your first post](../content-writing/front-matter).
3. [Build the static files](../deployment/build) and [choose a host](../deployment/hosting).

Use the [component index](../reference/components) to add MDX components.

## Theme preview

<ThemePreview edition="Astro" />

The homepage brings featured posts, category navigation, and the article feed into one view. [Visit the Astro demo](https://astro-solitude.efu.me/)

## Start here

1. Create your own template repository and install dependencies.
2. Edit `site.config.ts` and replace the sample identity and content.
3. Write in `src/content/posts/`, build, and publish `dist/`.

## File locations

| Content | Location |
| --- | --- |
| Site and theme configuration | `site.config.ts` |
| Posts / custom pages | `src/content/posts/` / `src/content/pages/` |
| About, friends, equipment, updates | `src/data/` |
| Images and media | `public/` |
| Custom styles | `src/styles/custom.css` |

Use the theme as a complete project. It is not an npm theme package for an existing Astro application.

[Theme repository](https://github.com/everfu/astro-solitude) · [Releases](https://github.com/everfu/astro-solitude/releases)
