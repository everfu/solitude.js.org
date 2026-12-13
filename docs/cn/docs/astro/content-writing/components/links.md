---
title: "链接与集合"
description: "在文章里插入导航、友链与时间线。"
---

# 链接与集合

在文章末尾给读者一个继续阅读的入口：只需要一个可点击的动作时用 `Button`，希望先解释目的地时用 `Link`。下面的组件写在 `src/content/posts/` 内的 `.mdx` 正文中。

## Button

按钮链接使用 `url`、`text` 和可选的 Iconify 图标名 `icon`，`option` 添加样式类。

```mdx
<Button url="/archives/" text="浏览归档" icon="lucide:book-open" />
```

## Link

链接摘要使用 `url` 或 `link`、`title`、`desc` 或 `subtitle`。

```mdx
<Link title="Astro" desc="Astro 官方文档与项目入口" url="https://astro.build/" />
```

## Card

卡片使用 `title` 或 `name`、`desc`、`cover` 或 `bg`、`url`；可选 `tag`、`star`、`icon`、`width`、`height`。

```mdx
<Card title="Project card" desc="A space to introduce your project." cover="/img/demo/cover-getting-started-v2.webp" url="/about/" tag="Theme" star={5} />
```

## Flink

`groups` 接收友链分组，含 `class_name`、`class_desc`、`link_list`；条目字段与友链数据一致。

```mdx
<Flink groups={[{class_name:"Official resources",link_list:[{name:"Astro",link:"https://astro.build/",avatar:"/img/logo.png",descr:"Static site framework"}]}]} />
```

## Series

`name` 指定系列，省略时尝试使用当前文章的第一个系列；文章从旧到新排列。

```mdx
<Series name="Theme essentials" />
```

## Timeline

用 `title`、`color` 和 `Timenode` 子内容创建时间线。

```mdx
<Timeline title="A theme journey" color="blue">
<Timenode time="第一步" title="创建博客">复制主题模板。</Timenode>
<Timenode time="第二步" title="写第一篇文章">在本地预览文章。</Timenode>
</Timeline>
```

## Timenode

时间线条目使用 `time`、`title` 和子内容，放在 `Timeline` 内。

```mdx
<Timeline><Timenode time="Now" title="Keep creating">Keep the moments worth sharing.</Timenode></Timeline>
```

## 在文章里查看效果

点击示例中的「浏览归档」，应进入本站归档页；链接摘要应显示标题与说明。时间线按 `Timenode` 的书写顺序显示，两条记录各有自己的标题。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
