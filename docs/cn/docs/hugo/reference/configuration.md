---
title: "配置参考"
description: "按字段查阅主题提交 19ea154 的的完整默认配置。"
---

# 配置参考

以下是主题 `hugo.yaml` 中的 Solitude 默认值。Hugo 标准字段使用站点配置，主题字段放在 `params.solitude`；数组整体覆盖。示例站会覆盖部分默认值。

## opengraph

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.opengraph.generate` | `true` |
| `params.solitude.opengraph.image` | `"/img/brand/solitude-banner.webp"` |
| `params.solitude.opengraph.image_alt` | `""` |

## analytics

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.analytics.vercel.enable` | `false` |

## stats

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.stats.endpoint` | `""` |

## site

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.site.name.class` | `"text"` |
| `params.solitude.site.name.custom` | `"Solitude"` |
| `params.solitude.site.icon` | `"/img/solitude/logo-tile.svg"` |

## nav

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.nav.group` | `{}` |
| `params.solitude.nav.right.random` | `true` |
| `params.solitude.nav.right.custom` | `[]` |

## hometop

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.hometop.enable` | `true` |
| `params.solitude.hometop.banner.title` | `"Solitude"` |
| `params.solitude.hometop.banner.desc` | `"A fast, elegant and feature-rich Hugo theme"` |
| `params.solitude.hometop.banner.icon` | `{}` |
| `params.solitude.hometop.group` | `{}` |
| `params.solitude.hometop.recommendList` | `[]` |

## aside

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.aside.position` | `1` |
| `params.solitude.aside.home.noSticky` | `"about"` |
| `params.solitude.aside.home.Sticky` | `"allInfo"` |
| `params.solitude.aside.post.noSticky` | `"about"` |
| `params.solitude.aside.post.Sticky` | `"newestPost,allInfo"` |
| `params.solitude.aside.page.noSticky` | `"about"` |
| `params.solitude.aside.page.Sticky` | `"newestPost,allInfo"` |
| `params.solitude.aside.my_card.author.img` | `"/img/solitude/logo-tile.svg"` |
| `params.solitude.aside.my_card.author.emoji` | `null` |
| `params.solitude.aside.my_card.author.sticker` | `null` |
| `params.solitude.aside.my_card.description` | `"A Hugo theme for expressive personal sites."` |
| `params.solitude.aside.my_card.content` | `"Write, collect, and share with Solitude."` |
| `params.solitude.aside.my_card.state.morning` | `"Good morning"` |
| `params.solitude.aside.my_card.state.noon` | `"Good noon"` |
| `params.solitude.aside.my_card.state.afternoon` | `"Good afternoon"` |
| `params.solitude.aside.my_card.state.night` | `"Good evening"` |
| `params.solitude.aside.my_card.state.goodnight` | `"Good night"` |
| `params.solitude.aside.my_card.witty_words` | `[]` |
| `params.solitude.aside.my_card.information` | `[]` |
| `params.solitude.aside.toc.post` | `true` |
| `params.solitude.aside.toc.page` | `false` |
| `params.solitude.aside.toc.vague` | `true` |
| `params.solitude.aside.tags.enable` | `true` |
| `params.solitude.aside.tags.limit` | `20` |
| `params.solitude.aside.tags.highlight_list` | `[]` |
| `params.solitude.aside.siteinfo.postcount` | `true` |
| `params.solitude.aside.siteinfo.wordcount` | `true` |
| `params.solitude.aside.siteinfo.updatetime` | `true` |
| `params.solitude.aside.siteinfo.runtimeenable` | `true` |
| `params.solitude.aside.siteinfo.runtime` | `"2023-04-20 08:00:00 +0800"` |

## page

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.page.error` | `true` |
| `params.solitude.page.tags` | `true` |
| `params.solitude.page.categories` | `true` |
| `params.solitude.page.archives` | `0` |
| `params.solitude.page.default.cover` | `["/img/default.avif"]` |

