---
title: "Solitude for Hexo"
description: "Learn the Hexo requirements, file locations, and workflow."
---

# Solitude for Hexo {#introduction}

Solitude 4 is a Hexo blog theme with posts, homepage modules, pages, search, and comment integrations.

## Related guides

1. [Install Solitude](./installation) and [start the local preview](./first-run).
2. [Configure your site](../configuration/site) and [write your first post](../content-writing/front-matter).
3. [Build the static files](../deployment/build) and [choose a host](../deployment/hosting).

[Upgrade to 4.0](./upgrade-v4) covers configuration and plugin changes for existing 3.x blogs.

## Theme preview

<ThemePreview edition="Hexo" />

The demo features tutorials above the post feed, with the author profile and site information in the sidebar. [Visit the Hexo demo](https://solitude-demo.efu.me/)

## Requirements

- Hexo **7+**, Node.js **18+**, as declared in the theme `package.json`.
- `hexo-solitude-tag@2` requires Hexo **8** and Node.js **20.19+**.

## File locations

| Content | Location |
| --- | --- |
| Hexo URL, language, author | `_config.yml` |
| Theme configuration | `_config.solitude.yml` |
| Posts and pages | `source/` |
| Datasets | `source/_data/` |

[Theme repository](https://github.com/everfu/hexo-theme-solitude) · [Releases](https://github.com/everfu/hexo-theme-solitude/releases)
