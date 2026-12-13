---
title: "更新模板"
description: "保留自己的内容，按需合并上游变更。"
---

# 更新模板

模板副本不会自动同步，也不是可单独升级的 npm 主题。

1. 提交并备份自己的配置、文章、数据和样式。
2. 在独立分支比较上游主题与依赖变更，合并需要的改动。
3. 运行检查、构建和预览，核对内容与旧链接后发布。

模板与上游历史可能独立，不要强制合并无关历史。

```sh
pnpm check
pnpm build
pnpm preview
```

依据模板提交 `949b74e`。[site.config.ts](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/site.config.ts) · [src/config/defaults.json](https://github.com/everfu/astro-solitude/blob/949b74ebe24951df1b504dbc299fad1d61293e42/src/config/defaults.json)
