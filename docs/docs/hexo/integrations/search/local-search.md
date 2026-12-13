---
title: "Local Search"
description: "Generate a local XML index and enable the Solitude 4 search module."
---

# Local Search
Install an XML search-index generator in the Hexo blog:

```sh
npm install hexo-generator-search
```

Configure Hexo `_config.yml`:

```yaml [_config.yml]
search:
  path: search.xml
  field: post
  content: true
```

Configure `_config.solitude.yml`:

```yaml [_config.solitude.yml]
search:
  enable: true
  type: local
  tags: [Solitude, Hexo]
  ai:
    enable: true
    url: https://example.com/ai-search
  local:
    preload: false
    CDN: /search.xml
```

`search.ai.url` is an external link displayed in local search, not an AI request endpoint. After generation, verify `/search.xml` and search by title, tag, and body text.

## Related guides

[Configuration reference](/docs/hexo/reference/configuration)
