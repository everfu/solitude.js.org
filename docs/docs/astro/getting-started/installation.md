---
title: "Installation"
description: "Create an independent repository, install dependencies, and preview locally."
---

# Installation

## Try a demo

Open the [Astro demo blog](https://astro-solitude.efu.me/) and follow a post from the homepage to its reading view.

## Requirements

Use Node.js 24 and `pnpm@11.24.0` for the template documented here. The template declares Node.js 22.12.0+, while this pnpm release requires at least 22.13.

## Get the template

Select [Use this template](https://github.com/everfu/astro-solitude/generate), create your repository, then clone your copy. Replace `YOUR_NAME` and `my-blog`:

```sh
git clone https://github.com/YOUR_NAME/my-blog.git
cd my-blog
pnpm install --frozen-lockfile
```

## File structure

| Path in the blog root | Purpose |
| --- | --- |
| `site.config.ts` | Site and theme configuration |
| `src/content/posts/` | Markdown and MDX posts |
| `public/` | Files served at their original paths |
| `dist/` | Production build output |

## Start the preview

```sh
pnpm dev
```

Open the address shown in the terminal. Creating a template copy does not publish a website.

Use the locked dependency versions. Validate changes before publishing an Astro or MDX upgrade.

## What's next? {#related-guides}

- [Write your first post](./first-run) and check it in the local preview.
- [Configure your site](../configuration/site) and [build the files for hosting](../deployment/build).
