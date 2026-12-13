---
title: "Twikoo"
description: "将 Twikoo 接入 Solitude 文章和特色页面。"
---

# Twikoo

先取得已部署的 Twikoo 环境 ID 或公开服务地址。下面把它接到一篇文章的末尾，保留懒加载，让读者滚动到评论区时再加载服务。

## 配置

在博客根目录编辑 `hugo.yaml`，将以下字段合并到已有的 `params.solitude`。先用 `comment.use` 选定服务，再填写同一层级的服务配置。示例按 HTTPS 服务地址填写 `envId`。使用云开发环境时，按实际环境填写 ID 和相应地区。

```yaml [hugo.yaml]
params:
  solitude:
    comment:
      use: twikoo
      lazyload: true
      count: false
    twikoo:
      envId: https://comments.example.com
      region: ""
      style: true
      option: {}
```

这里只填写公开参数。Twikoo 管理凭据留在服务端。

## 在文章里验证

在要试用的文章 Front Matter 中设置 `comment: true`，并运行 `hugo server -D`。打开文章并滚动到底部，确认出现昵称和评论输入框。若框体出现但读取评论失败，在浏览器网络面板检查请求发往的环境地址，并核对服务端允许的博客域名。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
