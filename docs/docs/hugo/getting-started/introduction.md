---
title: "Introduction"
description: "Learn the Hugo requirements, configuration, and workflow."
---

# Introduction

Solitude Hugo is a native Hugo blog theme with posts, pages, search, comments, and content shortcodes.

## Related guides

- [Installation](/docs/hugo/getting-started/installation) — Set up Hugo and run the theme with its example site.
- [Import from Hexo](/docs/hugo/migration/from-hexo) — Move posts from Hexo to Hugo while preserving their original URLs.

## Theme preview

![Desktop homepage of the Hugo Solitude demo](/showcase/hugo-home.webp)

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

Start with installation. Existing Hexo content needs configuration, field, and tag conversion.

[Site configuration](../configuration/site) · [Build](../deployment/build) · [Hosting](../deployment/hosting) · [Theme repository](https://github.com/everfu/hugo-solitude) · [Releases](https://github.com/everfu/hugo-solitude/releases)
