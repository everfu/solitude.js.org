---
title: "Valine"
description: "配置评论服务并启用页面评论。"
---

# Valine

准备好 LeanCloud 应用的客户端 App ID、App Key 及服务地址，在应用后台配置博客的允许域名。主题把这些客户端参数写入页面，Master Key 只供服务端使用。

## 主题配置

打开博客根目录的 `site.config.ts`，把下面的 `comment` 和服务配置合并到现有的 `theme` 对象里，保留已有菜单和站点设置。把 `appId`、`appKey` 换成同一个应用的客户端标识，`serverURLs` 按应用的实际服务域名填写。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    comment: { use: 'valine', lazyload: true },
    valine: { appId: 'YOUR_APP_ID', appKey: 'YOUR_CLIENT_KEY',
      serverURLs: 'https://comments.example.com', visitor: false },
  },
});
```

最新评论和留言墙可使用 Valine 的数据。若还要显示访问量，需另行启用 `visitor` 和页面上的访问量展示。

文章 `comment` 默认为 true；设为 false 可关闭单篇评论。关于、音乐和归档等特殊布局会省略评论框。

## 在文章里验证

打开一篇文章并滚动到评论区。在你自己的测试站提交一条评论后刷新页面，检查它能否重新加载。如果写入请求被拒绝，优先核对应用的访问域名与客户端权限。

完整部署说明见 [Valine 官方文档](https://valine.js.org/)。

## 相关文档

[留言板](/cn/docs/astro/features/message) · [最近评论](/cn/docs/astro/features/recent-comments)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
