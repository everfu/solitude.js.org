---
title: "Installation"
description: "Install Solitude 4 and prepare a root theme configuration."
---

# Installation

## Try a demo

Open the [Hexo demo blog](https://solitude-demo.efu.me/) and follow a post from the homepage to its reading view.

## Prerequisites

Use Node.js 20.19+ for Hexo 8. Solitude 4 also supports Hexo 7. Check the installed blog version with `npm ls hexo`.

## Create or open a Hexo blog

```bash
npm install -g hexo-cli
hexo init my-blog
cd my-blog
npm install
```

## Install Solitude 4

::: code-group

```bash [npm]
npm install hexo-theme-solitude@4.0.0
```

```bash [Git]
git clone --branch v4.0.0 --depth 1 https://github.com/everfu/hexo-theme-solitude.git themes/solitude
```

:::

Set the theme in the Hexo root configuration:

```yaml [_config.yml]
theme: solitude
```

## Install the renderers

```bash
npm install hexo-renderer-pug hexo-renderer-stylus
```

These compile the theme templates and styles. They are installed automatically as theme dependencies when you install with npm, but the Git method requires this manual step.

## Copy the theme configuration

::: code-group

```bash [npm]
cp node_modules/hexo-theme-solitude/_config.yml _config.solitude.yml
```

```bash [Git]
cp themes/solitude/_config.yml _config.solitude.yml
```

:::

Edit the root copy. Do not edit package files under `node_modules`. Existing users should merge the new file instead of overwriting their customized configuration; see [Upgrade to 4.0](/docs/hexo/getting-started/upgrade-v4).

With Solitude 4.0.0 and `hexo-renderer-stylus@3.0.1`, use the following top-level setting in `_config.solitude.yml` to avoid an empty compiled stylesheet:

```yaml [_config.solitude.yml]
css_prefix: false
```

## File structure

| Path in the blog root | Purpose |
| --- | --- |
| `_config.yml` | Hexo site settings |
| `_config.solitude.yml` | Solitude theme overrides |
| `source/_posts/` | Markdown posts |
| `public/` | Production build output |

## Start the preview

Run `npx hexo server` from the blog directory. Open the address shown in the terminal and follow a post from the homepage.

## What's next? {#related-guides}

- [Write your first post](../content-writing/front-matter) and check it in the local preview.
- [Configure your site](../configuration/site) and [build the files for hosting](../deployment/build).
