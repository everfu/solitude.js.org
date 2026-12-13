---
title: "Artalk"
description: "配置评论服务并启用页面评论。"
---

# Artalk

如果你已经部署了 Artalk，可以让几个站点共用同一个服务。接入前先在 Artalk 后台确认这次使用的站点名称。

## 主题配置

打开博客根目录的 `site.config.ts`，把下面的 `comment` 和服务配置合并到现有的 `theme` 对象里，保留已有菜单和站点设置。将 `server` 改为 Artalk 服务地址，把 `site` 改成后台使用的站点名。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    comment: { use: 'artalk', lazyload: true },
    artalk: { server: 'https://comments.example.com', site: 'My blog' },
  },
});
```

文章 `comment` 默认为 true；设为 false 可关闭单篇评论。关于、音乐和归档等特殊布局会省略评论框。

## 在文章里验证

在自己的测试文章末尾提交一条评论，到 Artalk 后台按站点名和文章路径查找它。能加载评论框但找不到原评论时，先比对站点名和页面路径。

完整部署说明见 [Artalk 官方文档](https://artalk.js.org/)。

## 相关文档

[留言板](/cn/docs/astro/features/message) · [最近评论](/cn/docs/astro/features/recent-comments)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
