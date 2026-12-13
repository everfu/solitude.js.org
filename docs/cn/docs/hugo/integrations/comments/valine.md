---
title: "Valine"
description: "配置 Valine 评论、访问量和最新评论数据。"
---

# Valine

准备好 LeanCloud 应用的客户端 App ID、App Key 及服务地址，在应用后台配置博客的允许域名。主题把这些客户端参数写入页面，Master Key 只供服务端使用。

## 配置

在博客根目录编辑 `hugo.yaml`，将以下字段合并到已有的 `params.solitude`。先用 `comment.use` 选定服务，再填写同一层级的服务配置。把 `appId`、`appKey` 换成同一个应用的客户端标识，`serverURLs` 按应用的实际服务域名填写。

```yaml [hugo.yaml]
params:
  solitude:
    comment:
      use: valine
      lazyload: true
      count: false
    valine:
      appId: YOUR_APP_ID
      appKey: YOUR_APP_KEY
      serverURLs: ""
      avatar: mp
      visitor: false
      style: true
      option: {}
```

Valine 可提供访问量与最新评论。示例把 `visitor` 设为 `false`，只接入评论。

## 在文章里验证

在要试用的文章 Front Matter 中设置 `comment: true`，并运行 `hugo server -D`。打开一篇文章并滚动到评论区。在你自己的测试站提交一条评论后刷新页面，检查它能否重新加载。如果写入请求被拒绝，优先核对应用的访问域名与客户端权限。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
