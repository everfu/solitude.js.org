---
title: "折叠与分组"
description: "让读者展开说明、查看答案或切换示例。"
---

# 折叠与分组

把安装过程中的长命令收起来，读者需要时再展开。在 `src/content/posts/` 下的一篇 `.mdx` 文章正文中加入下面的 `Fold`；打开这篇文章，先看标题，再点击它核对隐藏的命令。

隐藏内容仍在页面源码中，不能用于保存私密信息。

## Fold

原生折叠面板使用 `title`，`open={true}` 默认展开，否则关闭。

```mdx
<Fold title="检查本地环境">先运行 `node --version` 查看 Node.js 版本。</Fold>
```

## HideBlock

点击显示块内容，`text` 或 `title` 为按钮文字，`id` 可选，子内容为隐藏区。

```mdx
<HideBlock text="查看构建目录">生成的文件保存在 `dist/`。</HideBlock>
```

## HideInline

点击显示行内内容，`text` 或 `title` 为按钮文字。

```mdx
<HideInline text="查看答案">输出目录是 dist</HideInline>
```

## HideToggle

切换内容显示状态，`title` 或 `text` 为按钮文字。

```mdx
<HideToggle title="查看文章目录">文章保存在 `src/content/posts/`。</HideToggle>
```

## Tabs

组合 `Tab` 子内容，可选 `id` 在当前页面中必须唯一。

```mdx
<Tabs id="demo-tabs">
<Tab title="预览">运行 `pnpm dev`。</Tab>
<Tab title="生产构建">运行 `pnpm build`。</Tab>
</Tabs>
```

## Tab

放在 `Tabs` 内，使用 `title` 和可选 `icon`。

```mdx
<Tabs><Tab title="写作">每个 Tab 放在 Tabs 内。</Tab></Tabs>
```

## 在文章里查看效果

点击两个标签来回切换，正文应分别显示预览和生产构建命令。若要在同一篇文章里再放一组，给第二组换一个 `id`。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
