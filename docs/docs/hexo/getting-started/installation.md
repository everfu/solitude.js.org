---
title: "Installation"
description: "Install Solitude 4 and prepare a root theme configuration."
---

# Installation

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
npm install hexo-theme-solitude@4
```

```bash [Git]
git clone --branch v4.0.0 --depth 1 https://github.com/everfu/hexo-theme-solitude.git themes/solitude
```

:::

Set the theme in the Hexo root configuration:

```yaml
# _config.yml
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

## Related guides

[Continue reading](/docs/hexo/deployment/build)
