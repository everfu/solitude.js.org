---
title: "首次运行"
description: "设置站点信息，写第一篇文章并检查构建。"
---

# 首次运行

## 打开示例博客

在含有 `package.json` 的博客根目录运行 `pnpm dev`，打开终端显示的本地地址。先访问 `/p/getting-started/`，再打开 `/p/components/`，确认文章和 MDX 示例都能显示。开发时保持终端运行，按 Ctrl+C 可以停止服务。

## 设置站点

在根目录的 `site.config.ts` 中修改以下字段，保留原有菜单和主题配置。

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  site: 'https://example.com',
  title: 'My blog',
  description: 'Notes and stories.',
  locale: 'zh-CN',
  timeZone: 'Asia/Shanghai',
  hasCJKLanguage: true,
  author: { name: 'Your name' },
});
```

部署在子目录时增加 `base`，例如 `/blog/`。

## 写第一篇文章

创建 `src/content/posts/hello-world.md`：

```md
---
title: 你好，Solitude
date: 2026-10-09T10:00:00+08:00
description: 在新博客写下的第一篇文章。
tags: [Notes]
---

今天开始记录我的项目。
```

保存后，根路径部署的博客可直接访问 `/p/hello-world/`。若配置了 `base`，在文章路径前加上该前缀。删除示例文章时，同时更新菜单、推荐和文章中的链接。

## 检查构建

```sh
pnpm check
pnpm build
pnpm preview
```

评论和音乐馆默认关闭；音乐胶囊使用示例汽水歌单。发布前替换 `theme.capsule.id` 或关闭胶囊。

## 相关文档

[站点配置](/cn/docs/astro/configuration/site) · [部署](/cn/docs/astro/deployment/build)

依据模板提交 `949b74e`。[README.zh-CN.md](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/README.zh-CN.md) · [package.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/package.json) · [site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts)
