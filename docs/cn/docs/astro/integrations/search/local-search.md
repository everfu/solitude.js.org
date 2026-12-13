---
title: "本地搜索"
description: "无需账号，读取构建生成的搜索数据。"
---

# 本地搜索

模板会把文章编入 `/search.xml`，默认预先加载索引。若希望读者打开搜索时才下载，在根目录 `site.config.ts` 中把 `theme.search.local.preload` 改成 `false`，如下所示。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: { search: { enable: true, type: 'local', local: { preload: false } } },
});
```

生产环境不索引草稿。`home: false` 的文章仍可搜索。部署子目录时检查 `site`、`base` 与搜索数据路径。

## 用一篇已发布文章试搜

在博客根目录运行 `pnpm build` 和 `pnpm preview`。先在 `dist/search.xml` 中找一篇已发布文章的标题，再打开预览页，在搜索框输入同一标题并点击结果。如果使用 `base: "/blog/"`，在网络面板检查索引请求是否也位于该前缀下。

## 相关文档

[站点地址](/cn/docs/astro/configuration/site)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
