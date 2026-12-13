# Solitude Docs

Solitude 博客主题的 VitePress 双语文档站。中文首页位于 `/cn/`，英文首页位于 `/en/`。

| 版本 | 中文指南 | 主题仓库 |
| --- | --- | --- |
| Astro | [从模板开始](docs/cn/docs/astro/getting-started/introduction.md) | [astro-solitude](https://github.com/everfu/astro-solitude) |
| Hugo | [安装 Hugo 主题](docs/cn/docs/hugo/getting-started/introduction.md) | [hugo-solitude](https://github.com/everfu/hugo-solitude) |
| Hexo | [接入 Hexo 博客](docs/cn/docs/hexo/getting-started/introduction.md) | [hexo-theme-solitude](https://github.com/everfu/hexo-theme-solitude) |

## 本地开发

使用 Node.js 22.12+ 与 pnpm。安装依赖后启动开发服务器，打开终端显示的地址。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm build
pnpm docs:check
pnpm preview
```

## Netlify 部署

使用仓库根目录的 [netlify.toml](netlify.toml)。Netlify 在 Node.js 22 下执行 `pnpm build && pnpm docs:check`，检查通过后发布 `docs/.vitepress/dist`。更换域名时设置 `SITE_URL`，供站点地图和 Markdown 索引使用。

从 Next.js 迁移时，确保生产分支已包含 VitePress 项目，移除后台手动添加的 Next.js 插件和旧的 `.next` 发布目录。保留构建生成的 `_redirects` 和 `404.html`，避免添加将所有路径重写到首页的规则。

安装 Netlify CLI 后，可运行 `netlify dev` 预览，或用 `netlify build --offline` 在本地检查生产构建。

## 维护文档

公共指南位于 `docs/cn/guide` 和 `docs/en/guide`。三版中文正文放在 `docs/cn/docs`，英文正文放在 `docs/docs`。在 `docs/.vitepress/groups.json` 中维护阅读顺序，在 `docs/public` 中存放图片。构建会生成双语搜索索引、历史地址跳转、原始 Markdown 和 `llms.txt`、`llms-full.txt`。历史链接清单见 [MIGRATION.md](MIGRATION.md)。

本站采用 [GPL-3.0](LICENSE)。
