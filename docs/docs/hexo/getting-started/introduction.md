---
title: "Introduction"
description: "Learn the Hexo requirements, file locations, and workflow."
---

# Introduction

Solitude 4 is a Hexo blog theme with posts, homepage modules, pages, search, and comment integrations.

## Related guides

- [Installation](/docs/hexo/getting-started/installation) — Install the theme in a Hexo site and open your first preview.
- [Upgrade to 4.0](/docs/hexo/getting-started/upgrade-v4) — Migrate a 3.x blog to 4.0 and review your settings and plugins.

## Theme preview

![Desktop homepage of the Hexo Solitude demo](/showcase/hexo-home.webp)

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

Start with installation. If upgrading from 3.x, merge configuration using the upgrade guide and preserve your own values.

[Site configuration](../configuration/site) · [Build](../deployment/build) · [Hosting](../deployment/hosting) · [Theme repository](https://github.com/everfu/hexo-theme-solitude) · [Releases](https://github.com/everfu/hexo-theme-solitude/releases)
