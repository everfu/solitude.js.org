---
title: "站点配置"
description: "设置地址、语言和作者。"
---

# 站点配置

假设你要发布一个叫「山间笔记」的中文博客。打开仓库根目录的 `site.config.ts`，在现有的 `defineSolitudeConfig` 中修改下列字段，保留原来的 `menus` 和 `theme`。把示例域名换成最终对外使用的地址。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  site: 'https://example.com',
  title: '山间笔记',
  description: 'Notes and stories.',
  locale: 'zh-CN',
  timeZone: 'Asia/Shanghai',
  hasCJKLanguage: true,
  author: { name: '小林' },
});
```

`site` 用于 canonical、RSS 和 Sitemap；子目录用独立的 `base`。`locale` 支持 `zh-CN`、`zh-TW`、`en`、`es`，只改变内置界面文字。中文内容建议启用 `hasCJKLanguage`。`pagination` 必须是正整数。

## 改完后检查什么

在本地打开首页，确认站点标题和内置界面文字。菜单名来自顶层 `menus`，个人卡片的介绍来自 `theme.aside.my_card`，两者都要在模板里单独修改。若站点发布到 `https://example.com/blog/`，将 `site` 设为 `https://example.com`，并设置 `base: '/blog/'`。[导航设置](./navigation) · [侧栏设置](./sidebar)

## 相关文档

[配置参考](/cn/docs/astro/reference/configuration) · [内容字段](/cn/docs/astro/content-writing/front-matter)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/index.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/index.ts)
