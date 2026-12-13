---
title: "构建与地址"
description: "生成静态网站并配置发布地址。"
---

# 构建与地址

本地预览可以显示草稿，正式站点只包含本次生产构建发布的内容。下面先设置公开域名，再用生成的订阅与搜索文件核对结果。

## 构建自己的博客

在博客根目录的 `hugo.yaml` 设置正式访问地址，例如 `baseURL: https://example.org/`。若站点托管在项目子路径，写完整前缀，例如 `https://example.org/blog/`，并逐项检查手写的图片和菜单地址。启用 `enableRobotsTXT: true` 可生成 robots.txt。

```sh
git submodule update --init --recursive
hugo --gc --minify
```

默认产物在 `public/`。发布前使用干净的检出目录构建，避免已删除的文章残留。普通生产构建会排除草稿及未来日期的文章。

| 检查文件 | 预期结果 |
| --- | --- |
| `public/index.html` 与文章 HTML | 首页能进入新文章，canonical 使用正式域名 |
| `public/atom.xml`、`public/sitemap.xml` | 订阅和站点地图含正式地址；主题将 RSS 格式输出为 Atom |
| `public/search.xml`、`public/links.json` | 开启对应首页输出后，两份文件都存在 |
| `public/css/`、`public/js/` | 包含本次构建的主题资源 |

## 构建主题仓库的示例

在[首次运行](../getting-started/first-run)克隆的 `solitude/` 目录执行：

```sh
hugo --source exampleSite --themesDir ../.. --theme solitude --gc --minify
```

这次检查 `exampleSite/public/`。上游 CI 还会验证分类、标签、关于、友链、404 页面及 `p/20260818.html` 等示例路由。构建成功后按[托管平台](./hosting)发布对应目录。

上游依据 · [.github/workflows/hugo.yml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/.github/workflows/hugo.yml) · [hugo.yaml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/hugo.yaml)
