---
title: "常见问题"
description: "解释草稿、语言、页面和服务开关。"
---

# 常见问题

## 模板仓库会自动发布吗？

不会。连接托管平台或上传 `dist/`，检查工作流只验证项目。

## 为什么评论或音乐没有显示？

配置全局服务并启用对应功能。文章 `comment: true` 不会启用服务。音乐馆与胶囊独立配置；模板胶囊包含示例歌单。

## 草稿与隐藏文章有什么区别？

`draft: true` 只在开发环境显示。`home: false` 仅隐藏首页展示，仍能直接访问、搜索和订阅。未来日期不会自动延迟发布。

## 切换语言为何没有翻译全部内容？

`locale` 只控制内置界面。文章、菜单与数据需要自己翻译。

## 新页面为何没有出现在菜单？

页面与导航独立。在 `menus` 中添加入口。

## 相关文档

[服务集成](/cn/docs/astro/integrations/comments/waline) · [更新模板](/cn/docs/astro/migration/updates)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
