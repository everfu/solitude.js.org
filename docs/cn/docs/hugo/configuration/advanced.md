---
title: "高级配置"
description: "配置可选模块、自定义资源、键盘操作和 CDN 依赖。"
---

# 高级配置

## 给统计页接上访问数据

统计页既能展示博客里的文章，也能读取访问量。先用一个本地 JSON 文件把数据跑通，接入统计服务时只需要替换地址。

**创建页面。** 在博客里新建 `content/stats/_index.md`：

```markdown
---
title: 访问统计
type: stats
outputs: [HTML]
---
```

**准备一组样本。** 创建 `static/visit-sample.json`，把日期换成你试用当天的 UTC 日期。示例中的 12 次访问来自 5 位访客。

```json
{
  "asOf": "2026-12-12T18:00:00Z",
  "timeZone": "UTC",
  "days": [{ "date": "2026-12-12", "pv": 12, "uv": 5 }]
}
```

**指定数据地址。** 如果博客发布在域名根路径，将下面的 `stats` 合并到 `hugo.yaml` 中已有的 `params.solitude` 下：

```yaml [hugo.yaml]
params:
  solitude:
    stats:
      endpoint: /visit-sample.json
```

运行 `hugo server`。先打开 `/visit-sample.json` 确认能读到样本，再打开 `/stats/`，按样本日期核对 PV 和 UV。要提供月度数据，可增加 `months` 数组，日期格式为 `YYYY-MM`；月 UV 应由统计服务按月去重。

**替换成真实接口。** 将 `endpoint` 改为你部署的统计函数地址。接口向读者返回汇总后的 JSON，Umami 或 Plausible 的读取密钥留在函数环境变量中。下表中的响应码对应官方示例函数。

| 检查结果 | 下一步 |
| --- | --- |
| 接口返回 200，但看到的是 HTML | 打开响应正文，确认请求命中了函数而非站点首页 |
| 函数返回 503 | 核对该部署环境中的站点 ID 和密钥是否齐全 |
| 函数返回 502 | 核对统计平台地址，以及密钥是否可以读取该站点 |

[Umami、Plausible 和自有接口的完整部署示例](https://hugo-solitude.efu.me/p/stats-api.html)

## 可选模块

高级功能位于 `params.solitude`：`right_menu`、`keyboard`、`console`、`translate`、`rightside`、`music`、`capsule`、`mermaid`、`chart`、`typeit`、`katex` 与 `memorial`。

键盘条目必须只定义一个 `action` 或 `url`。`mod` 在 macOS 表示 Command，在其他系统表示 Ctrl。

## 自定义资源

站点样式写入 `assets/css/custom.css`。需要加入 HTML 时使用 `extends.head` 和 `extends.body`。外部依赖 URL 位于 `cdn`；覆盖服务时应保持脚本和样式版本兼容。

启用 PJAX 后，自定义 JavaScript 必须遵循[浏览器 API](/cn/docs/hugo/configuration/browser-api)中的生命周期规则。

## 相关文档

[配置参考](/cn/docs/hugo/reference/configuration)
