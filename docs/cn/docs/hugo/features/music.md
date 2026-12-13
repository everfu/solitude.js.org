---
title: "音乐页"
description: "创建完整音乐页并配置 Meting 播放。"
---

# 音乐页

## 创建页面

创建 `content/music/_index.md`：

```yaml
---
title: 音乐页
type: music
---
```

在 `params.solitude.music` 中设置歌单 ID、服务、类型、音量、互斥和顺序。全局胶囊播放器在 `capsule` 下单独配置。

## 示例

```yaml [hugo.yaml]
params:
  solitude:
    music:
      enable: true
      id: "playlist-id"
      server: netease
      type: playlist
      volume: 0.8
```

## 相关文档

[导航](/cn/docs/hugo/configuration/navigation)
