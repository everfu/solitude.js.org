---
title: "本地搜索"
description: "生成本地 XML 索引并启用 Solitude 4 搜索模块。"
---

# 本地搜索

要让读者在站内找到「山间散步」，先让 Hexo 把文章写入索引，再让 Solitude 读取它。在包含 `package.json` 的博客根目录安装生成器：

```sh
npm install hexo-generator-search
```

配置 Hexo `_config.yml`：

```yaml [_config.yml]
search:
  path: search.xml
  field: post
  content: true
```

配置 `_config.solitude.yml`：

```yaml [_config.solitude.yml]
search:
  enable: true
  type: local
  tags: [Solitude, Hexo]
  local:
    preload: false
    CDN: /search.xml
```

如需在搜索框旁提供外部 AI 搜索入口，再配置 `search.ai.enable` 与 `search.ai.url`。普通本地搜索只需要上面的 XML 索引。

## 用一篇已发布文章试搜

运行 `npx hexo clean && npx hexo generate`，在 `public/search.xml` 里查找「山间散步」或你自己的一篇文章标题。运行 `npx hexo server`，从搜索框输入同一个标题并打开结果。若索引存在但没有正文片段，检查博客配置中的 `content`；如果浏览器请求索引返回 404，检查主题的 `CDN` 地址和站点部署前缀。

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
