---
title: "DocSearch"
description: "连接外部搜索索引。"
---

# DocSearch

用 DocSearch 搜索一个章节，需要爬虫先抓取公开文章并写入索引。准备一篇带二级标题的已发布文章，在目标索引中确认它的地址，再接入博客。主题端的设置放在博客根目录的 `site.config.ts`。

准备服务的应用 ID、索引名和公开搜索密钥：

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: { search: {
    enable: true, type: 'docsearch',
    docsearch: { appId: 'YOUR_APP_ID', apiKey: 'YOUR_SEARCH_ONLY_KEY', indexName: 'blog' },
  } },
});
```

先申请 DocSearch 并配置爬虫索引，结果使用 DocSearch 的数据结构。

主题提供搜索界面，不负责创建或同步索引。仅使用公开搜索密钥；检查空结果、失败提示与生产域名。

## 验证搜索结果

搜索已抓取的标题，点击结果后核对域名和文章路径；记录带有锚点时，还应跳到相应章节。新文章没有结果时，先在索引中找该 URL，检查最近一次抓取是否已包含它。

## 相关文档

[本地搜索](/cn/docs/astro/integrations/search/local-search)

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
