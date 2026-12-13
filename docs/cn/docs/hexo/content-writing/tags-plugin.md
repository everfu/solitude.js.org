---
title: "主题标签"
description: "区分插件标签与主题内置标签。"
---

# 在文章中使用标签

将下面的标签写入文章正文，独占一行，保存后打开该文章。Solitude 自带 `tabs` 标签，点击标题可在两段内容间切换。同一页的每组标签使用不同的英文名称，避免生成重复的 ID。[主题 Tabs 实现](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/scripts/tags/tabs.js)

```markdown
{% tabs preview %}
<!-- tab 本地 -->
运行 `npx hexo server` 后，在浏览器查看文章。
<!-- endtab -->
<!-- tab 发布 -->
运行 `npx hexo generate`，发布生成的静态文件。
<!-- endtab -->
{% endtabs %}
```

## 需要折叠文字时

独立插件 `hexo-solitude-tag` 提供 `hideInline` 等标签。Hexo 8 和 Node.js 20.19+ 可安装 v2，Hexo 7 使用 v1，并按对应版本的 README 核对语法。[插件源码与示例](https://github.com/everfu/hexo-solitude-tag) · [v2 包信息](https://www.npmjs.com/package/hexo-solitude-tag/v/2.0.0)

```sh
npm install hexo-solitude-tag@2
```

```markdown
{% hideInline 答案是四,查看答案 %}
```

安装后重启 Hexo，点击「查看答案」验证插件是否生效。如果生成时提示未知标签，先检查博客根目录的依赖和标签拼写。[内置标签索引](../reference/content) · [构建静态文件](../deployment/build)
