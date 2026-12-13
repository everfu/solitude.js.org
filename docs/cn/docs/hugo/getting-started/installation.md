---
title: "安装 Hugo 主题"
description: "将 Solitude 安装为 Hugo 主题，并启用主题需要的输出格式。"
---

# 安装 Hugo 主题

Solitude 由 Hugo 在构建时生成静态页面。下面从一个博客仓库开始，把主题放到 `themes/solitude/`，再让 Hugo 生成首页和本地搜索用的索引。如果只是想先浏览带内容的示例，可以直接[运行示例站](./first-run#单独运行官方示例)。

## 在线体验

安装前可先打开 [Hugo 演示博客](https://hugo-solitude.efu.me/)，从首页进入一篇文章，查看这套主题的阅读界面。

## 安装

### 前置条件 {#准备站点}

安装 Git 和 Hugo **0.164.0+**，运行 `git --version` 和 `hugo version` 确认终端能找到它们。主题的样式和脚本随 Hugo 构建，无需安装 npm 依赖。[Hugo 安装说明](https://gohugo.io/installation/)

### 准备博客目录

已有博客可直接进入包含站点配置文件的 Git 仓库根目录。第一次建站可使用 YAML 格式创建空站点：

```sh
hugo new site my-blog --format yaml
cd my-blog
git init
```

### 添加主题

```sh
git submodule add https://github.com/everfu/hugo-solitude.git themes/solitude
```

要复现本指南的主题版本，执行 `git -C themes/solitude checkout 19ea1541811a353129d1466e233c4897be4b68d1`。将主题指针和 `.gitmodules` 一起提交到博客仓库。在另一台电脑检出博客后，运行 `git submodule update --init --recursive` 恢复主题。

在站点自己的 `hugo.yaml` 合并下列字段；若用 TOML，则将相同字段合入已有配置。主题目录内的同名文件提供默认值。

```yaml [hugo.yaml]
baseURL: https://example.org/
title: 我的博客
defaultContentLanguage: zh-cn
locale: zh-CN
theme: solitude
outputs:
  home: [HTML, RSS, Search, Links]
```

## 文件结构

| 博客根目录中的路径 | 用途 |
| --- | --- |
| `hugo.yaml` | 博客配置 |
| `themes/solitude/` | 安装的主题 |
| `content/posts/` | 文章 Markdown |
| `static/` | 站点图片等资源 |
| `public/` | 生产构建输出 |

## 启动本地预览 {#检查主题是否已加载}

在包含 `hugo.yaml` 的目录运行：

```sh
hugo server
```

打开终端给出的地址。即使还没有文章，首页也会加载 Solitude 的导航和样式。在同一地址后加上 `/search.xml`，应该能打开 XML；其中的文章条目要等写完第一篇文章才会出现。

如果 Hugo 提示找不到主题，先看 `themes/solitude/theme.toml` 是否存在。如果首页正常而索引返回 404，检查 `outputs.home` 是否包含 `Search`。同一行中的 `Links` 负责生成友链数据。按 Ctrl+C 停止预览，然后[创建第一篇文章](./first-run)。

## 下一步

- [创建草稿并预览](./first-run)，检查文章、分类和标签。
- [设置文章地址](../configuration/site)，然后[构建发布文件](../deployment/build)。

上游依据 · [README.md](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/README.md) · [theme.toml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/theme.toml) · [hugo.yaml](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/hugo.yaml)
