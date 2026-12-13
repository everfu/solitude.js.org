---
title: "图表与展示"
description: "在文章里展示图表、流程图与任务状态。"
---

# 图表与展示

假设你想在月记里比较三类文章的数量。先在根目录 `site.config.ts` 打开 `theme.chart`，然后在 `src/content/posts/` 的 `.mdx` 正文里粘贴下面的 `ChartJS` 示例。图表的数据可以直接写在文章里。

## ChartJS

`config` 接收 Chart.js 配置对象，`code` 接收 JSON 字符串；可选 `id`、`description`、百分比 `width`、`layout`。需要 `theme.chart`。

```mdx
<ChartJS config={{type:"bar",data:{labels:["Posts","Notes","Projects"],datasets:[{label:"Content",data:[12,8,4]}]}}} description="本月的内容分类" />
```

## Mermaid

`code` 接收 Mermaid 文本，需要 `theme.mermaid` 与对应浏览器脚本。

```mdx
<Mermaid code={"graph LR\nA[Content] --> B[Astro] --> C[HTML]"} />
```

## Score

`score` 接收 ABC 乐谱文本，`params` 接收 ABCJS 渲染选项对象。

```mdx
<Score score={"X:1\nT:Simple tune\nM:4/4\nL:1/4\nK:C\nC D E F | G A B c |"} />
```

## Typeit

文字动画使用子内容，`speed` 默认 80，需要 `theme.typeit`。

```mdx
<Typeit speed={80}>Capture everyday life in words.</Typeit>
```

## Checkbox

显示任务状态，`checked` 默认 true，`style` 添加类名，`label` 设置可访问名称。它是禁用的展示控件。

```mdx
<Checkbox checked={true}>本地预览通过</Checkbox>
```

## Radio

显示选择状态，`checked` 默认 true，`style` 添加类名，`label` 设置可访问名称。它是禁用的展示控件。

```mdx
<Radio checked={false}>准备发布</Radio>
```

## 在文章里查看效果

预览文章时，柱状图应有三组数据，值分别为 12、8 和 4。把第一项改为 6 并刷新，第一根柱子应变矮。如果连图表都没有，先核对 `theme.chart`，再查看浏览器是否成功加载图表脚本。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
