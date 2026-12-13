---
title: "Twikoo 评论"
description: "将 Twikoo 配置为 Solitude 4 顶层评论服务。"
---

# Twikoo 评论

先取得已部署的 Twikoo 环境 ID 或公开服务地址。下面把它接到一篇文章的末尾，保留懒加载，让读者滚动到评论区时再加载服务。

## 配置

编辑博客根目录的 `_config.solitude.yml`。将 `comment` 和服务配置分别放在文件顶层，再重新启动 Hexo。示例按 HTTPS 服务地址填写 `envId`。使用云开发环境时，按实际环境填写 ID 和相应地区。

```yaml [_config.solitude.yml]
comment:
  use: twikoo
  commentBarrage: false
  lazyload: true
  count: true
  sidebar: false
  pv: false
  avatar: https://gravatar.com/avatar

twikoo:
  envId: https://your-twikoo.example.com
  region:
  style: true
  accessToken:
  option:
```

仅在对应腾讯云环境中填写 `region`。管理用的 `accessToken` 留在服务端。

## 在文章里验证

打开文章并滚动到底部，确认出现昵称和评论输入框。若框体出现但读取评论失败，在浏览器网络面板检查请求发往的环境地址，并核对服务端允许的博客域名。

如果只想关闭某一篇文章的评论，在它的 Front Matter 添加 `comment: false`。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
