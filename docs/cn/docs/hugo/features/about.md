---
title: "关于页"
description: "使用页面包中的 about.jsonc 维护关于页。"
---

# 关于页

在 `content/about/_index.md` 中指定页面标题和布局。构建后可从 `/about/` 访问。

```yaml
---
title: 关于
type: about
build:
  publishResources: false
---
```

## 填写页面数据

在同一目录创建 `about.jsonc`。按显示顺序排列 `sections`，模块类型及所需字段可从上游示例逐项选取。

```json
{
  "sections": [
    {
      "type": "intro",
      "greeting": "你好",
      "name": "小林",
      "description": "我在这里记录旅行和读书。"
    }
  ]
}
```

[把页面加入菜单](../configuration/navigation)

上游依据 · [exampleSite/content/about/about.jsonc](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/about/about.jsonc)
