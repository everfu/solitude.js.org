---
title: "托管平台"
description: "发布到托管平台或静态服务器。"
---

# 托管平台

## Netlify / Vercel

导入站点仓库，设置 Hugo 版本为 **0.164.0+**，构建命令为 `hugo --gc --minify`，输出目录为 `public`。Git submodule 安装应确保构建环境拉取主题。无需 Node.js 构建流水线。

上游 Vercel 配置为主题演示站指定 Hugo 0.165.0，从 `exampleSite` 构建并发布 `exampleSite/public`。个人博客使用上面的根目录命令；可将 `HUGO_VERSION` 固定为本地验证过的版本。

## GitHub Pages

在自己的站点仓库设置发布地址，在 Settings → Pages 选择 GitHub Actions，创建 `.github/workflows/deploy.yml`：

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
      - uses: peaceiris/actions-hugo@v3
        with:
          hugo-version: 0.164.0
      - uses: actions/configure-pages@v5
      - run: hugo --gc --minify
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

使用项目仓库的 Pages 地址时，将博客的 `baseURL` 设为 `https://用户名.github.io/仓库名/`。绑定自定义域名后，更新 DNS、Pages 域名和 `baseURL`，然后重新构建。

## 静态服务器

上传 `public/` 内容，目录请求应解析到 `index.html`。保持旧文章路径，未知地址返回 HTTP 404；需要 HTTP 301 时配置服务器跳转。

## 用文章地址验证部署

从正式首页打开刚发布的文章。若本地能看而线上找不到，先在本地运行同一条生产构建命令，检查 `public/` 中有没有对应的 HTML。产物里也没有时，检查文章的 `draft` 和发布时间；产物里有时，再核对托管平台上传的目录。

## 相关文档

[构建与地址](/cn/docs/hugo/deployment/build)

上游依据 · [vercel.json](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/vercel.json) · [.github/workflows/hugo.yml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/.github/workflows/hugo.yml)
