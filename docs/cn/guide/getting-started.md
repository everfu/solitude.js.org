---
editionTabs: true
title: 快速开始
description: 选择 Solitude 版本，准备环境，启动博客，写下第一篇文章并生成发布文件。
---

# 快速开始

本指南带你从一个博客项目走到可以发布的静态站点。在任意代码组选择版本，安装命令、目录结构、本地预览和构建步骤会一起切换。

## 在线体验 {#try-online}

先浏览 [Astro 示例博客](https://astro-solitude.efu.me/)、[Hugo 示例博客](https://hugo-solitude.efu.me/) 或 [Hexo 示例博客](https://solitude-demo.efu.me/)。打开一篇文章，再从归档里找一次。稍后你也可以这样检查自己的博客。

## 安装 {#installation}

### 前置条件 {#prerequisites}

准备好终端和文本编辑器，再按你的版本安装工具。已有博客可以直接打开对应的安装指南。

- [Astro 模板](../docs/astro/getting-started/installation)需要 Git、Node.js 和 pnpm。本文使用 Node.js 24 和 pnpm 11.24.0。
- [Hugo 主题](../docs/hugo/getting-started/installation)需要 Git 和 Hugo 0.164.0 或更高版本。
- [Hexo 主题](../docs/hexo/getting-started/installation)使用 npm 安装。本文以 Hexo 8 为例，请准备 Node.js 20.19.0 或更高版本。

### 创建博客项目 {#set-up-the-project}

下面从一个新博客开始。Astro 版先[复制模板到自己的 GitHub 账户](https://github.com/everfu/astro-solitude/generate)，再把命令中的 `YOUR_NAME/my-blog` 换成你的仓库名。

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

## 文件结构 {#file-structure}

在博客根目录运行命令。下面列出本篇会用到的文件，其中 `first-note.md` 由你在下一步创建，最后一行的目录在构建后生成。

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

### 配置文件 {#config-file}

先把博客标题改成「山间笔记」。在已有配置中修改对应字段，保留其余内容。

- **Astro** 的模板已经启用 Solitude。打开 `site.config.ts`，将 `defineSolitudeConfig` 中的 `title` 改为 `'山间笔记'`。
- **Hugo** 在 `hugo.yaml` 顶层设置 `title: 山间笔记` 和 `theme: solitude`。需要搜索索引和友链数据时，再[配置首页输出](../docs/hugo/getting-started/installation#添加主题)。
- **Hexo** 在 `_config.yml` 中设置 `title: 山间笔记` 和 `theme: solitude`。使用本文的[主题和样式渲染器版本](../docs/hexo/getting-started/installation#启用主题)时，还要在博客根目录创建 `_config.solitude.yml`，写入 `css_prefix: false`。

### 文章源文件 {#source-files}

按上面的目录结构，在对应的文章目录中新建 `first-note.md`。三个版本都能读取文件开头的 YAML 元数据，并把第二条分隔线后的 Markdown 渲染成正文。

```markdown [first-note.md]
---
editionTabs: true
title: 山间散步
date: 2026-01-01
tags: [日记]
---

## 山脚的小径

今天从山脚出发，沿途记录第一次见到的植物。
```

## 启动本地预览 {#start-the-preview}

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

打开终端打印的地址，保持预览服务运行。从归档打开「山间散步」，在编辑器里修改最后一句，保存后刷新文章页。如果找不到文章，可按版本核对目录与发布条件：[Astro 的第一篇文章](../docs/astro/getting-started/first-run)、[Hugo 草稿](../docs/hugo/getting-started/first-run)、[Hexo 文章与归档](../docs/hexo/getting-started/first-run)。

::: tip Hugo 草稿
`-D` 会让本地预览包含草稿。准备发布时，在文章的 Front Matter 把 `draft` 改为 `false`，并确认发布日期已经到达。
:::

## 构建与发布 {#build-and-publish}

按 Ctrl+C 停止本地服务，再生成生产文件：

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

在 Astro 的 `dist/` 或 Hugo、Hexo 的 `public/` 中找到 `index.html` 和新文章的 HTML。部署到托管平台时，以该目录作为发布目录。各平台的构建命令、域名和子目录设置见 [Astro 部署](../docs/astro/deployment/hosting)、[Hugo 部署](../docs/hugo/deployment/hosting)和 [Hexo 部署](../docs/hexo/deployment/hosting)。

## 接下来做什么？ {#whats-next}

- **写文章**：试用 [Astro MDX 组件](../docs/astro/reference/components)、[Hugo 短代码](../docs/hugo/content-writing/shortcodes)或 [Hexo 主题标签](../docs/hexo/content-writing/tags-plugin)。
- **调整站点**：从 [Astro 站点配置](../docs/astro/configuration/site)、[Hugo 站点基础](../docs/hugo/configuration/site)或 [Hexo 站点身份与导航](../docs/hexo/configuration/site)开始。
- **查参数**：使用[按版本整理的配置与内容参考](./reference)。
