---
title: "Giscus"
description: "使用 GitHub Discussions 作为 Solitude 评论后端。"
---

# Giscus

Giscus 将每篇文章的讨论保存在 GitHub Discussions。先为公开仓库启用 Discussions，安装 Giscus App，再在 [Giscus 配置页](https://giscus.app/zh-CN) 选定仓库和分类。

## 配置

在博客根目录编辑 `hugo.yaml`，将以下字段合并到已有的 `params.solitude`。先用 `comment.use` 选定服务，再填写同一层级的服务配置。`repo` 填 `拥有者/仓库名`。从配置页分别复制仓库 ID 和分类 ID 到 `repo_id` 与 `category_id`。

```yaml [hugo.yaml]
params:
  solitude:
    comment:
      use: giscus
      lazyload: true
      count: false
    giscus:
      repo: owner/repository
      repo_id: REPOSITORY_ID
      category_id: CATEGORY_ID
      mapping: pathname
      theme:
        light: light
        dark: dark
      option: {}
```

示例按文章路径匹配讨论。已经有评论的文章改地址前，要考虑如何保留与原讨论的对应关系。

## 在文章里验证

在要试用的文章 Front Matter 中设置 `comment: true`，并运行 `hugo server -D`。打开文章并滚动到评论区，应出现 Giscus 登录入口。用自己的测试仓库发表一条评论后，在所选 Discussions 分类里检查对应讨论；随后刷新原文，确认它仍使用同一讨论。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
