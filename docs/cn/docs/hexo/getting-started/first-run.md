---
title: "首次运行"
description: "生成 Solitude 4 站点并检查模块是否正确加载。"
---

# 首次运行与本地预览

安装完主题后，写一篇有标签的文章，再从首页和归档各打开一次。这样既能看到 Solitude 的文章样式，也能确认 Hexo 已把新文章编入站点。

## 创建一篇预览文章

在包含博客 `_config.yml` 的目录运行：

```sh
npx hexo new post first-note
```

打开终端打印的 Markdown 文件，通常是 `source/_posts/first-note.md`。保留生成的 `date`，把 `title` 改为「山间散步」，在 Front Matter 中填入 `tags: [日记]`。在第二条 `---` 后写下正文：

```markdown
## 从哪里出发

从山脚的小径出发，沿途记录第一次看见的植物。
```

## 生成并打开博客

```sh
npx hexo clean
npx hexo generate
npx hexo server
```

打开终端给出的地址，默认是 `http://localhost:4000/`。从首页点进「山间散步」，应该看到「从哪里出发」和刚写的正文。再打开 `/archives/`，点击同一标题，两次应进入同一篇文章。只看到文字而没有主题样式时，先检查[安装页的 Stylus 配置](./installation#启用主题)。

## 验证一次修改

在原文末尾加上「下次准备带上相机。」，保存后刷新文章页。改动正文可以保持服务运行；改动根配置或安装插件后，用 Ctrl+C 停止并重新启动服务。

如果端口已被占用，改用 `npx hexo server -p 4001`。如果 Hexo 找不到 `server` 命令，在博客根目录安装 `hexo-server`，再启动预览。[Hexo 命令行](https://hexo.io/docs/commands)

接下来可[设置站点和导航](../configuration/site)，或为这篇文章添加[标签页与折叠内容](../content-writing/tags-plugin)。
