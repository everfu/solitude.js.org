# Solitude 文档站迁移清单

盘点基线为现站提交 `1be413e`。建议保留文章地址，调整读者看到的导航顺序。首页先选主题版本，再按「安装 → 使用 → 部署」阅读。以下是新站的目录约定和验收依据。

## 读者从哪里开始

- 首页以 Solitude 标志、简短介绍、三个版本入口为首屏。版本卡各自链接简介、演示和源码。沿用 `public/logo*.svg` 和 `public/showcase/` 中对应版本的实景图。布局取自官网的首页主按钮、功能卡与顶栏搜索。[VitePress 首页](https://vitepress.dev/)
- 顶栏提供指南版本选择、搜索、主题切换、仓库和赞助。版本首页给出「安装」「使用」「部署」三个直接入口。左栏只展示当前版本的目录，右栏取本页标题，页尾前后篇沿当前版本前进。手机折叠侧栏与页内目录，保留当前版本名。[VitePress 指南](https://vitepress.dev/guide/what-is-vitepress)
- 建议以 `docs/` 为 VitePress 源目录，中文文章写入 `docs/cn/docs/{版本}/{章节}/{文章}.md`，英文沿用 `docs/docs/{版本}/…`。三个写作步骤各维护自己的中文版本子树，共享首页、导航配置、兼容路径由站点集成步骤统一维护。
- 建议中文作为首页默认语言，保留 `/cn/` 中文入口和 `/en/` 英文入口。旧站通过 `FD_LOCALE` 和请求头选择语言。静态站保留显式语言选择；已有英文正文继续从原文章路径访问，新增内容优先中文。

## 三版指南的落点

下表各路径均相对本版文档根目录。保留原有专题深链，在主线内引用专题；编辑时以各仓库快照的配置名和示例为准。

| 版本 | 安装与首次运行 | 使用 | 构建与发布 |
| --- | --- | --- | --- |
| Hugo | `getting-started/installation`、`first-run`（同目录），从已有站点添加主题，区分主题示例站和用户站点 | `configuration/site` 解释站点参数和主题参数，`content-writing/shortcodes` 按示例文章讲解，保留从 Hexo 迁移 | `deployment/build`、`deployment/hosting` 对照示例 CI 和用户站点的发布目录 |
| Hexo | 同名安装和首次运行页，讲清 npm 安装与 Git 安装的渲染器依赖 | `configuration/site` 区分根配置和主题覆盖文件，`content-writing/tags-plugin` 连接标签示例，保留番剧页和 v4 升级 | 同名构建和托管页，以博客根目录执行生成并发布 `public/` |
| Astro | 同名安装和首次运行页，从模板创建博客，按锁文件安装 | `configuration/site`、`content-writing/front-matter` 和六篇组件专题，保留独立的 URL、资源及 Hugo 迁移说明 | 同名构建和托管页，先检查，再构建并预览 `dist/` |

### 核对过的上游依据

- **Hugo**。`theme.toml` 指定最低 Hugo 0.164.0。`exampleSite/hugo.yaml` 提供菜单、首页 HTML/RSS/Search/Links 输出和文章永久链接。示例工作流实际检查 `exampleSite/public/search.xml`、`links.json` 等文件。部署章节需区分示例的 `--source exampleSite` 和独立博客默认的 `public/`。[示例配置](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/hugo.yaml) · [构建检查](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/.github/workflows/hugo.yml)
- **Hexo**。主题包 4.0.0 声明 Node ≥18，并直接依赖 Pug、Stylus 渲染器。博客实际 Node 要求还要结合所装 Hexo 核对。主题的 `_config.yml` 含 `site.name`、`nav.menu` 示例，用户配置放在博客根目录 `_config.solitude.yml`。仓库的 release 脚本用于发主题包，部署教程应以博客生成流程为例。[包定义](https://github.com/everfu/hexo-theme-solitude/blob/982b29d26bf7f7f2636263de62b757e299f3806f/package.json) · [默认配置](https://github.com/everfu/hexo-theme-solitude/blob/982b29d26bf7f7f2636263de62b757e299f3806f/_config.yml)
- **Astro**。模板声明 Node ≥22.12.0、pnpm 11.24.0，`site.config.ts` 用 `defineSolitudeConfig` 配置域名、菜单及 `theme.aside`。用示例 `src/content/posts/components.mdx` 逐项核对组件，部署按 README 的 `pnpm build` 和 `dist/`。[包定义](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/package.json) · [模板配置](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [组件示例](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/content/posts/components.mdx)

## 原文章与侧栏

每行列出一组实际存在的 slug。中文保留 `/cn/docs/{版本}/{分组}/{slug}`，英文保留 `/docs/{版本}/{分组}/{slug}`。共 120 对文章，Hugo 37、Hexo 38、Astro 45。侧栏按入门、配置与写作、部署、特色页、集成、迁移、排错、参考排序。Hexo 的迁移菜单引用入门目录内的升级页。

### Hugo

| 分组 | 保留文章 |
| --- | --- |
| `getting-started` | `first-run`、`installation`、`introduction` |
| `configuration` | `advanced`、`appearance`、`browser-api`、`home`、`navigation`、`posts`、`seo`、`sidebar`、`site` |
| `content-writing` | `front-matter`、`shortcodes` |
| `deployment` | `build`、`hosting` |
| `features` | `about`、`brevity`、`equipment`、`gallery`、`links`、`message`、`music`、`recent-comments` |
| `integrations/comments` | `artalk`、`giscus`、`twikoo`、`valine`、`waline` |
| `integrations/search` | `algolia`、`docsearch`、`local-search` |
| `migration` | `from-hexo` |
| `faq` | `common`、`troubleshooting` |
| `reference` | `configuration`、`content` |

### Hexo

| 分组 | 保留文章 |
| --- | --- |
| `getting-started` | `first-run`、`installation`、`introduction`、`upgrade-v4` |
| `configuration` | `advanced`、`appearance`、`browser-api`、`home`、`navigation`、`posts`、`seo`、`sidebar`、`site` |
| `content-writing` | `front-matter`、`tags-plugin` |
| `deployment` | `build`、`hosting` |
| `features` | `about`、`bangumi`、`brevity`、`equipment`、`gallery`、`links`、`message`、`music`、`recent-comments` |
| `integrations/comments` | `artalk`、`giscus`、`twikoo`、`valine`、`waline` |
| `integrations/search` | `algolia`、`docsearch`、`local-search` |
| `faq` | `common`、`troubleshooting` |
| `reference` | `configuration`、`content` |

### Astro

| 分组 | 保留文章 |
| --- | --- |
| `getting-started` | `first-run`、`installation`、`introduction` |
| `configuration` | `advanced`、`appearance`、`browser-api`、`home`、`navigation`、`posts`、`seo`、`sidebar`、`site` |
| `content-writing` | `front-matter`、`media`、`urls` |
| `content-writing/components` | `charts`、`disclosure`、`links`、`media`、`repositories`、`text` |
| `deployment` | `build`、`hosting` |
| `features` | `about`、`brevity`、`equipment`、`gallery`、`links`、`message`、`music`、`recent-comments` |
| `integrations/comments` | `artalk`、`giscus`、`twikoo`、`valine`、`waline` |
| `integrations/search` | `algolia`、`docsearch`、`local-search` |
| `migration` | `from-hugo`、`updates` |
| `faq` | `common`、`troubleshooting` |
| `reference` | `components`、`configuration` |

## 历史链接

1. 保留 `/docs`、`/cn/docs` 到相应语言 Astro 简介的入口。三个版本根路径各自进入 `getting-started/introduction`。旧显式 `/en/docs/…` 指向对应英文页。
2. 无版本的 `/docs/{slug}` 和 `/cn/docs/{slug}` 按上表 **Hexo 全部 38 篇** 映射到同语言的 Hexo 文章。例：`/cn/docs/configuration/site` → `/cn/docs/hexo/configuration/site`。
3. 更早的独立路径按下表迁移。左列同时接受原路径和加 `/cn` 的路径，右列相对于同语言的 Hexo 文档根。保留大小写和历史拼写，并接受上游默认配置中五个全小写评论服务链接。

| 旧路径 | Hexo 目标 |
| --- | --- |
| `/getting-started/introduction` | `getting-started/introduction` |
| `/getting-started/installation` | `getting-started/installation` |
| `/configuration/basic-useage` | `configuration/site` |
| `/configuration/advance-config` | `configuration/advanced` |
| `/configuration/global/front-matter` | `content-writing/front-matter` |
| `/configuration/global/tags-plugin` | `content-writing/tags-plugin` |
| `/configuration/fetures-page/music` | `features/music` |
| `/configuration/fetures-page/brevity` | `features/brevity` |
| `/configuration/fetures-page/about` | `features/about` |
| `/configuration/fetures-page/friendshiplink` | `features/links` |
| `/configuration/fetures-page/equipment` | `features/equipment` |
| `/configuration/fetures-page/message` | `features/message` |
| `/configuration/fetures-page/recentcomment` | `features/recent-comments` |
| `/configuration/fetures-page/bangumi` | `features/bangumi` |
| `/configuration/fetures-page/gallery` | `features/gallery` |
| `/configuration/comment/Twikoo`、`/configuration/comment/twikoo` | `integrations/comments/twikoo` |
| `/configuration/comment/Waline`、`/configuration/comment/waline` | `integrations/comments/waline` |
| `/configuration/comment/Valine`、`/configuration/comment/valine` | `integrations/comments/valine` |
| `/configuration/comment/Artalk`、`/configuration/comment/artalk` | `integrations/comments/artalk` |
| `/configuration/comment/Giscus`、`/configuration/comment/giscus` | `integrations/comments/giscus` |
| `/configuration/search/Localsearch` | `integrations/search/local-search` |
| `/configuration/search/Algolia` | `integrations/search/algolia` |
| `/configuration/search/DocSearch` | `integrations/search/docsearch` |
| `/faq/common` | `faq/common` |
| `/faq/extend` | `faq/troubleshooting` |

兼容规则由构建生成静态别名页或托管平台永久跳转。直接落到最终文章并保留查询和锚点。上线前从原文内部链接收集显式片段，标题变更时为被引用标题保留旧 ID。首页至少保留 `#start`、`#showcase`、`#sponsors` 三处入口。

## 常用入口与静态资源

| 入口 | 迁移处理 |
| --- | --- |
| 各版演示 | 保留 [Hugo 演示](https://hugo-solitude.efu.me)、[Hexo 演示](https://solitude-demo.efu.me)、[Astro 演示](https://astro-solitude.efu.me/)。展示区现有文章路径依次为 `/p/shortcode-showcase.html`、`/p/f86654a0.html`、`/p/getting-started/`，发布前点验。 |
| 源码与更新 | 版本页提供对应的上游仓库和 `/releases`，编辑此页指向文档站仓库中的新 Markdown 文件。 |
| 赞助 | 页脚保留 [爱发电](https://afdian.com/a/everfu)、[GitHub Sponsors](https://github.com/sponsors/everfu)、[Ko-fi](https://ko-fi.com/everfu)。 |
| 正文素材 | 原路径保留 `/base-useage/` 截图、`/ProjectIcon/` 集成图标和 favicon。将正文中的 Tabs、Callout、Cards 改成 VitePress 代码组、提示框和普通链接。主题示例中的 MDX/短代码保持围栏代码，避免被 Vue 执行。 |
| 搜索与机器阅读 | 文档搜索改用 VitePress 本地索引。建议静态生成 `/llms.txt`、`/llms-full.txt`、旧文章 `.md` 和 `/llms.mdx/…/content.md`，同时维护 sitemap、robots 与分享图。现站 `/api/chat`、`/api/search` 是服务端接口；若不继续部署后端，移除旧首页相应调用和宣传。 |

## 集成时如何验收

1. 对照上表枚举双语 240 个正文路径、76 个无版本别名、50 个历史路径及 10 个小写评论别名。检查最终文章标题、语言、版本和返回状态，未知路径仍应显示 404。
2. 清洁安装后运行文档站预览和生产构建，再以实际发布目录启动静态预览。将 Netlify 原有的 `.next` 发布目录改成 VitePress 的构建目录。抽查截图、搜索结果和正文锚点。
3. 桌面与窄屏分别从首页进入三版安装页，经过配置或写作进入部署页。窄屏点验菜单开合、版本切换、本页目录及宽代码块横向滚动，记录实际视口和 URL。
