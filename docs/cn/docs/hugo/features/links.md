---
title: "友情链接"
description: "使用页面包中的 links.jsonc 维护友链页。"
---

# 友情链接

在 `content/links/_index.md` 中指定页面标题和布局。构建后可从 `/links/` 访问。

```yaml
---
title: 友链
type: links
build:
  publishResources: false
---
```

## 填写页面数据

在同一目录创建 `links.jsonc`。每组的 `style` 可设为 `list`、`card` 或 `disconnected`。在首页输出中保留 `Links`，并检查构建生成的 `public/links.json`。

```json
[
  {
    "name": "常读博客",
    "style": "card",
    "entries": [
      {
        "name": "Solitude 文档",
        "link": "https://solitude.js.org/",
        "avatar": "/img/solitude/logo-tile.svg",
        "description": "主题配置与使用指南"
      }
    ]
  }
]
```

## 检查第一条友链

运行 `hugo server -D`，在 `/links/` 中找到「常读博客」和「Solitude 文档」。再打开 `/links.json` 搜索同一个站点名称。页面有卡片而 JSON 返回 404 时，核对 `outputs.home` 中的 `Links`。

[把页面加入菜单](../configuration/navigation)

上游依据 · [exampleSite/content/links/links.jsonc](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/links/links.jsonc)
