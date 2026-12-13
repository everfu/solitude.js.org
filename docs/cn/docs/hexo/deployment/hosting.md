---
title: "托管平台"
description: "发布到托管平台或静态服务器。"
---

# 托管平台

上游主题仓库的 release 工作流执行 `semantic-release`，用于发布主题 npm 包。部署自己的博客时，托管平台需要检出博客源码、安装依赖并上传生成的 `public/`。[主题发布工作流](https://github.com/everfu/hexo-theme-solitude/blob/982b29d26bf7f7f2636263de62b757e299f3806f/.github/workflows/release.yml) · [Hexo 部署指南](https://hexo.io/docs/github-pages)

## 准备博客仓库

提交 `source/`、`scaffolds/`、两份配置（如有主题覆盖文件）、`package.json` 和锁文件。npm 安装的主题由锁文件还原。若使用 Git 安装，应把主题文件纳入博客源码，或把 `themes/solitude` 登记为 Git 子模块并提交 `.gitmodules` 和子模块指针。仅在本机 clone 的主题目录可能不会随博客检出。

## Netlify / Vercel

导入博客仓库，使用满足主题和插件要求的 Node.js 版本，安装依赖后运行 `npx hexo clean && npx hexo generate`，输出目录为 `public`。构建根目录选博客的 `package.json` 所在目录。部署结束后访问平台给出的预览地址，打开文章并刷新，确认深层链接可以直接访问。

## GitHub Pages

示例使用 `main` 分支和 Node.js 22；如博客默认分支或 Node.js 版本不同，请同步调整。按[构建与地址](./build)设置发布路径，在 Settings → Pages 选择 GitHub Actions，创建 `.github/workflows/deploy.yml`：

```yaml [.github/workflows/deploy.yml]
name: Deploy
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: recursive
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - uses: actions/configure-pages@v5
      - run: npx hexo clean && npx hexo generate
      - run: test -s public/index.html && test -s public/css/index.css
      - uses: actions/upload-pages-artifact@v3
        with:
          path: public
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Hexo 示例使用 npm 锁文件；使用其他包管理器时采用自己的安装方式。自定义域名需配置 DNS。

## 静态服务器

上传 `public/` 内容，目录请求应解析到 `index.html`。保持旧文章路径，未知地址返回 HTTP 404；需要 HTTP 301 时配置服务器跳转。

## 用文章地址验证部署

先在平台预览域名打开首页，再从首页进入一篇文章并复制地址。把这个地址粘贴到新标签页刷新；文章与样式都应正常加载。如果只有 HTML，先检查部署产物里的 `css/index.css` 是否为空，再检查资源地址是否含博客的子目录。

## 相关文档

[构建与地址](/cn/docs/hexo/deployment/build)
