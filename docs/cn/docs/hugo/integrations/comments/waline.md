---
title: "Waline"
description: "连接 Waline 服务并按需启用浏览量。"
---

# Waline

先部署 Waline 服务，并记录部署后得到的 HTTPS 地址。服务端允许访问的域名应包含正式博客域名；如果要从预览域名试用，也要检查对应设置。

## 配置

在博客根目录编辑 `hugo.yaml`，将以下字段合并到已有的 `params.solitude`。先用 `comment.use` 选定服务，再填写同一层级的服务配置。把 `serverURL` 改为 Waline 服务地址。

```yaml [hugo.yaml]
params:
  solitude:
    comment:
      use: waline
      lazyload: true
      count: false
    waline:
      serverURL: https://comments.example.com
      pageview: false
      option: {}
```

## 在文章里验证

在要试用的文章 Front Matter 中设置 `comment: true`，并运行 `hugo server -D`。打开一篇文章，滚动到评论区。在浏览器网络面板中核对请求的主机，然后点击另一篇文章并再次打开评论区。两页应分别读取各自的评论。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
