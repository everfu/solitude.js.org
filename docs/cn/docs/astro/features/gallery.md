---
title: "图库"
description: "在 MDX 页面中组合图片。"
---

# 图库

先用模板里的两张封面图做一页相册。创建 `src/content/pages/gallery.mdx`，把下面整段保存到文件中：

```mdx
---
title: 文章封面
---

<Gallery columns={2}>
<GalleryItem src="/img/demo/cover-getting-started-v2.webp" alt="Create" />
<GalleryItem src="/img/demo/cover-pagination-v2.webp" alt="Collect" />
</Gallery>
```

运行 `pnpm dev`，打开 `/gallery/`。宽屏下应看到两张并排的封面；将 `columns={2}` 改为 `columns={1}`，两张图会依次向下排列。换成自己的照片时，把文件放在 `public/img/`，再修改每个 `GalleryItem` 的 `src` 和 `alt`。确认地址能直接访问后，把它加进[导航菜单](../configuration/navigation)。

## 相关文档

[媒体组件](/cn/docs/astro/content-writing/components/media)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
