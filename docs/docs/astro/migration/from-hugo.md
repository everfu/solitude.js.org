---
title: "Import from Hugo"
description: "Move posts, theme settings and existing URLs to the Astro template."
---

# Import from Hugo

[Create a template copy](../getting-started/installation), then migrate one post and check its published URL before moving the rest of your archive.

## Map your files

| Hugo | Astro |
| --- | --- |
| Site identity and menus in `hugo.yaml` | `site`, `locale` and `menus` in `site.config.ts` |
| Posts and pages | `src/content/posts/` and `src/content/pages/` |
| `static/img/` | `public/img/` |
| About, friends, equipment and short posts | Corresponding TypeScript modules in `src/data/` |
| Custom styles | `src/styles/custom.css` |

## Keep an existing URL

Copy the post to `src/content/posts/first-note.md`. Use its published path as the front matter `url` and list any alternate paths in `aliases`.

```md
---
title: First note
date: 2025-04-08
url: /p/first-note.html
aliases: [/notes/first-note/]
---

The migrated post.
```

Copy bundled media to `public/` and update image links. For posts containing Hugo shortcodes, use an MDX file and replace each shortcode with the matching [component](../reference/components).

## Validate

Run `pnpm check`, `pnpm build`, and `pnpm preview`. Open the article and its alias, then check the images, tags, RSS feed and comments before switching domains.
