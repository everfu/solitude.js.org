---
title: "Algolia 搜索"
description: "将 Solitude 4 搜索界面连接到 Hexo Algolia 索引。"
---

# Algolia 搜索

先选一篇已经上线的文章，在 Algolia 后台的目标索引中用标题找到它。接下来用这条记录检查博客的搜索结果。主题端的设置放在主题覆盖文件 `_config.solitude.yml`。

先创建 Algolia 应用，并通过 Hexo Algolia 插件上传索引。索引凭据写在 Hexo `_config.yml`：

```yaml [_config.yml]
algolia:
  appId: your-app-id
  apiKey: your-search-only-key
  indexName: your-index-name
```

在 `_config.solitude.yml` 中启用主题界面：

```yaml [_config.solitude.yml]
search:
  enable: true
  type: algolia
  tags: [Solitude, Hexo]
  algolia:
    hits:
      per_page: 6
```

生成页面只能使用只读搜索 Key，绝不能暴露 Admin API Key。上传索引后打开搜索框，检查分页和从结果进入页面的 PJAX 导航。

## 验证搜索结果

在博客搜索框中输入刚才的标题，打开结果后应落到同一篇线上文章。后台也找不到时，先检查数据是否上传；后台能找到而博客没有结果时，核对 Application ID、索引名和搜索密钥的索引权限。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
