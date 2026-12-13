---
title: 相册
description: 在普通 Hexo 页面使用主题内置 gallery 标签。
---

# 相册

在博客根目录执行 `npx hexo new page gallery`，将两张自己的照片分别保存为 `source/img/gallery/01.jpg` 和 `source/img/gallery/02.jpg`。在生成的 `source/gallery/index.md` 中填入以下内容。Solitude 4 自带的 `gallery` 块标签会把 Markdown 图片渲染为一组相册项。[主题相册标签](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/scripts/tags/gallery.js)

```markdown
---
title: 城市漫步
comment: false
aside: false
---

{% gallery %}
![清晨的街道](/img/gallery/01.jpg)
![傍晚的公园](/img/gallery/02.jpg)
{% endgallery %}
```

重新生成后打开 `/gallery/`，检查两张照片能否加载，再把页面加入[导航菜单](../configuration/navigation)。部署在子目录时，图片地址须包含实际的站点前缀。

旧文章若使用 `col`、`show` 等选项和每行一个图片 URL 的语法，依赖的是同名的第三方标签。迁移到内置标签时，可按上例改写图片，避免两个实现同时注册 `gallery`。[第三方 hexo-gallery 语法](https://github.com/Pidbid/hexo-gallery)