## post

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.post.default.cover` | `["/img/default.avif"]` |
| `params.solitude.post.default.locate` | `"China"` |
| `params.solitude.post.default.copyright.enable` | `true` |
| `params.solitude.post.default.copyright.author` | `"/img/solitude/logo-tile.svg"` |
| `params.solitude.post.default.copyright.author_background` | `""` |
| `params.solitude.post.default.copyright.license` | `"CC BY-NC-SA 4.0"` |
| `params.solitude.post.default.copyright.licenurl` | `"https://creativecommons.org/licenses/by-nc-sa/4.0/"` |
| `params.solitude.post.meta.date` | `true` |
| `params.solitude.post.meta.updated` | `true` |
| `params.solitude.post.meta.locate` | `true` |
| `params.solitude.post.meta.wordcount` | `true` |
| `params.solitude.post.meta.readtime` | `true` |
| `params.solitude.post.meta.pv` | `false` |
| `params.solitude.post.meta.comment` | `false` |
| `params.solitude.post.award.enable` | `false` |
| `params.solitude.post.award.list` | `[]` |
| `params.solitude.post.share.enable` | `false` |
| `params.solitude.post.share.list` | `[]` |
| `params.solitude.post.rss` | `"/atom.xml"` |
| `params.solitude.post.covercolor.enable` | `false` |
| `params.solitude.post.covercolor.mode` | `"local"` |
| `params.solitude.post.covercolor.api` | `"https://api.qjqq.cn/api/Imgcolor?img="` |
| `params.solitude.post.covercolor.time` | `43200000` |

## theme_color

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.theme_color.dark` | `"#ffc848"` |
| `params.solitude.theme_color.light` | `"#425aef"` |
| `params.solitude.theme_color.nav_hover_text.dark` | `"#1b1c20"` |
| `params.solitude.theme_color.nav_hover_text.light` | `"#ffffff"` |

## display_mode

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.display_mode.type` | `"auto"` |

## font

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.font.font_size` | `"16px"` |
| `params.solitude.font.code_font_size` | `"16px"` |
| `params.solitude.font.font_family` | `"system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"` |
| `params.solitude.font.code_font_family` | `"ui-monospace, SFMono-Regular, Menlo, monospace"` |

## index_post_list

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.index_post_list.direction` | `"column"` |
| `params.solitude.index_post_list.column` | `2` |
| `params.solitude.index_post_list.cover` | `"both"` |

## related_post

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.related_post.enable` | `true` |
| `params.solitude.related_post.limit` | `3` |
| `params.solitude.related_post.date_type` | `"created"` |

## expire

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.expire.enable` | `false` |
| `params.solitude.expire.time` | `30` |
| `params.solitude.expire.position` | `"top"` |
| `params.solitude.expire.text_prev` | `"本文最后更新于"` |
| `params.solitude.expire.text_next` | `"天前，部分内容可能已经失效。"` |

## right_menu

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.right_menu.enable` | `true` |
| `params.solitude.right_menu.exclude` | `["music"]` |
| `params.solitude.right_menu.commentBarrage` | `false` |
| `params.solitude.right_menu.ctrlOriginalMenu` | `false` |
| `params.solitude.right_menu.translate` | `false` |
| `params.solitude.right_menu.music` | `false` |
| `params.solitude.right_menu.limit` | `50` |
| `params.solitude.right_menu.author` | `"Author: "` |
| `params.solitude.right_menu.link` | `"Link: "` |
| `params.solitude.right_menu.source` | `"Source: Solitude"` |
| `params.solitude.right_menu.info` | `""` |
| `params.solitude.right_menu.img_error` | `"Unable to download image"` |
| `params.solitude.right_menu.mode.dark` | `"Dark mode"` |
| `params.solitude.right_menu.mode.light` | `"Light mode"` |
| `params.solitude.right_menu.barrage.open` | `"Show comment barrage"` |
| `params.solitude.right_menu.barrage.close` | `"Hide comment barrage"` |
| `params.solitude.right_menu.custom_list` | `[]` |

## copy

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.copy.enable` | `true` |
| `params.solitude.copy.copyright.enable` | `false` |
| `params.solitude.copy.copyright.limit` | `50` |

## mermaid

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.mermaid` | `true` |

## chart

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.chart` | `true` |

## typeit

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.typeit` | `true` |

