---
title: "Front Matter"
description: "使用经过验证的 Hexo 与主题字段控制文章和页面。"
---

# Front Matter

Front Matter 是 Markdown 源文件开头的 YAML 区块。通用元数据由 Hexo 处理，Solitude 会读取额外的展示字段。

## 创建文章

在博客根目录执行 `npx hexo new post first-note`。使用默认文件名规则时，Hexo 会创建 `source/_posts/first-note.md`。将下面的内容写入该文件，封面图可放在 `source/img/covers/hello.jpg`，也可省略 `cover` 采用主题默认值。[Hexo 写作指南](https://hexo.io/docs/writing)

```markdown
---
title: Hello Solitude
date: 2026-01-01 10:00:00
updated: 2026-01-02 12:00:00
description: Solitude 4 升级记录。
tags: [Hexo, Solitude]
categories: [博客]
cover: /img/covers/hello.jpg
locate: 上海
comment: true
toc: true
aside: true
katex: false
color: "#425AEF"
---

## 我的第一篇笔记

今天给博客加上了归档菜单。
```

启动本地预览后，在首页找到「Hello Solitude」，进入正文查看二级标题、封面和标签。

## Solitude 使用的字段

- `cover` 用于文章卡片和头图；未设置时使用 `post.default.cover`。
- `description` 会作为文章摘要，也可用于页面元数据。
- `locate` 覆盖 `post.default.locate`。
- 已配置评论服务时，`comment: false` 仍可关闭当前页面评论。
- `toc: false` 关闭本篇目录。显示目录还需开启主题的 `aside.toc.post`。用 `aside` 控制本篇侧栏。
- 全局未按页加载时，`katex: true` 会为当前页面加载 KaTeX。
- 支持的封面取色模式可使用 `color` 提供固定颜色。
- 启用 `post.ai` 后，`ai_text` 提供本地文章摘要文本。

特色页面还会使用 `type`、`data`、`banner` 和页面专属字段，具体见对应指南。评论开关键名是 `comment`，不是 `comments`。

## 相关文档

[使用主题标签](./tags-plugin) · [Solitude 文章默认值处理](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/scripts/filter/default.js)
