---
title: "Shortcodes"
description: "使用 Solitude 随附的 Hugo 原生 Shortcodes。"
---

# Shortcodes

写一篇安装笔记时，可以把环境要求放在提示框里，把较长的命令收进折叠面板，再用标签页并排提供两种做法。下面三个例子都可以粘贴到 `content/posts/hello-solitude.md` 的正文里，保存后用 `hugo server -D` 预览。

## 语法

先试一个带正文的 `note`。开始标签给出组件名与参数，结束标签由斜线加同一个名称组成。两者之间可以写 Markdown。

```markdown
{{< note type="info" style="flat" >}}
先运行 **hugo version**，确认版本至少为 0.164.0。
{{< /note >}}
```

打开文章，应看到一块提示区域，命令名称以粗体显示。`type` 决定提示类别，可试着把 `info` 改成 `warning`，观察图标和配色的变化。`style` 可以省略，默认使用 `flat`。

## 在草稿里试用折叠块

安装命令只在第一次操作时需要看，可以用 `fold` 收起来。读者会先看到标题「检查工具版本」，点击后才看到里面的列表。

```markdown
{{< fold title="检查工具版本" >}}
- Git：运行 `git --version`。
- Hugo：运行 `hugo version`。
{{< /fold >}}
```

| 参数 | 何时填写 | 显示效果 |
| --- | --- | --- |
| `title` | 给读者说明展开后会看到什么 | 收起时仍然显示这一行 |
| `open=true` | 希望正文一开始就可见 | 初次打开文章时面板已展开 |

## 把预览与发布分成两个标签

`tabs` 包住整组内容，每个 `tab` 对应一个可以点击的标题。同一页放多组时，分别取不同的 `id`。

```markdown
{{< tabs id="blog-commands" >}}
{{< tab title="预览草稿" >}}
在站点根目录运行 `hugo server -D`。
{{< /tab >}}
{{< tab title="生成站点" >}}
运行 `hugo --minify`，生成的文件位于 `public/`。
{{< /tab >}}
{{< /tabs >}}
```

初次打开会显示第一条命令。点击「生成站点」，应在同一位置看到第二条命令。还想给这篇笔记添加图片、链接按钮或时间线，可以在主题演示中逐项对照写法与效果。[短代码效果页](https://hugo-solitude.efu.me/p/shortcode-showcase.html)

## 使用规则

如果构建停在这篇文章，先核对报错行附近的结束标签、嵌套顺序和名称大小写。链接按钮等单独使用的组件可以直接传参数：

```markdown
{{< button url="https://gohugo.io/" text="Hugo 文档" icon="fas fa-link" >}}
```

从 Hexo 搬来的文章需要把标签替换为 Hugo shortcode。图表或动态文字还要在主题配置中开启对应的 `mermaid`、`chart` 或 `typeit`。[内容参考](../reference/content) · [示例文章源码](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/posts/shortcodes.md)
