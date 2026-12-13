---
title: "首页配置"
description: "配置顶部横幅、推荐位、分组和文章列表。"
---

# 首页配置

## npm 4.0.0 与 Git 标签 v4.0.0

把下面的区块合并到博客根目录 `_config.solitude.yml`。发布版支持一个推荐位。[发布版首页配置](https://github.com/everfu/hexo-theme-solitude/blob/v4.0.0/_config.yml#L69)

```yaml [_config.solitude.yml]
hometop:
  enable: true
  banner:
    title: 分享技术<br />与日常生活
    desc:
      - 开发者的笔记
      - 项目与实验
    icon:
      JavaScript:
        img: /img/icons/javascript.png
        color: "#f7cb4f"
  group:
    热门: /tags/热门/ || fas fa-fire || linear-gradient(to right,#f65,#ffbf37)
  recommendList:
    enable: true
    sup: 推荐
    title: 从这里开始
    url: /about/
    img: /img/default.avif
    color: none

index_post_list:
  direction: column # row / column
  column: 2
  cover: both
```

启用即刻短文后，可通过 `brevity.home_mini: true` 在首页加入精简动态。推荐位文案应保持简短，并检查明暗模式下的对比度。

## 开发快照的推荐列表

提交 `982b29d` 将推荐位改成列表。使用这个提交时，按下面的结构填写，每项的 `order` 控制排列顺序。[开发快照配置](https://github.com/everfu/hexo-theme-solitude/blob/982b29d26bf7f7f2636263de62b757e299f3806f/_config.yml#L69)

```yaml [_config.solitude.yml]
hometop:
  enable: true
  recommendList:
    - order: 1
      sup: 推荐
      title: 文章归档
      url: /archives/
      img: /img/default.avif
      color: none
```

## 相关文档

[配置参考](/cn/docs/hexo/reference/configuration)
