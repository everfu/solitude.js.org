---
title: "首次运行"
description: "生成 Solitude 4 站点并检查模块是否正确加载。"
---

# 首次运行与本地预览

在博客根目录生成一次站点，再启动开发服务器。标准 Hexo 博客模板已包含 `hexo-server`。如果已有项目提示找不到 `server` 命令，先执行 `npm install hexo-server`。

```sh
npx hexo clean
npx hexo generate
npx hexo server
```

打开终端打印的地址，默认是 `http://localhost:4000/`。打开首页上的一篇文章，再通过归档返回文章，确认标题、样式和导航都能加载。若 4000 端口已占用，可用 `npx hexo server -p 4001`。

## 验证一次修改

编辑 `source/_posts/` 中一篇文章的正文并保存，刷新文章页查看变化。修改主题配置或安装插件后，按 Ctrl+C 停止服务，重新启动。若页面仍显示旧内容，再执行一次清理和生成。[Hexo 命令行](https://hexo.io/docs/commands)

预览正常后，继续[设置站点和导航](../configuration/site)，或[撰写第一篇文章](../content-writing/front-matter)。
