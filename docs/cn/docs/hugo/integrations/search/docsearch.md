---
title: "DocSearch"
description: "配置 Algolia DocSearch 界面。"
---

# DocSearch

用 DocSearch 搜索一个章节，需要爬虫先抓取公开文章并写入索引。准备一篇带二级标题的已发布文章，在目标索引中确认它的地址，再接入博客。主题端的设置放在博客根目录的 `hugo.yaml`。

当站点已经由 Algolia DocSearch 索引抓取时，可启用 DocSearch。

```yaml [hugo.yaml]
params:
  solitude:
    search:
      enable: true
      type: docsearch
      docsearch:
        appId: YOUR_APP_ID
        apiKey: YOUR_SEARCH_ONLY_KEY
        indexName: docs
        placeholder: 搜索文档
        option: {}
```

爬虫独立于 Hugo 管理；搜索密钥只授予查询权限，并确认索引中的生产 URL 正确。

## 验证搜索结果

搜索已抓取的标题，点击结果后核对域名和文章路径；记录带有锚点时，还应跳到相应章节。新文章没有结果时，先在索引中找该 URL，检查最近一次抓取是否已包含它。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
