---
title: "Twikoo 评论"
description: "将 Twikoo 配置为 Solitude 4 顶层评论服务。"
---

# Twikoo 评论

在 `_config.solitude.yml` 中配置公共行为并选择服务：

```yaml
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

服务配置是顶层区块，不是 `comment` 的子项。仅在对应腾讯云环境中填写 region。不要把高权限 accessToken 提交到公开仓库。

页面 Front Matter 可使用 `comment: false` 单独关闭评论。请验证首次加载、反复 PJAX 导航、发表评论、明暗模式、支持时的计数显示，以及生产域名白名单。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
