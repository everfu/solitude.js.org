---
title: "本地搜索"
description: "生成并使用 Hugo 内建搜索索引。"
---

# 本地搜索

本地搜索分两步：Hugo 在构建时把文章写进 XML，Solitude 在读者打开搜索框时读取这份文件。在博客根目录的 `hugo.yaml` 合并下面两段配置，保留其他已有的输出格式和主题参数。

```yaml [hugo.yaml]
outputs:
  home: [HTML, RSS, Search, Links]

params:
  solitude:
    search:
      enable: true
      type: local
      local:
        preload: false
        CDN: /search.xml
```

示例按域名根路径部署，`CDN` 指向同一站点上的索引文件。

## 用一篇已发布文章试搜

在博客根目录运行 `hugo --minify`，打开 `public/search.xml`，查找一篇已发布文章的标题。再用 `hugo server` 打开博客，在搜索框输入同一个标题并点击结果。如果 XML 缺失，检查 `outputs.home`；XML 有文章而页面搜不到时，在浏览器网络面板确认索引 URL 与实际发布位置一致。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
