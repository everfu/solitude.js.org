---
title: "站点基础"
description: "配置站点身份、语言、分页、Taxonomies 与必需输出。"
---

# 站点基础

给博客换上自己的名字时，要改两处：Hugo 用站点标题生成页面信息，Solitude 还可以用独立的文字或图片显示导航栏标记。下面两个 YAML 片段都合并到博客根目录的 `hugo.yaml`。

## Hugo 标准配置

站点身份和 Hugo 行为保留在顶层。Solitude 直接读取 Hugo 标准值，不会在主题参数中重复定义。

```yaml [hugo.yaml]
baseURL: https://example.com/
title: 我的博客
defaultContentLanguage: zh-cn
pagination:
  pagerSize: 10
taxonomies:
  category: categories
  tag: tags
  series: series
```

启用搜索或异步友链时，请保留安装文档中的 `Search` 与 `Links` 输出格式。多语言站点使用 Hugo 的 `languages` 配置，并按 Hugo 标准方式提供翻译内容。

## Solitude 站点身份

```yaml [hugo.yaml]
params:
  solitude:
    site:
      name:
        class: text
        custom: 我的博客
      icon: /img/logo.png
```

站点自己的图片应放在 `static/` 中，并以 `/img/logo.png` 这样的公共路径引用。

## 让文章使用短地址

将以下两项合并到站点配置顶层。给 `content/posts/` 中的文章设置 `slug: hello-solitude` 后，输出地址为 `/p/hello-solitude.html`。

```yaml [hugo.yaml]
permalinks:
  posts: /p/:slug
uglyURLs:
  posts: true
```

站点主菜单写在顶层 `menus.main`，可用 `pageRef` 指向已创建的页面，用 `weight` 调整顺序。主题导航按钮放在 `params.solitude.nav`。[菜单示例](./navigation) · [写文章](../content-writing/front-matter)

完整参数见[配置参考](../reference/configuration)。

上游依据 · [exampleSite/hugo.yaml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/hugo.yaml) · [hugo.yaml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/hugo.yaml)
