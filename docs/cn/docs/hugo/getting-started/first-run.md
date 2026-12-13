---
title: "首次运行"
description: "创建第一篇文章、本地预览并完成生产构建。"
---

# 首次运行

在新站里写一篇草稿，可以同时试到文章列表、分类、标签和草稿预览。先完成[主题安装](./installation)，再在自己的博客仓库里操作。

## 在自己的博客里预览

在包含 `hugo.yaml` 的博客根目录运行：

```sh
hugo new content posts/hello-solitude.md
```

打开生成的 `content/posts/hello-solitude.md`，将整个文件替换为下面的内容。首尾的 `---` 标记 YAML 元数据，第二行分隔线后是正文。

```markdown
---
title: 你好，Solitude
date: 2026-01-01T09:00:00+08:00
slug: hello-solitude
description: 记录博客的第一次发布。
tags: [Hugo]
categories: [建站]
draft: true
---

今天搭好了博客。下一篇会记录我的主题设置。
```

运行 `hugo server -D`，打开终端显示的地址（通常是 `http://localhost:1313/`）。从首页点进文章，检查标题与正文；修改正文并保存，浏览器会刷新。点击文章的「Hugo」标签，应能回到包含这篇文章的标签列表。

## 让草稿出现在生产站点

`-D` 会把草稿包含在预览中。按 Ctrl+C 停止服务，把文章开头的 `draft` 改为 `false`，再运行 `hugo server`。此时从首页仍能进入文章，才适合执行[生产构建](../deployment/build)。如果去掉 `-D` 后文章消失，先检查是否保存了文件，以及 `date` 是否晚于当前时间。

## 单独运行官方示例

想先查看带菜单、特色页和短代码的完整站点，可在博客目录之外运行：

```sh
git clone https://github.com/everfu/hugo-solitude.git solitude
cd solitude
git checkout 19ea1541811a353129d1466e233c4897be4b68d1
hugo server --source exampleSite --themesDir ../.. --theme solitude
```

这里的内容根目录是 `exampleSite/`，`--theme solitude` 对应克隆时指定的目录名。打开 `/p/shortcode-showcase.html` 查看示例文章。回到自己的站点后，继续[设置站点与文章地址](../configuration/site)。

上游依据 · [README.md](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/README.md) · [exampleSite/content/posts/shortcodes.md](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/posts/shortcodes.md)
