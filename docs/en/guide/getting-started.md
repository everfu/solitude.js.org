---
editionTabs: true
title: Getting started
description: Install one edition of Solitude, preview your first post and build the files for hosting.
---

# Getting started

Choose your edition in any code group. The install commands, directory tree, preview and build steps switch together.

## Try a demo {#try-online}

Open the [Astro](https://astro-solitude.efu.me/), [Hugo](https://hugo-solitude.efu.me/) or [Hexo](https://solitude-demo.efu.me/) demo. Open a post, then find it again in the archive. You can use the same checks on your own blog.

## Installation {#installation}

### Prerequisites {#prerequisites}

Prepare a terminal and a text editor, then install the tools for your edition. If you already have a blog, follow its installation guide.

- [Astro template](/docs/astro/getting-started/installation) uses Git, Node.js and pnpm. This guide uses Node.js 24 and pnpm 11.24.0.
- [Hugo theme](/docs/hugo/getting-started/installation) requires Git and Hugo 0.164.0 or later.
- [Hexo theme](/docs/hexo/getting-started/installation) uses npm. For Hexo 8, use Node.js 20.19.0 or later.

### Set up the project {#set-up-the-project}

For Astro, [create a copy of the template](https://github.com/everfu/astro-solitude/generate) first, then replace `YOUR_NAME/my-blog` with its owner and repository name. The Hugo and Hexo commands below create new sites.

::: code-group

```sh [Astro]
git clone https://github.com/YOUR_NAME/my-blog.git
cd my-blog
pnpm install --frozen-lockfile
```

```sh [Hugo]
hugo new site my-blog --format yaml
cd my-blog
git init
git submodule add https://github.com/everfu/hugo-solitude.git themes/solitude
```

```sh [Hexo]
npx --package hexo-cli hexo init my-blog
cd my-blog
npm install
npm install hexo-theme-solitude@4.0.0
```

:::

## File structure {#file-structure}

Run commands from the blog root. The tree shows the files used in this guide. You will create `first-note.md` below. The final directory appears after the build.

::: code-group

```text [Astro]
my-blog/
├─ site.config.ts
├─ src/
│  └─ content/
│     └─ posts/
│        └─ first-note.md
└─ dist/
```

```text [Hugo]
my-blog/
├─ hugo.yaml
├─ themes/
│  └─ solitude/
├─ content/
│  └─ posts/
│     └─ first-note.md
└─ public/
```

```text [Hexo]
my-blog/
├─ _config.yml
├─ _config.solitude.yml
├─ source/
│  └─ _posts/
│     └─ first-note.md
└─ public/
```

:::

### Configuration file {#config-file}

Rename the blog to “Hill Notes”. Update the existing fields and keep the rest of the configuration.

- **Astro** already has Solitude enabled. In `site.config.ts`, set `title` inside `defineSolitudeConfig` to `'Hill Notes'`.
- **Hugo** reads `title: Hill Notes` and `theme: solitude` at the top level of `hugo.yaml`. [Configure the home outputs](/docs/hugo/getting-started/installation#add-the-theme) to generate the search index and friend links.
- **Hexo** reads `title: Hill Notes` and `theme: solitude` from `_config.yml`. For the [theme and renderer versions used here](/docs/hexo/getting-started/installation#copy-the-theme-configuration), also create `_config.solitude.yml` in the blog root and add `css_prefix: false`.

### Source files {#source-files}

Create `first-note.md` in the posts directory listed for your edition. All three read YAML frontmatter and render the Markdown body below it.

```markdown [first-note.md]
---
editionTabs: true
title: A walk in the hills
date: 2026-01-01
tags: [Journal]
---

## The trailhead

I started at the foot of the hill and stopped to sketch the trees.
```

## Start the preview {#start-the-preview}

::: code-group

```sh [Astro]
pnpm dev
```

```sh [Hugo]
hugo server -D
```

```sh [Hexo]
npx hexo server
```

:::

Open the address printed in the terminal. Open “A walk in the hills” from the archive, change its final sentence and refresh. For edition-specific details, see the first-post guide for [Astro](/docs/astro/getting-started/first-run), [Hugo](/docs/hugo/getting-started/first-run) or [Hexo](/docs/hexo/content-writing/front-matter).

::: tip Hugo drafts
The `-D` flag includes drafts in the local preview. Before publishing, set `draft: false` and check the publication date.
:::

## Build and publish {#build-and-publish}

Stop the preview with Ctrl+C, then build the files for your host:

::: code-group

```sh [Astro]
pnpm check
pnpm build
```

```sh [Hugo]
hugo --gc --minify
```

```sh [Hexo]
npx hexo clean
npx hexo generate
```

:::

Find the homepage and your post in `dist/` for Astro or `public/` for Hugo and Hexo. Set that directory as the publish directory on your host. For domain, subdirectory and platform settings, see [Astro hosting](/docs/astro/deployment/hosting), [Hugo hosting](/docs/hugo/deployment/hosting) or [Hexo hosting](/docs/hexo/deployment/hosting).

## What's next? {#whats-next}

- **Write a post** with [Astro MDX components](/docs/astro/reference/components), [Hugo shortcodes](/docs/hugo/content-writing/shortcodes) or [Hexo tags](/docs/hexo/content-writing/tags-plugin).
- **Customize your blog** with the site settings for [Astro](/docs/astro/configuration/site), [Hugo](/docs/hugo/configuration/site) or [Hexo](/docs/hexo/configuration/site).
- **Look up a field** in the [configuration and content reference](./reference).
