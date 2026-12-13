---
title: "Artalk"
description: "连接 Artalk 服务与站点标识。"
---

# Artalk

如果你已经部署了 Artalk，可以让几个站点共用同一个服务。接入前先在 Artalk 后台确认这次使用的站点名称。

## 配置

在博客根目录编辑 `hugo.yaml`，将以下字段合并到已有的 `params.solitude`。先用 `comment.use` 选定服务，再填写同一层级的服务配置。将 `server` 改为 Artalk 服务地址，把 `site` 改成后台使用的站点名。

```yaml [hugo.yaml]
params:
  solitude:
    comment:
      use: artalk
      lazyload: true
      count: false
    artalk:
      server: https://comments.example.com
      site: My Blog
      option: {}
```

覆盖 CDN 资源时应保持脚本和样式版本兼容。

## 在文章里验证

在要试用的文章 Front Matter 中设置 `comment: true`，并运行 `hugo server -D`。在自己的测试文章末尾提交一条评论，到 Artalk 后台按站点名和文章路径查找它。能加载评论框但找不到原评论时，先比对站点名和页面路径。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
