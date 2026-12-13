---
title: "导航"
description: "配置菜单、嵌套项和内部链接。"
---

# 导航

将示例中的字段合并到现有 `site.config.ts`，保留自己的内容。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  menus: [
    { name: 'Articles', url: '/archives/', icon: 'lucide:folder' },
    { name: 'Explore', children: [
      { name: 'About', url: '/about/' },
      { name: 'Friends', url: '/links/' },
    ] },
  ],
});
```

内部链接从 `/` 开始，主题会应用 `base`；外部链接使用完整地址。图标使用本地图标集中的名称，例如 `lucide:folder` 和 `simple-icons:github`。数组整体替换，修改菜单时应写出要保留的全部条目。删除菜单不会删除对应页面。

## 相关文档

[配置参考](/cn/docs/astro/reference/configuration) · [内容字段](/cn/docs/astro/content-writing/front-matter)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
