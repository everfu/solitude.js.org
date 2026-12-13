---
title: "介绍"
description: "了解 Hexo 版的环境、文件位置和使用流程。"
---

# Hexo 版 Solitude

Solitude 4 是 Hexo 博客主题，提供文章、首页模块、特色页面、搜索和评论集成。

## 从这里开始

- [安装](/cn/docs/hexo/getting-started/installation) · 在 Hexo 站点中安装主题并完成首次预览。
- [升级到 4.0](/cn/docs/hexo/getting-started/upgrade-v4) · 从 3.x 迁移到 4.0，核对配置和插件。
- [使用](../configuration/site) · 配置站点和导航，撰写[第一篇文章](../content-writing/front-matter)。
- [部署](../deployment/build) · 生成静态文件，发布到托管平台。

## 主题实景

![Hexo Solitude 示例首页的桌面实景](/showcase/hexo-home.webp)

示例首页在置顶区收录实用教程，右侧栏放置作者资料与站点信息。 [浏览 Hexo 示例博客](https://solitude-demo.efu.me/)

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
