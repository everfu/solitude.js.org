---
title: "友情链接"
description: "修改页面数据与展示。"
---

# 友情链接

内置地址为 `/links/`。可创建 `src/content/pages/links.md` 覆盖默认标题和元信息：

```md
---
title: Friends
type: links
data: links
comment: false
---
```

## 数据

编辑 `src/data/links.ts`：

```ts
import type { LinksData } from '@/types/page-data';

export default {
  links: [
    {
      class_name: "Friends",
      class_desc: "Blogs I read",
      type: "item",
      link_list: [
        {
          name: "Example blog",
          link: "https://example.com",
          avatar: "/img/logo.png",
          descr: "Words and life"
        }
      ]
    }
  ]
} satisfies LinksData;
```

分组可用 `item`、`card` 或 `discn`，条目还支持 `topimg`、`tag`。页面可添加正文。

`data` 不含扩展名。复制为其他数据文件时同步修改 `data`；文件缺失会使构建失败。页面和菜单独立，需自行添加导航。

## 检查第一条友链

运行 `pnpm dev` 并打开 `/links/`。先确认分组名与 `class_name` 一致，再点击第一张卡片，检查它指向条目的 `link`。若构建时找不到数据，核对页面中的 `data` 与 `src/data/` 内的文件名。

## 相关文档

[导航](/cn/docs/astro/configuration/navigation)

依据模板提交 `949b74e`。[src/data/links.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/data/links.ts) · [src/lib/content/data.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/lib/content/data.ts)
