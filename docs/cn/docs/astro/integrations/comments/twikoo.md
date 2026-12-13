---
title: "Twikoo"
description: "配置评论服务并启用页面评论。"
---

# Twikoo

先取得已部署的 Twikoo 环境 ID 或公开服务地址。下面把它接到一篇文章的末尾，保留懒加载，让读者滚动到评论区时再加载服务。

## 主题配置

打开博客根目录的 `site.config.ts`，把下面的 `comment` 和服务配置合并到现有的 `theme` 对象里，保留已有菜单和站点设置。示例按 HTTPS 服务地址填写 `envId`。使用云开发环境时，按实际环境填写 ID 和相应地区。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    comment: { use: 'twikoo', lazyload: true },
    twikoo: { envId: 'https://comments.example.com', region: '' },
  },
});
```

文章 `comment` 默认为 true；设为 false 可关闭单篇评论。关于、音乐和归档等特殊布局会省略评论框。

## 在文章里验证

打开文章并滚动到底部，确认出现昵称和评论输入框。若框体出现但读取评论失败，在浏览器网络面板检查请求发往的环境地址，并核对服务端允许的博客域名。

完整部署说明见 [Twikoo 官方文档](https://twikoo.js.org/)。

## 相关文档

[留言板](/cn/docs/astro/features/message) · [最近评论](/cn/docs/astro/features/recent-comments)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
