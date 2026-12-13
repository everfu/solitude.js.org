---
title: "Waline 评论"
description: "将 Waline 配置为 Solitude 4 顶层评论服务。"
---

# Waline 评论

先部署 Waline 服务，并记录部署后得到的 HTTPS 地址。服务端允许访问的域名应包含正式博客域名；如果要从预览域名试用，也要检查对应设置。

## 配置

编辑博客根目录的 `_config.solitude.yml`。将 `comment` 和服务配置分别放在文件顶层，保存后重新启动 Hexo。

把 `envId` 改为 Waline 服务地址。

```yaml [_config.solitude.yml]
comment:
  use: waline
  commentBarrage: false
  lazyload: true
  count: true
  sidebar: false
  pv: false
  avatar: https://gravatar.com/avatar

waline:
  envId: https://your-waline.example.com
  pageview: true
  option:
```

Waline 客户端的其他选项放在 `option` 下。

## 在文章里验证

打开一篇文章，滚动到评论区。在浏览器网络面板中核对请求的主机，然后点击另一篇文章并再次打开评论区。两页应分别读取各自的评论。

如果只想关闭某一篇文章的评论，在它的 Front Matter 添加 `comment: false`。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
