---
title: "介绍"
description: "了解 Hexo 版的环境、文件位置和使用流程。"
---

# Hexo 版 Solitude

Solitude 4 是 Hexo 博客主题，提供文章、首页模块、特色页面、搜索和评论集成。

## 从这里开始

1. [安装主题](./installation)并[启动预览](./first-run)，检查首页与样式。
2. [设置站点和导航](../configuration/site)，再撰写[第一篇文章](../content-writing/front-matter)。需要折叠内容或选项卡时，查看[主题标签](../content-writing/tags-plugin)。
3. [生成静态文件](../deployment/build)，再选择[托管平台](../deployment/hosting)。

已有 3.x 博客可以按[升级到 4.0](./upgrade-v4)核对配置和插件。

## 主题实景

<ThemePreview edition="Hexo" />

[浏览 Hexo 示例博客](https://solitude-demo.efu.me/) · [查看热门文章卡片教程](https://solitude-demo.efu.me/p/f86654a0.html)

## 环境

- Hexo **7+**，Node.js **18+**；Hexo 8 要求 Node.js **20.19+**。
- 若使用 `hexo-solitude-tag@2`，需要 Hexo **8** 和 Node.js **20.19+**。

## 文件位置

| 内容 | 位置 |
| --- | --- |
| Hexo 地址、语言、作者 | `_config.yml` |
| 主题配置 | `_config.solitude.yml` |
| 文章与页面 | `source/` |
| 数据文件 | `source/_data/` |

主题开发和问题追踪见[Hexo Solitude 仓库](https://github.com/everfu/hexo-theme-solitude)。
