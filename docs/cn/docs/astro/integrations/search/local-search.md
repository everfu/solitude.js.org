---
title: "本地搜索"
description: "无需账号，读取构建生成的搜索数据。"
---

# 本地搜索

本地搜索读取 `/search.xml`，模板已启用并预加载。按需加载可改为：

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: { search: { enable: true, type: 'local', local: { preload: false } } },
});
```

生产环境不索引草稿。`home: false` 的文章仍可搜索。部署子目录时检查 `site`、`base` 与搜索数据路径。

## 相关文档

[站点地址](/cn/docs/astro/configuration/site)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