## console

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.console.enable` | `true` |
| `params.solitude.console.recentComment.enable` | `false` |
| `params.solitude.console.recentComment.storage` | `0.2` |
| `params.solitude.console.card.tags` | `true` |
| `params.solitude.console.card.archive` | `"month"` |

## translate

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.translate.enable` | `false` |
| `params.solitude.translate.defaultEncoding` | `2` |
| `params.solitude.translate.translateDelay` | `0` |

## rightside

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.rightside.enable` | `true` |
| `params.solitude.rightside.hide.enable` | `true` |
| `params.solitude.rightside.hide.translate` | `true` |
| `params.solitude.rightside.hide.mode` | `true` |
| `params.solitude.rightside.hide.aside` | `true` |

## footer

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.footer.randomlink` | `false` |
| `params.solitude.footer.information.author` | `"/img/solitude/logo-duotone.svg"` |
| `params.solitude.footer.information.left` | `[]` |
| `params.solitude.footer.information.right` | `[]` |
| `params.solitude.footer.group` | `{}` |
| `params.solitude.footer.links` | `[]` |
| `params.solitude.footer.beian` | `[]` |

## errorpage

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.errorpage.img` | `"/img/404.avif"` |
| `params.solitude.errorpage.text` | `"=awa= Page Not Found"` |
| `params.solitude.errorpage.recommendList` | `true` |

## capsule

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.capsule.enable` | `false` |
| `params.solitude.capsule.id` | `""` |
| `params.solitude.capsule.server` | `"netease"` |
| `params.solitude.capsule.type` | `"playlist"` |
| `params.solitude.capsule.volume` | `0.8` |

## music

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.music.enable` | `false` |
| `params.solitude.music.id` | `""` |
| `params.solitude.music.server` | `"netease"` |
| `params.solitude.music.type` | `"playlist"` |
| `params.solitude.music.volume` | `0.8` |
| `params.solitude.music.mutex` | `true` |
| `params.solitude.music.order` | `"list"` |

## meting_api

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.meting_api` | `"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id&r=:r"` |

## keyboard

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.keyboard.enable` | `false` |
| `params.solitude.keyboard.list` | `[]` |

## lazyload

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.lazyload.enable` | `true` |
| `params.solitude.lazyload.field` | `"site"` |
| `params.solitude.lazyload.placeholder` | `""` |
| `params.solitude.lazyload.errorimg` | `"/img/error_load.avif"` |

## highlight

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.highlight.enable` | `true` |
| `params.solitude.highlight.copy` | `true` |
| `params.solitude.highlight.line_numbers` | `true` |
| `params.solitude.highlight.themes.light` | `"github-light"` |
| `params.solitude.highlight.themes.dark` | `"github-dark"` |

## lightbox

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.lightbox` | `"fancybox"` |

## memorial

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.memorial.enable` | `false` |
| `params.solitude.memorial.date` | `[]` |

## katex

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.katex.enable` | `true` |
| `params.solitude.katex.per_page` | `true` |
| `params.solitude.katex.copytex` | `true` |

## pwa

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.pwa.enable` | `false` |
| `params.solitude.pwa.service_worker` | `true` |
| `params.solitude.pwa.manifest` | `"/manifest.json"` |
| `params.solitude.pwa.theme_color` | `"#333653"` |
| `params.solitude.pwa.background_color` | `"#f6f2e8"` |
| `params.solitude.pwa.icon_192` | `"/img/solitude/icon-192.png"` |
| `params.solitude.pwa.icon_512` | `"/img/solitude/icon-512.png"` |
| `params.solitude.pwa.maskable_icon` | `"/img/solitude/icon-512-maskable.png"` |
| `params.solitude.pwa.mask_icon` | `"/img/solitude/mask.svg"` |
| `params.solitude.pwa.apple_touch_icon` | `"/img/solitude/icon-180.png"` |
| `params.solitude.pwa.favicon_32_32` | `"/img/solitude/icon-32.png"` |
| `params.solitude.pwa.favicon_16_16` | `"/img/solitude/icon-16.png"` |
| `params.solitude.pwa.bookmark_icon` | `"/img/solitude/icon-180.png"` |

## comment

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.comment.use` | `""` |
| `params.solitude.comment.commentBarrage` | `true` |
| `params.solitude.comment.lazyload` | `false` |
| `params.solitude.comment.count` | `false` |
| `params.solitude.comment.sidebar` | `false` |
| `params.solitude.comment.pv` | `false` |
| `params.solitude.comment.avatar` | `"https://weavatar.com"` |
| `params.solitude.comment.hot_tip.enable` | `false` |
| `params.solitude.comment.hot_tip.count` | `3` |
| `params.solitude.comment.newest_comment.enable` | `false` |
| `params.solitude.comment.newest_comment.storage` | `0.5` |
| `params.solitude.comment.newest_comment.limit` | `5` |

