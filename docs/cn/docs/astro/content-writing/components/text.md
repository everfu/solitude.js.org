---
title: "文本与提示"
description: "在文章里区分注意事项、术语和按键。"
---

# 文本与提示

给安装笔记标出一条环境要求时，可以选 `Note`；只想在一句话中解释术语时，用 `Bubble`。把下面的示例放到 `src/content/posts/` 下的 `.mdx` 文章正文，保存并打开文章。

## Note

提示块的 `type` 支持 `info`、`success`、`warning`、`danger`；`style` 默认 `flat`。

```mdx
<Note type="info">先运行 **node --version** 检查版本。</Note>
```

## Subnote

补充提示的 `type`、`style` 与 `Note` 一致。

```mdx
<Subnote type="success">依赖安装完成，现在可以启动预览。</Subnote>
```

## Bubble

显示提示，`notation` 是说明，`color` 选择样式，子内容为触发文字。

```mdx
<Bubble notation="一次页面访问计为一次 PV">浏览量</Bubble>
```

## Label

使用子内容或 `text` 显示标签，`color` 选择样式。

```mdx
<Label color="green">已完成</Label>
```

## Text

`color` 选择行内文字样式，子内容为文字。

```mdx
<Text color="red">发布前请检查域名。</Text>
```

## Paragraph

`color` 选择段落样式，子内容为文字。

```mdx
<Paragraph color="blue">这一段记录本次更新。</Paragraph>
```

## Keyboard

使用子内容或 `text` 标注按键组合。

```mdx
<Keyboard>⌘ K</Keyboard>
```

## Spoiler

悬停或聚焦时显示剧透内容，`style` 默认 `block`。隐藏组件只改变显示，不保护隐私。

```mdx
<Spoiler>输出目录是 dist</Spoiler>
```

## 在文章里查看效果

在提示框中应能看到加粗的命令，正文里的按键应有独立的键帽样式。将 `Note` 的 `type` 从 `info` 改为 `warning`，再观察提示框的变化。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
