---
title: "图片与媒体"
description: "给文章插入图片、图集与音视频。"
---

# 图片与媒体

先用模板自带的封面试排一组相册。将示例放在 `src/content/posts/` 下的 `.mdx` 文章中；换成自己的图片时，例如把照片保存为 `public/img/walk.jpg`，在 `src` 中写 `/img/walk.jpg`。

## Image

图片使用 `src` 和 `alt`，`caption` 添加图注，`style` 设置 CSS。

```mdx
<Image src="/img/demo/cover-shortcodes-v2.webp" alt="Solitude 组件示例封面" caption="模板自带的封面图" />
```

## InlineImage

行内图片使用 `src`、`alt` 和 CSS `height`，例如 `32px`。

```mdx
<InlineImage src="/img/logo.png" alt="Solitude" height="32px" />
```

## Gallery

用 `columns` 设置列数，内部放置 `GalleryItem`。

```mdx
<Gallery columns={2}>
<GalleryItem src="/img/demo/cover-getting-started-v2.webp" alt="入门文章封面" />
<GalleryItem src="/img/demo/cover-pagination-v2.webp" alt="分页文章封面" />
</Gallery>
```

## GalleryItem

用 `src` 和 `alt` 显示图片，通常放在 `Gallery` 内。

```mdx
<GalleryItem src="/img/demo/cover-getting-started-v2.webp" alt="Gallery image" />
```

## GalleryGroup

图库入口使用 `title` 或 `name`、封面 `img`、目标 `url`；子内容为说明。

```mdx
<GalleryGroup title="Explore the gallery" img="/img/demo/cover-shortcodes-v2.webp" url="/about/">A collection of moments.</GalleryGroup>
```

## Audio

播放音频，`src` 或 `url` 为文件地址，`name` 为可访问名称。

```mdx
<Audio src="/media/shortcodes/t-rex-roar.mp3" name="Sample audio" />
```

## Video

原生播放器使用 `src` 或 `url` 和可选 `poster`。

```mdx
<Video src="/media/shortcodes/flower.mp4" poster="/img/demo/cover-shortcodes-v2.webp" />
```

## Videos

视频网格的 `sources` 为媒体路径数组，`col` 默认 2。

```mdx
<Videos col={2} sources={["/media/shortcodes/flower.mp4"]} />
```

## BVideo

通过 `bvid` 或 `id` 嵌入 Bilibili，浏览器加载第三方播放器。

```mdx
<BVideo bvid="BV1GJ411x7h7" />
```

## YouTube

通过 `id` 嵌入视频，默认使用 nocookie 域名，`privacy={false}` 使用常规域名。

```mdx
<YouTube id="aqz-KE-bpKQ" />
```

## 在文章里查看效果

先确认单张图片和图注可见，再检查图库中两张图的顺序。若图片显示为替代文字，直接在博客地址后打开该图片路径，核对文件名及大小写。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
