---
title: "构建与地址"
description: "生成静态网站并配置发布地址。"
---

# 构建与地址

以把博客发布到 `https://example.github.io/blog/` 为例。先告诉 Hexo 这个前缀，再生成站点，否则首页可能能打开，文章里的样式却指向了域名根目录。

## 先确定发布路径

如果博客发布到域名根目录，在博客的 `_config.yml` 设置生产域名和 `root: /`。如果地址带仓库名，例如 `https://example.github.io/blog/`，把子目录同时写入 `url` 和 `root`。[Hexo 地址配置](https://hexo.io/docs/configuration#URL)

```yaml [_config.yml]
url: https://example.github.io/blog
root: /blog/
```

## 从干净的依赖生成站点

在包含博客 `package.json`、`package-lock.json` 和 `_config.yml` 的目录运行以下命令。首次配置博客时先用 `npm install` 生成锁文件，随后提交锁文件，使托管平台安装相同的版本。

```sh
npm ci
npx hexo clean
npx hexo generate
```

默认产物在 `public/`，其中应有首页 `index.html`、归档和每篇文章的 HTML。检查构建日志中有无 `Asset render failed`，并确认 `public/css/index.css` 大小大于零。Hexo 在个别资源编译失败时仍可能输出 HTML。若遇到 Stylus 的 `opacity` 报错，见[安装时的样式配置](../getting-started/installation#启用主题)。若已启用本地搜索，也要确认索引文件已生成。[Hexo 生成命令](https://hexo.io/docs/commands#generate)

## 发布前检查

运行 `npx hexo server --static`，用浏览器打开终端输出的本地地址，检查首页、文章和导航链接。部署到子目录时，特别检查样式、图片和手写菜单指向的路径。发现站点前缀错误时，修正配置并重新生成。

确认无误后，把 `public/` 交给[托管平台](./hosting)。
