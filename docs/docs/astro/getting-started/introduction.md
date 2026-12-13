---
title: "Introduction"
description: "Start from a template and build a static blog with Markdown and MDX."
---

# Introduction

Astro Solitude is a ready-to-use blog template with posts, categories, tags, pages, search, and comment integrations.

## Related guides

- [Installation](/docs/astro/getting-started/installation) — Clone the template, install dependencies, and open the demo locally.
- [First run](/docs/astro/getting-started/first-run) — Set your site identity, publish a first post, and check the build.

## Theme preview

![Desktop homepage of the Astro Solitude demo](/showcase/astro-home.webp)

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

[Site configuration](../configuration/site) · [Build](../deployment/build) · [Hosting](../deployment/hosting) · [Theme repository](https://github.com/everfu/astro-solitude) · [Releases](https://github.com/everfu/astro-solitude/releases)
