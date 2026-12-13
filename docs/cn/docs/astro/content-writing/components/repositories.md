---
title: "仓库卡片"
description: "把公开仓库的信息显示在文章里。"
---

# 仓库卡片

在项目介绍的 `.mdx` 正文中插入仓库卡片，读者可以直接打开项目源码。根据仓库所在的平台选择下面的一种组件，`repo` 填写拥有者和仓库名。

## GitHub

`repo` 使用 owner/repository 格式，浏览器从公开 API 获取数据。

```mdx
<GitHub repo="withastro/astro" />
```

## GitLab

`repo` 使用 namespace/project 格式，内置服务指向 gitlab.com。

```mdx
<GitLab repo="gitlab-org/gitlab" />
```

## Gitee

`repo` 使用 owner/repository 格式，浏览器从公开 API 获取数据。

```mdx
<Gitee repo="mirrors/vue" />
```

## Gitea

`host` 或 `server` 设置服务地址，`repo` 使用 owner/repository 格式；服务必须允许浏览器请求。

```mdx
<Gitea host="https://codeberg.org" repo="forgejo/forgejo" />
```

## 在文章里查看效果

打开文章并点击卡片，核对是否进入指定项目。如果卡片缺少仓库信息，在浏览器网络面板查看对应平台的 API 请求，先核对仓库路径、公开访问权限和服务地址。

## 相关文档

[在线查看模板的组件示例](https://astro-solitude.efu.me/p/components/) · [组件索引](/cn/docs/astro/reference/components)

依据模板提交 `949b74e`。[src/content.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content.config.ts) · [src/content/posts/components.mdx](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)
