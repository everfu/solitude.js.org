---
title: "从 Hugo 迁移"
description: "将 Hugo 文章、页面数据与旧地址迁入 Astro 模板。"
---

# 从 Hugo 迁移

先按[安装指南](../getting-started/installation)创建独立的 Astro 博客。下面以一篇文章为例手动迁移。当前模板的 `package.json` 提供开发、检查、构建和预览命令。

## 对照文件位置

| Hugo 站点中的内容 | Astro 模板中的位置 |
| --- | --- |
| `hugo.yaml` 的域名、语言和菜单 | 在根目录 `site.config.ts` 设置 `site`、`locale` 和 `menus` |
| 文章正文、独立页面 | `src/content/posts/`、`src/content/pages/` |
| `static/img/` 的图片 | 复制到 `public/img/`，正文引用 `/img/文件名` |
| 关于、友链、装备、短文的数据 | 对照 `src/data/` 下对应的 TypeScript 模块逐项填入 |
| 自定义样式 | 合并到 `src/styles/custom.css` |

## 保留旧文章地址

先记下 Hugo 已发布的完整路径。把正文复制到 `src/content/posts/first-note.md`，将日期和标题填入 Front Matter。如果想让原地址继续展示正文，直接设置 `url`。如果另有旧入口，可以放入 `aliases`。

```md
---
title: 第一篇笔记
date: 2025-04-08
url: /p/first-note.html
aliases: [/notes/first-note/]
---

这是迁移后的正文。
```

将文章包中的图片复制到 `public/` 并更新相对链接。带 Hugo Shortcode 的文章改用 `.mdx`，按[组件索引](../reference/components)将相册、提示等逐项替换。分类、标签和系列填写数组，详见[内容字段](../content-writing/front-matter)。

## 验证后再批量迁移

依次运行 `pnpm check`、`pnpm build` 和 `pnpm preview`。打开示例的 `/p/first-note.html`，核对正文与图片，再访问 `/notes/first-note/`，确认它跳到文章。用同样方式核对原站常用文章、导航、订阅和评论，再切换域名。

依据模板提交 `949b74e`。[package.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/package.json) · [src/content/posts/legacy.md](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/legacy.md) · [src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts)
