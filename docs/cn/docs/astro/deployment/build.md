---
title: "构建与地址"
description: "生成静态文件，配置域名与子目录。"
---

# 构建与地址

先在生产预览里读一篇文章，再把同一份文件交给托管平台。这样能在发布前发现草稿、域名或子路径配置的问题。

在博客仓库根目录执行以下命令。先按锁文件安装依赖，运行 Astro 类型检查，再生成静态文件并启动本地生产预览。

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm preview
```

访问 `pnpm preview` 输出的地址。保留示例内容时，依次打开 `/p/getting-started/` 和带扩展名的 `/p/legacy.html`，检查封面是否加载，再从搜索框查找第一篇文章。直接打开 `/index.xml` 和 `/sitemap.xml`，核对其中的域名。若已设置 `base`，预览地址要带上子目录。

确认生成了 `dist/index.html` 和 `dist/404.html` 后，把整个 `dist/` 的内容发布到静态托管平台。

## 地址

| 发布地址 | `site` | `base` |
| --- | --- | --- |
| `https://example.com/` | `https://example.com` | `/` |
| `https://user.github.io/blog/` | `https://user.github.io` | `/blog/` |

地址只在 `site.config.ts` 中维护，修改后重新构建。模板的检查工作流不会自动部署网站。

## 相关文档

[托管平台](/cn/docs/astro/deployment/hosting)

依据模板提交 `949b74e`。[README.zh-CN.md](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/README.zh-CN.md) · [.github/workflows/check.yml](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/.github/workflows/check.yml) · [astro.config.mjs](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/astro.config.mjs)
