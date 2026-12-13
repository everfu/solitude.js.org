---
title: "图库"
description: "使用 Solitude Hugo Shortcodes 组合响应式图库。"
---

# 图库

## 添加到内容

准备两张照片，分别保存为 `static/img/one.webp` 和 `static/img/two.webp`。打开一篇 `content/posts/` 下的文章，在正文里用 `gallery` 包住两个 `galleryItem`。`src` 写照片发布后的路径，`alt` 描述画面内容。

## 示例

```html
{{< gallery columns="2" >}}
{{< galleryItem src="/img/one.webp" alt="清晨的山路" >}}
{{< galleryItem src="/img/two.webp" alt="山顶的云海" >}}
{{< /gallery >}}
```

## 相关文档

运行 `hugo server -D`，在文章页查看图库。若一张照片缺失，先直接打开它的图片地址，检查文件名和扩展名。还可以用 `galleryGroup` 给另一个图库页面添加带链接的入口。

[设置导航](/cn/docs/hugo/configuration/navigation)
