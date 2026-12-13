---
title: "Giscus"
description: "配置评论服务并启用页面评论。"
---

# Giscus

Giscus 将每篇文章的讨论保存在 GitHub Discussions。先为公开仓库启用 Discussions，安装 Giscus App，再在 [Giscus 配置页](https://giscus.app/zh-CN) 选定仓库和分类。

## 主题配置

打开博客根目录的 `site.config.ts`，把下面的 `comment` 和服务配置合并到现有的 `theme` 对象里，保留已有菜单和站点设置。`repo` 填 `拥有者/仓库名`。从配置页分别复制仓库 ID 和分类 ID 到 `repo_id` 与 `category_id`。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    comment: { use: 'giscus', lazyload: true },
    giscus: { repo: 'owner/repository', repo_id: 'REPOSITORY_ID',
      category_id: 'CATEGORY_ID', mapping: 'pathname' },
  },
});
```

文章 `comment` 默认为 true；设为 false 可关闭单篇评论。关于、音乐和归档等特殊布局会省略评论框。

## 在文章里验证

打开文章并滚动到评论区，应出现 Giscus 登录入口。用自己的测试仓库发表一条评论后，在所选 Discussions 分类里检查对应讨论；随后刷新原文，确认它仍使用同一讨论。

完整部署说明见 [Giscus 官方文档](https://giscus.app/)。

## 相关文档

[留言板](/cn/docs/astro/features/message) · [最近评论](/cn/docs/astro/features/recent-comments)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
