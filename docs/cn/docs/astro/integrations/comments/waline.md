---
title: "Waline"
description: "配置评论服务并启用页面评论。"
---

# Waline

先部署 Waline 服务，并记录部署后得到的 HTTPS 地址。服务端允许访问的域名应包含正式博客域名；如果要从预览域名试用，也要检查对应设置。

## 主题配置

打开博客根目录的 `site.config.ts`，把下面的 `comment` 和服务配置合并到现有的 `theme` 对象里，保留已有菜单和站点设置。把 `serverURL` 改为 Waline 服务地址。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    comment: { use: 'waline', lazyload: true },
    waline: { serverURL: 'https://comments.example.com' },
  },
});
```

文章 `comment` 默认为 true；设为 false 可关闭单篇评论。关于、音乐和归档等特殊布局会省略评论框。

## 在文章里验证

打开一篇文章，滚动到评论区。在浏览器网络面板中核对请求的主机，然后点击另一篇文章并再次打开评论区。两页应分别读取各自的评论。

完整部署说明见 [Waline 官方文档](https://waline.js.org/)。

## 相关文档

[留言板](/cn/docs/astro/features/message) · [最近评论](/cn/docs/astro/features/recent-comments)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
