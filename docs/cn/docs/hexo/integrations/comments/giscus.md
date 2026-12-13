---
title: "Giscus 评论"
description: "将 Giscus 配置为 Solitude 4 顶层评论服务。"
---

# Giscus 评论

Giscus 将每篇文章的讨论保存在 GitHub Discussions。先为公开仓库启用 Discussions，安装 Giscus App，再在 [Giscus 配置页](https://giscus.app/zh-CN) 选定仓库和分类。

## 配置

编辑博客根目录的 `_config.solitude.yml`。将 `comment` 和服务配置分别放在文件顶层，再重新启动 Hexo。`repo` 填 `拥有者/仓库名`。从配置页分别复制仓库 ID 和分类 ID 到 `repo_id` 与 `category_id`。

```yaml [_config.solitude.yml]
comment:
  use: giscus
  commentBarrage: false
  lazyload: true
  count: true
  sidebar: false
  pv: false
  avatar: https://gravatar.com/avatar

giscus:
  repo: owner/repository
  repo_id: repository-id
  category_id: discussion-category-id
  theme:
    light: light
    dark: dark
  option:
```

Giscus 不支持 Solitude 最近评论列表或 PV 统计。

## 在文章里验证

打开文章并滚动到评论区，应出现 Giscus 登录入口。用自己的测试仓库发表一条评论后，在所选 Discussions 分类里检查对应讨论；随后刷新原文，确认它仍使用同一讨论。

如果只想关闭某一篇文章的评论，在它的 Front Matter 添加 `comment: false`。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
