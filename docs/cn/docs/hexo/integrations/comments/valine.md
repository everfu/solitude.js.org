---
title: "Valine 评论"
description: "将 Valine 配置为 Solitude 4 顶层评论服务。"
---

# Valine 评论

准备好 LeanCloud 应用的客户端 App ID、App Key 及服务地址，在应用后台配置博客的允许域名。主题把这些客户端参数写入页面，Master Key 只供服务端使用。

## 配置

编辑博客根目录的 `_config.solitude.yml`。将 `comment` 和服务配置分别放在文件顶层，保存后重新启动 Hexo。

把 `appId`、`appKey` 换成同一个应用的客户端标识，`serverURLs` 按应用的实际服务域名填写。

```yaml [_config.solitude.yml]
comment:
  use: valine
  commentBarrage: false
  lazyload: true
  count: true
  sidebar: false
  pv: false
  avatar: https://gravatar.com/avatar

valine:
  appId: your-leancloud-app-id
  appKey: your-leancloud-app-key
  serverURLs:
  avatar: monsterid
  visitor: false
  style: true
  option:
```

## 在文章里验证

打开一篇文章并滚动到评论区。在你自己的测试站提交一条评论后刷新页面，检查它能否重新加载。如果写入请求被拒绝，优先核对应用的访问域名与客户端权限。

如果只想关闭某一篇文章的评论，在它的 Front Matter 添加 `comment: false`。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
