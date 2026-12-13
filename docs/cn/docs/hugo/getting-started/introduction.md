---
title: "Hugo 版 Solitude"
description: "了解 Hugo 版的环境、配置和使用流程。"
---

# Hugo 版 Solitude {#介绍}

Solitude 是一个用 Hugo 构建的卡片式博客主题。Markdown 文章、菜单和特色页数据随站点一起构建，可直接发布到静态主机。本指南按主题提交 `19ea154` 编写，需要 Git 与 Hugo **0.164.0 或更高版本**。

## 搭建自己的博客

1. [安装主题](./installation)并[启动预览](./first-run)，检查首页与搜索索引。
2. [设置站名、菜单和文章地址](../configuration/site)，再用 [Front Matter](../content-writing/front-matter) 发布文章。需要折叠块或按钮时，查看[短代码示例](../content-writing/shortcodes)。
3. [生成生产文件](../deployment/build)，再选择[托管平台](../deployment/hosting)。

从 Hexo 搬家时，先按[迁移指南](../migration/from-hexo)处理旧文章和链接。

## 主题实景

<ThemePreview edition="Hugo" />

[浏览 Hugo 示例博客](https://hugo-solitude.efu.me/) · [查看短代码示例文章](https://hugo-solitude.efu.me/p/shortcode-showcase.html)

## 文件位置

| 内容 | 位置 |
| --- | --- |
| 站点配置与主题选项 | `hugo.yaml`，主题选项在 `params.solitude` 下 |
| 文章 | `content/posts/` |
| 特色页 | `content/页面目录/_index.md` |
| 数据和静态资源 | `data/` 和 `static/` |
| 自定义样式 | `assets/css/custom.css` |

[主题源码](https://github.com/everfu/hugo-solitude) · [版本发布](https://github.com/everfu/hugo-solitude/releases)

上游依据 · [README.md](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/README.md) · [theme.toml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/theme.toml)
