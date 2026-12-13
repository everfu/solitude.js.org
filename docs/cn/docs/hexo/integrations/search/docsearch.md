---
title: "DocSearch 搜索"
description: "在 Solitude 4 中配置现有 Algolia DocSearch 索引。"
---

# DocSearch 搜索

用 DocSearch 搜索一个章节，需要爬虫先抓取公开文章并写入索引。准备一篇带二级标题的已发布文章，在目标索引中确认它的地址，再接入博客。主题端的设置放在主题覆盖文件 `_config.solitude.yml`。

DocSearch 需要已获批准或自托管的爬虫，并且索引已经存在。`_config.solitude.yml` 中只填写公开搜索凭据：

```yaml [_config.solitude.yml]
search:
  enable: true
  type: docsearch
  docsearch:
    appId: your-app-id
    apiKey: your-search-only-key
    indexName: your-index-name
    option:
      insights: true
```

Solitude 会把 `option` 传给 DocSearch 客户端。爬虫凭据不能进入生成站点；部署后检查 DocSearch 样式、脚本、弹窗和结果链接。

## 验证搜索结果

搜索已抓取的标题，点击结果后核对域名和文章路径；记录带有锚点时，还应跳到相应章节。新文章没有结果时，先在索引中找该 URL，检查最近一次抓取是否已包含它。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
