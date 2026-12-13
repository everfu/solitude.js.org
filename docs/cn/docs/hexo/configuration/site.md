---
title: "站点配置"
description: "配置 Hexo 站点身份与 Solitude 站点标记。"
---

# 站点身份与导航

假设博客叫「山间笔记」，导航里要有一个通往归档的入口。先让 Hexo 知道博客叫什么、发布到哪里，再告诉 Solitude 导航栏上显示什么。两个文件都在博客根目录。

## 设置站点标题与发布地址

编辑博客根目录 `_config.yml` 内已有字段。Hexo 用它们生成页面标题、文章作者、语言和永久链接。将示例地址换成博客最终对外访问的地址。[Hexo 站点配置](https://hexo.io/docs/configuration)

```yaml [_config.yml]
title: 山间笔记
author: 小林
language: zh-CN
url: https://example.com
root: /
theme: solitude
```

## 设置导航栏名称与菜单

在同一目录新建或编辑 `_config.solitude.yml`。主题读取 `site.name` 显示导航栏名称，读取 `nav.menu` 建立链接。已有同名区块时，把下面的值合并到其中。[Solitude 默认配置与菜单示例](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/_config.yml)

```yaml [_config.solitude.yml]
site:
  name:
    class: text
    custom: 山间笔记
  icon: /img/pwa/favicon.png

nav:
  menu:
    首页: /
    文章:
      归档: /archives/ || fas fa-folder-closed
```

重启预览服务，确认导航栏显示「山间笔记」，展开「文章」可以进入归档。继续调整[导航按钮](./navigation)、[首页推荐](./home)和[侧边栏](./sidebar)。需要查看全部字段时可查阅[配置参考](../reference/configuration)。
