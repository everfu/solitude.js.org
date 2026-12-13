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

Netlify 执行 `pnpm build`，发布 `docs/.vitepress/dist`。更换域名时设置 `SITE_URL`，供站点地图和 Markdown 索引使用。

## 维护文档

公共指南位于 `docs/cn/guide` 和 `docs/en/guide`。三版中文正文放在 `docs/cn/docs`，英文正文放在 `docs/docs`。在 `docs/.vitepress/groups.json` 中维护阅读顺序，在 `docs/public` 中存放图片。构建会生成双语搜索索引、历史地址跳转、原始 Markdown 和 `llms.txt`、`llms-full.txt`。历史链接清单见 [MIGRATION.md](MIGRATION.md)。

本站采用 [GPL-3.0](LICENSE)。