## twikoo

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.twikoo.envId` | `""` |
| `params.solitude.twikoo.region` | `""` |
| `params.solitude.twikoo.style` | `true` |
| `params.solitude.twikoo.accessToken` | `""` |
| `params.solitude.twikoo.option` | `{}` |

## waline

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.waline.serverURL` | `""` |
| `params.solitude.waline.pageview` | `false` |
| `params.solitude.waline.option` | `{}` |

## valine

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.valine.appId` | `""` |
| `params.solitude.valine.appKey` | `""` |
| `params.solitude.valine.serverURLs` | `""` |
| `params.solitude.valine.avatar` | `"mp"` |
| `params.solitude.valine.visitor` | `false` |
| `params.solitude.valine.style` | `true` |
| `params.solitude.valine.option` | `{}` |

## artalk

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.artalk.server` | `""` |
| `params.solitude.artalk.site` | `""` |
| `params.solitude.artalk.option` | `{}` |

## giscus

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.giscus.repo` | `""` |
| `params.solitude.giscus.repo_id` | `""` |
| `params.solitude.giscus.category_id` | `""` |
| `params.solitude.giscus.mapping` | `"pathname"` |
| `params.solitude.giscus.theme.light` | `"light"` |
| `params.solitude.giscus.theme.dark` | `"dark"` |
| `params.solitude.giscus.option` | `{}` |

## search

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.search.enable` | `true` |
| `params.solitude.search.type` | `"local"` |
| `params.solitude.search.tags` | `[]` |
| `params.solitude.search.local.preload` | `false` |
| `params.solitude.search.local.CDN` | `"/search.xml"` |
| `params.solitude.search.algolia.appId` | `""` |
| `params.solitude.search.algolia.apiKey` | `""` |
| `params.solitude.search.algolia.indexName` | `""` |
| `params.solitude.search.algolia.hits.per_page` | `6` |
| `params.solitude.search.docsearch.appId` | `""` |
| `params.solitude.search.docsearch.apiKey` | `""` |
| `params.solitude.search.docsearch.indexName` | `""` |
| `params.solitude.search.docsearch.placeholder` | `""` |
| `params.solitude.search.docsearch.option` | `{}` |

## envelope

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.envelope.enable` | `false` |
| `params.solitude.envelope.scope` | `"site"` |
| `params.solitude.envelope.line` | `10` |
| `params.solitude.envelope.speed` | `20` |
| `params.solitude.envelope.hover` | `true` |
| `params.solitude.envelope.loop` | `true` |
| `params.solitude.envelope.page` | `"/message/"` |

## brevity

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.brevity.enable` | `false` |
| `params.solitude.brevity.home_mini` | `false` |
| `params.solitude.brevity.music` | `false` |
| `params.solitude.brevity.page` | `"/essay/"` |
| `params.solitude.brevity.style` | `1` |
| `params.solitude.brevity.strip` | `30` |

## recent_comments

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.recent_comments.enable` | `false` |
| `params.solitude.recent_comments.limit` | `50` |
| `params.solitude.recent_comments.cache` | `0.2` |
| `params.solitude.recent_comments.page` | `"/recentcomments/"` |

## verify_site

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.verify_site` | `[]` |

