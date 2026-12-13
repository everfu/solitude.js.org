---
title: "即刻短文"
description: "使用页面包中的 brevity.jsonc 维护即刻短文页。"
---

# 即刻短文

在 `content/brevity/_index.md` 中指定页面标题和布局。构建后可从 `/brevity/` 访问。

```yaml
---
title: 即刻短文
type: brevity
build:
  publishResources: false
---
```

## 填写页面数据

在同一目录创建 `brevity.jsonc`。每条短文填入发布日期和正文。配图可用 `image` 数组，每项填写 `url` 和 `alt`。

```json
{
  "items": [
    {
      "date": "2026-01-01T10:00:00+08:00",
      "content": "今天把博客搬到了 Hugo。",
      "location": "杭州"
    }
  ]
}
```

[把页面加入菜单](../configuration/navigation)

上游依据 · [exampleSite/content/brevity/brevity.jsonc](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/brevity/brevity.jsonc)
