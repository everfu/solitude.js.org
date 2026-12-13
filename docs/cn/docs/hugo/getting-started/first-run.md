---
title: "首次运行"
description: "创建第一篇文章、本地预览并完成生产构建。"
---

# 首次运行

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

运行 `hugo server -D`，打开终端显示的地址（通常是 `http://localhost:1313/`）。从首页点进文章，检查标题与正文；修改正文并保存，浏览器会刷新。准备发布时将 `draft` 改为 `false`。按 Ctrl+C 停止预览。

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
