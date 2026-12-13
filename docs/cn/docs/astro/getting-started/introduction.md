---
title: "Astro 版 Solitude"
description: "从模板开始，使用 Markdown 和 MDX 构建静态博客。"
---

# Astro 版 Solitude {#介绍}

Astro Solitude 是可直接使用的博客模板，包含文章、分类、标签、特色页面、搜索与评论集成。

## 阅读路线

1. [安装模板](./installation)并[启动本地预览](./first-run)，确认示例博客可以访问。
2. [设置站点信息](../configuration/site)，再用 [Front Matter](../content-writing/front-matter) 发布第一篇文章。需要插入提示、图表或媒体时，查阅 [MDX 组件索引](../reference/components)。
3. [构建并预览静态文件](../deployment/build)，再按[托管平台说明](../deployment/hosting)发布。

## 主题实景

<ThemePreview edition="Astro" />

[浏览 Astro 示例博客](https://astro-solitude.efu.me/) · [查看示例文章](https://astro-solitude.efu.me/p/getting-started/)

## 文件位置

| 内容 | 位置 |
| --- | --- |
| 站点与主题配置 | `site.config.ts` |
| 文章 / 自定义页面 | `src/content/posts/` / `src/content/pages/` |
| 关于、友链、装备、短文数据 | `src/data/` |
| 图片与媒体 | `public/` |
| 自定义样式 | `src/styles/custom.css` |

主题作为完整项目使用，不是通过 npm 安装到已有 Astro 项目的主题包。

[主题仓库](https://github.com/everfu/astro-solitude) · [版本发布记录](https://github.com/everfu/astro-solitude/releases)

依据模板提交 `949b74e`。[README.zh-CN.md](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/README.zh-CN.md) · [package.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/package.json) · [site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts)