## extends

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.extends.head` | `[]` |
| `params.solitude.extends.body` | `[]` |

## cdn

| 字段 | 默认值 |
| --- | --- |
| `params.solitude.cdn.fontawesome` | `"https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.3.0/css/all.min.css"` |
| `params.solitude.cdn.pjax` | `"https://cdn.jsdelivr.net/npm/pjax@0.2.8/pjax.min.js"` |
| `params.solitude.cdn.lazyload` | `"https://cdn.jsdelivr.net/npm/vanilla-lazyload@19.1.3/dist/lazyload.iife.min.js"` |
| `params.solitude.cdn.fancyapps_css` | `"https://cdn.jsdelivr.net/npm/@fancyapps/ui@6.1.14/dist/fancybox/fancybox.css"` |
| `params.solitude.cdn.fancyapps_js` | `"https://cdn.jsdelivr.net/npm/@fancyapps/ui@6.1.14/dist/fancybox/fancybox.umd.js"` |
| `params.solitude.cdn.mermaid` | `"https://cdn.jsdelivr.net/npm/mermaid@11.16.0/dist/mermaid.min.js"` |
| `params.solitude.cdn.chart` | `"https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js"` |
| `params.solitude.cdn.abcjs` | `"https://cdn.jsdelivr.net/npm/abcjs@6.6.4/dist/abcjs-basic-min.js"` |
| `params.solitude.cdn.typeit` | `"https://cdn.jsdelivr.net/npm/typeit@8.8.7/dist/index.umd.min.js"` |
| `params.solitude.cdn.katex_css` | `"https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css"` |
| `params.solitude.cdn.katex_copytex` | `"https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/contrib/copy-tex.min.js"` |
| `params.solitude.cdn.aplayer_css` | `"https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.css"` |
| `params.solitude.cdn.aplayer_js` | `"https://cdn.jsdelivr.net/npm/aplayer@1.10.1/dist/APlayer.min.js"` |
| `params.solitude.cdn.meting_js` | `"https://cdn.jsdelivr.net/npm/meting@2.0.2/dist/Meting.min.js"` |
| `params.solitude.cdn.colorthief` | `"https://cdn.jsdelivr.net/npm/colorthief@3.4.0/dist/umd/color-thief.global.min.js"` |
| `params.solitude.cdn.twikoo` | `"https://cdn.jsdelivr.net/npm/twikoo@1.6.44/dist/twikoo.all.min.js"` |
| `params.solitude.cdn.waline_css` | `"https://cdn.jsdelivr.net/npm/@waline/client@3.6.0/dist/waline.css"` |
| `params.solitude.cdn.waline` | `"https://cdn.jsdelivr.net/npm/@waline/client@3.6.0/dist/waline.umd.js"` |
| `params.solitude.cdn.valine` | `"https://cdn.jsdelivr.net/npm/valine@1.5.3/dist/Valine.min.js"` |
| `params.solitude.cdn.blueimp_md5` | `"https://cdn.jsdelivr.net/npm/blueimp-md5@2.19.0/js/md5.min.js"` |
| `params.solitude.cdn.artalk_css` | `"https://cdn.jsdelivr.net/npm/artalk@2.9.1/dist/Artalk.css"` |
| `params.solitude.cdn.artalk` | `"https://cdn.jsdelivr.net/npm/artalk@2.9.1/dist/Artalk.js"` |
| `params.solitude.cdn.algoliasearch` | `"https://cdn.jsdelivr.net/npm/algoliasearch@5.46.3/dist/lite/builds/browser.umd.js"` |
| `params.solitude.cdn.instantsearch_css` | `"https://cdn.jsdelivr.net/npm/instantsearch.css@8.9.0/themes/satellite-min.css"` |
| `params.solitude.cdn.instantsearch` | `"https://cdn.jsdelivr.net/npm/instantsearch.js@4.84.0/dist/instantsearch.production.min.js"` |
| `params.solitude.cdn.docsearch_css` | `"https://cdn.jsdelivr.net/npm/@docsearch/css@4.5.0/dist/style.css"` |
| `params.solitude.cdn.docsearch_js` | `"https://cdn.jsdelivr.net/npm/@docsearch/js@4.5.0/dist/umd/index.js"` |

[站点配置](../configuration/site) · [上游默认配置](https://github.com/everfu/hugo-solitude/blob/19ea1541811a353129d1466e233c4897be4b68d1/hugo.yaml)
