---
title: "Installation"
description: "Install Solitude as a Hugo theme and enable its required output formats."
---

# Installation

## Try a demo

Open the [Hugo demo blog](https://hugo-solitude.efu.me/) and follow a post from the homepage to its reading view.

## Requirements

Install Hugo **v0.164.0 or newer** and Git. Confirm the active binary before continuing:

```bash
hugo version
```

## Create or open a blog

If you already have a Hugo site, open its Git repository. For a new blog, run:

```sh
hugo new site my-blog --format yaml
cd my-blog
git init
```

## Add the theme

From the root of an existing Hugo site, add the theme as a submodule. Use the repository default branch:

```bash
git submodule add https://github.com/everfu/hugo-solitude.git themes/solitude
```

Enable the theme and declare the output formats used by local search and asynchronous links:

```yaml [hugo.yaml]
theme: solitude

outputs:
  home: [HTML, RSS, Search, Links]
  section: [HTML, RSS]
  taxonomy: [HTML, RSS]
  term: [HTML, RSS]

params:
  solitude:
    search:
      enable: true
      type: local
```

Copy `themes/solitude/exampleSite/hugo.yaml` as a reference, then merge the values you need into your own configuration. Do not edit the theme's default file in place.

## File structure

| Path in the blog root | Purpose |
| --- | --- |
| `hugo.yaml` | Blog configuration |
| `themes/solitude/` | Installed theme |
| `content/posts/` | Markdown posts |
| `static/` | Site images and other assets |
| `public/` | Production build output |

## Start the preview

Run `hugo server` from the blog root. Open the local address printed in the terminal and visit `/search.xml` to verify the search output.

## What's next? {#related-guides}

- [Write your first post](./first-run) and check it in the local preview.
- [Configure your site](../configuration/site) and [build the files for hosting](../deployment/build).
