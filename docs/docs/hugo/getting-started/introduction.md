---
title: "Solitude for Hugo"
description: "Learn the Hugo requirements, configuration, and workflow."
---

# Solitude for Hugo {#introduction}

Solitude Hugo is a native Hugo blog theme with posts, pages, search, comments, and content shortcodes.

## Related guides

1. [Install Solitude](./installation) and [start the local preview](./first-run).
2. [Configure your site](../configuration/site) and [write your first post](../content-writing/front-matter).
3. [Build the static files](../deployment/build) and [choose a host](../deployment/hosting).

[Import from Hexo](../migration/from-hexo) to preserve old URLs when moving your blog.

## Theme preview

<ThemePreview edition="Hugo" />

The featured area pairs covers with article titles. Category links lead readers into the post feed below. [Visit the Hugo demo](https://hugo-solitude.efu.me/)

## Requirements

Hugo **0.164.0+** and Git. Normal builds do not require Node.js.

## File locations

| Content | Location |
| --- | --- |
| Standard and theme configuration | Site `hugo.yaml`, with theme fields under `params.solitude` |
| Posts | `content/posts/` |
| Special pages | `content/page-name/_index.md` |
| Data / static assets | `data/` / `static/` |
| Custom styles | `assets/css/custom.css` |

[Theme repository](https://github.com/everfu/hugo-solitude) · [Releases](https://github.com/everfu/hugo-solitude/releases)
