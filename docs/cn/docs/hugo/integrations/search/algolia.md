---
title: "Algolia"
description: "将 Solitude 搜索连接到 Algolia 索引。"
---

# Algolia

先选一篇已经上线的文章，在 Algolia 后台的目标索引中用标题找到它。接下来用这条记录检查博客的搜索结果。主题端的设置放在博客根目录的 `hugo.yaml`。

先在主题之外创建并填充索引，再只公开浏览器可用的搜索凭据。

```yaml [hugo.yaml]
params:
  solitude:
    search:
      enable: true
      type: algolia
      algolia:
        appId: YOUR_APP_ID
        apiKey: YOUR_SEARCH_ONLY_KEY
        indexName: posts
        hits:
          per_page: 6
```

不要发布 Algolia Admin Key。索引 URL 必须与部署站点的 `baseURL` 一致。

## 验证搜索结果

在博客搜索框中输入刚才的标题，打开结果后应落到同一篇线上文章。后台也找不到时，先检查数据是否上传；后台能找到而博客没有结果时，核对 Application ID、索引名和搜索密钥的索引权限。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
