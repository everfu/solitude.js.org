---
title: "Artalk 评论"
description: "将 Artalk 配置为 Solitude 4 顶层评论服务。"
---

# Artalk 评论

如果你已经部署了 Artalk，可以让几个站点共用同一个服务。接入前先在 Artalk 后台确认这次使用的站点名称。

## 配置

编辑博客根目录的 `_config.solitude.yml`。将 `comment` 和服务配置分别放在文件顶层，保存后重新启动 Hexo。

将 `server` 改为 Artalk 服务地址，把 `site` 改成后台使用的站点名。

```yaml [_config.solitude.yml]
comment:
  use: artalk
  commentBarrage: false
  lazyload: true
  count: true
  sidebar: false
  pv: false
  avatar: https://gravatar.com/avatar

artalk:
  server: https://your-artalk.example.com
  site: My Blog
  option:
```

## 在文章里验证

在自己的测试文章末尾提交一条评论，到 Artalk 后台按站点名和文章路径查找它。能加载评论框但找不到原评论时，先比对站点名和页面路径。

如果只想关闭某一篇文章的评论，在它的 Front Matter 添加 `comment: false`。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
