---
title: "装备页"
description: "使用页面包中的 kit.jsonc 维护装备页。"
---

# 装备页

在 `content/equipment/_index.md` 中指定页面标题和布局。构建后可从 `/equipment/` 访问。

```yaml
---
title: 装备
type: kit
build:
  publishResources: false
---
```

## 填写页面数据

在同一目录创建 `kit.jsonc`。示例中的 `notebook.webp` 需要放在同一目录中，模板会发布被条目引用的图片。

```json
{
  "groups": [
    {
      "name": "日常工具",
      "items": [
        {
          "name": "旅行手册",
          "description": "用来记下沿途的地名。",
          "image": "notebook.webp"
        }
      ]
    }
  ]
}
```

[把页面加入菜单](../configuration/navigation)

上游依据 · [exampleSite/content/equipment/kit.jsonc](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/exampleSite/content/equipment/kit.jsonc)
