---
title: "安装 Solitude 4"
description: "安装 Solitude 4，并准备博客根目录中的主题配置。"
---

# 安装 Solitude 4

先准备一个能运行的 Hexo 博客，再在它的根目录安装主题。整个过程会用到两个文件：`_config.yml` 告诉 Hexo 加载哪个主题，`_config.solitude.yml` 存放你对主题默认值的修改。

## 在线体验

安装前可先打开 [Hexo 演示博客](https://solitude-demo.efu.me/)，从首页进入一篇文章，查看这套主题的阅读界面。

## 安装

### 前置条件

以下命令以 npm 和 Solitude **4.0.0** 为例。主题启动检查要求 Hexo 7 或更高，主题包要求 Node.js 18 或更高。使用 Hexo 8 时请准备 Node.js **20.19.0 或更高**。在已有博客中可用 `node -v` 和 `npm ls hexo` 核对。[主题包依赖](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/package.json) · [Hexo 版本检查](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/scripts/event/init.js) · [Hexo 环境要求](https://hexo.io/docs/)

### 准备博客目录

新建博客时，在准备存放项目的目录执行以下命令。已有博客可直接进入包含 `package.json` 和 Hexo `_config.yml` 的目录。

```sh
npx --package hexo-cli hexo init my-blog
cd my-blog
npm install
```

## 选择一种安装方式

<span id="从-npm-安装">npm 安装</span>会随主题包带上渲染器。需要直接编辑主题源码时，选择 <span id="从-git-安装">Git 安装</span>标签页，并把两个渲染器装到博客项目中。两种方式任选其一。

::: code-group

```sh [npm]
npm install hexo-theme-solitude@4.0.0
```

```sh [Git]
git clone --depth 1 --branch v4.0.0 https://github.com/everfu/hexo-theme-solitude.git themes/solitude
npm install hexo-renderer-pug@3 hexo-renderer-stylus@3
```

:::

## 启用主题

在博客根目录的 `_config.yml` 找到原有的 `theme`，将值改为 `solitude`。

```yaml [_config.yml]
theme: solitude
```

在博客根目录创建主题覆盖文件 `_config.solitude.yml`。本文使用的 Solitude 4.0.0 配合 `hexo-renderer-stylus@3.0.1` 和 `nib@1.2.0` 时，默认的 CSS 前缀处理会在编译 `var(--about-glow-opacity, 0)` 时报错，导致主样式为空。用以下顶层设置关闭该处理后再启动预览。[主题样式入口](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/source/css/index.styl)

```yaml [_config.solitude.yml]
css_prefix: false
```

后续定制的站点标记和导航也写入此文件。npm 安装的默认值在 `node_modules/hexo-theme-solitude/_config.yml`，Git 安装的在 `themes/solitude/_config.yml`。[上游安装说明](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/README.md) · [Hexo 主题覆盖配置](https://hexo.io/docs/configuration#Alternate-Theme-Config)

## 文件结构

| 博客根目录中的路径 | 用途 |
| --- | --- |
| `_config.yml` | Hexo 的站点设置 |
| `_config.solitude.yml` | Solitude 主题覆盖配置 |
| `source/_posts/` | 文章 Markdown |
| `public/` | 生产构建输出 |

## 启动本地预览

在包含 `_config.yml` 的博客目录运行：

```sh
npx hexo server
```

打开终端显示的地址，默认是 `http://localhost:4000/`。检查首页是否显示了 Solitude 的导航与文章列表。

## 下一步

- [写第一篇文章并检查归档](./first-run)。
- 已有 3.x 博客可按[升级清单](./upgrade-v4)合并配置。
- [构建博客并检查样式文件](../deployment/build)，然后选择[托管平台](../deployment/hosting)。
