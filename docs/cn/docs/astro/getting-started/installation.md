---
title: "安装"
description: "创建独立仓库，安装依赖并本地预览。"
---

# 安装

## 环境

本指南对应模板 0.1.0（提交 `949b74e`），依赖 Astro 7.3.2。模板声明 Node.js ≥22.12.0，指定 pnpm 11.24.0。pnpm 自身要求 Node ≥22.13，首次安装可选用上游 CI 覆盖的 Node 24。使用其他提交时，先核对该版本的 `package.json` 和 `pnpm-lock.yaml`。[pnpm 11.24.0 包声明](https://registry.npmjs.org/pnpm/11.24.0)

安装 Node 后，在终端检查工具版本。如果尚未安装 pnpm，可使用随 Node 提供的 npm 安装指定版本。

```sh
node --version
npm install --global pnpm@11.24.0
pnpm --version
```

## 获取模板

点击 [Use this template](https://github.com/everfu/astro-solitude/generate) 创建自己的仓库，再克隆副本。替换 `YOUR_NAME` 和 `my-blog`：

```sh
git clone https://github.com/YOUR_NAME/my-blog.git
cd my-blog
pnpm install --frozen-lockfile
pnpm dev
```

打开终端提示的地址。创建模板仓库只会复制源码，不会自动发布网站。

依赖版本以项目锁文件为准，不要单独升级 Astro 或 MDX 后直接发布。

## 相关文档

[首次运行](/cn/docs/astro/getting-started/first-run)

依据模板提交 `949b74e`。[README.zh-CN.md](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/README.zh-CN.md) · [package.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/package.json) · [site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts)
