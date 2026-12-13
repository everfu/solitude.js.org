---
title: "Configuration reference"
description: "Browse the complete defaults for this edition."
---

# Configuration reference

These defaults come from the theme `_config.yml`. Put theme settings in root `_config.solitude.yml`; put Hexo title, author, language, and URL in root `_config.yml`. Preserve your own values and merge new fields when upgrading.

## site

| Field | Default |
| --- | --- |
| `site.name.class` | `"text"` |
| `site.name.custom` | `"Solitude"` |
| `site.icon` | `"/img/logo.png"` |

## nav

| Field | Default |
| --- | --- |
| `nav.group` | `null` |
| `nav.menu` | `null` |
| `nav.right.random` | `false` |
| `nav.right.custom` | `null` |

## hometop

| Field | Default |
| --- | --- |
| `hometop.enable` | `false` |
| `hometop.recommendList` | `null` |

## aside

| Field | Default |
| --- | --- |
| `aside.home.noSticky` | `"about"` |
| `aside.home.Sticky` | `"allInfo"` |
| `aside.post.noSticky` | `"about"` |
| `aside.post.Sticky` | `"newestPost"` |
| `aside.page.noSticky` | `"about"` |
| `aside.page.Sticky` | `"newestPost,allInfo"` |
| `aside.position` | `1` |
| `aside.my_card.author.img` | `"/img/logo.png"` |
| `aside.my_card.author.sticker` | `null` |
| `aside.my_card.description` | `"只有迎风，风筝才能飞得更高。"` |
| `aside.my_card.content` | `null` |
| `aside.my_card.state.morning` | `"✨ 早上好，新的一天开始了"` |
| `aside.my_card.state.noon` | `"🍲 午餐时间"` |
| `aside.my_card.state.afternoon` | `"🌞 下午好"` |
| `aside.my_card.state.night` | `"早点休息"` |
| `aside.my_card.state.goodnight` | `"晚安 😴"` |
| `aside.my_card.witty_words` | `null` |
| `aside.my_card.information` | `null` |
| `aside.toc.post` | `true` |
| `aside.toc.page` | `false` |
| `aside.toc.vague` | `true` |
| `aside.tags.enable` | `false` |
| `aside.tags.limit` | `20` |
| `aside.tags.highlight_list` | `null` |
| `aside.siteinfo.postcount` | `true` |
| `aside.siteinfo.wordcount` | `false` |
| `aside.siteinfo.pv` | `true` |
| `aside.siteinfo.uv` | `true` |
| `aside.siteinfo.updatetime` | `true` |
| `aside.siteinfo.runtimeenable` | `true` |
| `aside.siteinfo.runtime` | `"2023-04-20 00:00:00"` |

## page

| Field | Default |
| --- | --- |
| `page.error` | `true` |
| `page.tags` | `true` |
| `page.categories` | `true` |
| `page.archives` | `0` |
| `page.links.async_threshold` | `200` |
| `page.default.cover` | `null` |

## post

| Field | Default |
| --- | --- |
| `post.default.cover` | `null` |
| `post.default.locate` | `"China"` |
| `post.default.copyright.enable` | `true` |
| `post.default.copyright.author` | `"/img/logo.png"` |
| `post.default.copyright.license` | `"CC BY-NC-SA 4.0"` |
| `post.default.copyright.licenurl` | `"https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans"` |
| `post.ai.enable` | `false` |
| `post.ai.modelName` | `"小七 GPT"` |
| `post.meta.date` | `false` |
| `post.meta.updated` | `false` |
| `post.meta.locate` | `false` |
| `post.meta.wordcount` | `false` |
| `post.meta.readtime` | `false` |
| `post.meta.pv` | `false` |
| `post.meta.comment` | `false` |
| `post.award.enable` | `false` |
| `post.award.appreciators` | `"/about/"` |
| `post.award.title` | `null` |
| `post.award.desc` | `null` |
| `post.award.list` | `null` |
| `post.share.enable` | `false` |
| `post.share.list` | `null` |
| `post.rss` | `null` |
| `post.covercolor.enable` | `false` |
| `post.covercolor.mode` | `"local"` |
| `post.covercolor.api` | `"https://api.qjqq.cn/api/Imgcolor?img="` |
| `post.covercolor.time` | `43200000` |
| `post.footer.enable` | `false` |
| `post.footer.desc` | `null` |
| `post.footer.button.enable` | `true` |
| `post.footer.button.name` | `null` |
| `post.footer.button.url` | `"/about/"` |

## theme_color

| Field | Default |
| --- | --- |
| `theme_color.dark` | `"#ffc848"` |
| `theme_color.light` | `"#425AEF"` |
| `theme_color.nav_hover_text.dark` | `"#1b1c20"` |
| `theme_color.nav_hover_text.light` | `"#ffffff"` |

## display_mode

| Field | Default |
| --- | --- |
| `display_mode.type` | `"auto"` |
| `display_mode.universe` | `false` |

## font

| Field | Default |
| --- | --- |
| `font.font-size` | `"16px"` |
| `font.code-font-size` | `"16px"` |
| `font.font-family` | `"PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif"` |
| `font.code-font-family` | `"\"monospace\", monospace"` |

## lure

| Field | Default |
| --- | --- |
| `lure.enable` | `false` |
| `lure.jump` | `"404 Not Found"` |
| `lure.back` | `"ヾ(≧∇≦*)ゝHey, hey, you fell for it."` |

## expire

| Field | Default |
| --- | --- |
| `expire.enable` | `false` |
| `expire.time` | `30` |
| `expire.position` | `"top"` |
| `expire.text_prev` | `"This article expired "` |
| `expire.text_next` | `" day ago, if the content does not match, please contact the webmaster to update it."` |

## index_post_list

| Field | Default |
| --- | --- |
| `index_post_list.direction` | `"column"` |
| `index_post_list.column` | `2` |
| `index_post_list.cover` | `"both"` |

## related_post

| Field | Default |
| --- | --- |
| `related_post.enable` | `false` |
| `related_post.limit` | `2` |
| `related_post.date_type` | `"created"` |

## right_menu

| Field | Default |
| --- | --- |
| `right_menu.enable` | `false` |
| `right_menu.commentBarrage` | `false` |
| `right_menu.ctrlOriginalMenu` | `false` |
| `right_menu.translate` | `false` |
| `right_menu.custom_list` | `null` |

## copy

| Field | Default |
| --- | --- |
| `copy.enable` | `false` |
| `copy.copyright.enable` | `false` |
| `copy.copyright.limit` | `50` |

## mermaid

| Field | Default |
| --- | --- |
| `mermaid` | `false` |

## chart

| Field | Default |
| --- | --- |
| `chart` | `false` |

## typeit

| Field | Default |
| --- | --- |
| `typeit` | `false` |

## console

| Field | Default |
| --- | --- |
| `console.enable` | `false` |
| `console.recentComment.enable` | `false` |
| `console.recentComment.storage` | `0.2` |
| `console.card.tags` | `true` |
| `console.card.archive` | `"month"` |

## translate

| Field | Default |
| --- | --- |
| `translate.enable` | `true` |
| `translate.defaultEncoding` | `2` |
| `translate.translateDelay` | `0` |

## rightside

| Field | Default |
| --- | --- |
| `rightside.enable` | `false` |
| `rightside.hide.enable` | `false` |
| `rightside.hide.translate` | `false` |
| `rightside.hide.mode` | `false` |
| `rightside.hide.aside` | `false` |

## footer

| Field | Default |
| --- | --- |
| `footer.information.author` | `false` |
| `footer.information.left` | `null` |
| `footer.information.right` | `null` |
| `footer.group` | `null` |
| `footer.randomlink` | `false` |
| `footer.beian` | `null` |
| `footer.links` | `null` |

## errorpage

| Field | Default |
| --- | --- |
| `errorpage.img` | `"/img/404.avif"` |
| `errorpage.text` | `"=awa= Page Not Found"` |
| `errorpage.recommendList` | `true` |

## meting_api

| Field | Default |
| --- | --- |
| `meting_api` | `"https://meting.qjqq.cn/?server=:server&type=:type&id=:id&auth=:auth&r=:r"` |

## capsule

| Field | Default |
| --- | --- |
| `capsule.enable` | `false` |
| `capsule.id` | `5144842535` |
| `capsule.server` | `"netease"` |
| `capsule.type` | `"playlist"` |
| `capsule.volume` | `0.8` |

## keyboard

| Field | Default |
| --- | --- |
| `keyboard.enable` | `false` |
| `keyboard.list` | `null` |

## lazyload

| Field | Default |
| --- | --- |
| `lazyload.enable` | `false` |
| `lazyload.field` | `"site"` |
| `lazyload.placeholder` | `""` |
| `lazyload.errorimg` | `"/img/error_load.avif"` |

## loading

| Field | Default |
| --- | --- |
| `loading.fullpage` | `false` |
| `loading.favicon` | `"/img/logo.png"` |
| `loading.pace` | `true` |

## highlight

| Field | Default |
| --- | --- |
| `highlight.enable` | `true` |
| `highlight.limit` | `200` |
| `highlight.copy` | `true` |
| `highlight.expand` | `true` |
| `highlight.theme` | `"mac"` |
| `highlight.color` | `"default"` |

## lightbox

| Field | Default |
| --- | --- |
| `lightbox` | `false` |

## fancybox

| Field | Default |
| --- | --- |
| `fancybox` | `false` |

## mediumZoom

| Field | Default |
| --- | --- |
| `mediumZoom` | `false` |

## memorial

| Field | Default |
| --- | --- |
| `memorial.enable` | `false` |
| `memorial.date` | `null` |

## OpenGraph

| Field | Default |
| --- | --- |
| `OpenGraph.enable` | `false` |
| `OpenGraph.options` | `null` |

## wordcount

| Field | Default |
| --- | --- |
| `wordcount` | `false` |

## katex

| Field | Default |
| --- | --- |
| `katex.enable` | `false` |
| `katex.per_page` | `false` |
| `katex.copytex` | `false` |

## verify_site

| Field | Default |
| --- | --- |
| `verify_site` | `null` |

## css_prefix

| Field | Default |
| --- | --- |
| `css_prefix` | `true` |

## extends

| Field | Default |
| --- | --- |
| `extends.head` | `null` |
| `extends.body` | `null` |

## pwa

| Field | Default |
| --- | --- |
| `pwa.enable` | `false` |
| `pwa.manifest` | `"/manifest.json"` |
| `pwa.theme_color` | `"#006a73"` |
| `pwa.mask_icon` | `"/img/pwa/favicon.png"` |
| `pwa.apple_touch_icon` | `"/img/pwa/favicon.png"` |
| `pwa.bookmark_icon` | `"/img/pwa/favicon.png"` |
| `pwa.favicon_32_32` | `"/img/pwa/favicon_32.png"` |
| `pwa.favicon_16_16` | `"/img/pwa/favicon_16.png"` |

## comment

| Field | Default |
| --- | --- |
| `comment.use` | `null` |
| `comment.commentBarrage` | `false` |
| `comment.lazyload` | `false` |
| `comment.count` | `false` |
| `comment.sidebar` | `false` |
| `comment.pv` | `false` |
| `comment.avatar` | `"https://gravatar.com/avatar"` |
| `comment.hot_tip.enable` | `false` |
| `comment.hot_tip.count` | `3` |
| `comment.newest_comment.enable` | `true` |
| `comment.newest_comment.storage` | `0.5` |
| `comment.newest_comment.limit` | `5` |

## twikoo

| Field | Default |
| --- | --- |
| `twikoo.envId` | `null` |
| `twikoo.region` | `null` |
| `twikoo.style` | `true` |
| `twikoo.accessToken` | `null` |
| `twikoo.option` | `null` |

## waline

| Field | Default |
| --- | --- |
| `waline.envId` | `null` |
| `waline.pageview` | `false` |
| `waline.option` | `null` |

## valine

| Field | Default |
| --- | --- |
| `valine.appId` | `null` |
| `valine.appKey` | `null` |
| `valine.serverURLs` | `null` |
| `valine.avatar` | `null` |
| `valine.visitor` | `false` |
| `valine.style` | `true` |
| `valine.option` | `null` |

## artalk

| Field | Default |
| --- | --- |
| `artalk.server` | `null` |
| `artalk.site` | `null` |
| `artalk.option` | `null` |

## giscus

| Field | Default |
| --- | --- |
| `giscus.repo` | `null` |
| `giscus.repo_id` | `null` |
| `giscus.category_id` | `null` |
| `giscus.theme.light` | `"light"` |
| `giscus.theme.dark` | `"dark"` |
| `giscus.option` | `null` |

## search

| Field | Default |
| --- | --- |
| `search.enable` | `false` |
| `search.type` | `null` |
| `search.tags` | `null` |
| `search.algolia` | `null` |
| `search.local.preload` | `false` |
| `search.local.CDN` | `null` |
| `search.docsearch.appId` | `null` |
| `search.docsearch.apiKey` | `null` |
| `search.docsearch.indexName` | `null` |
| `search.docsearch.option` | `null` |

## music

| Field | Default |
| --- | --- |
| `music.enable` | `false` |
| `music.id` | `5144842535` |
| `music.server` | `"netease"` |
| `music.type` | `"playlist"` |
| `music.volume` | `0.8` |
| `music.mutex` | `true` |
| `music.order` | `"list"` |

## envelope

| Field | Default |
| --- | --- |
| `envelope.enable` | `false` |
| `envelope.line` | `10` |
| `envelope.speed` | `20` |
| `envelope.hover` | `true` |
| `envelope.loop` | `true` |
| `envelope.page` | `"/message/"` |

## brevity

| Field | Default |
| --- | --- |
| `brevity.enable` | `false` |
| `brevity.home_mini` | `false` |
| `brevity.music` | `false` |
| `brevity.page` | `"/essay/"` |
| `brevity.style` | `1` |
| `brevity.strip` | `30` |

## recent_comments

| Field | Default |
| --- | --- |
| `recent_comments.enable` | `false` |
| `recent_comments.limit` | `50` |
| `recent_comments.cache` | `0.2` |
| `recent_comments.page` | `"/recentcomments/"` |

## busuanzi

| Field | Default |
| --- | --- |
| `busuanzi` | `false` |

## busuanzi_use

| Field | Default |
| --- | --- |
| `busuanzi_use` | `0` |

## google_adsense

| Field | Default |
| --- | --- |
| `google_adsense.enable` | `false` |
| `google_adsense.auto_ads` | `false` |
| `google_adsense.enable_page_level_ads` | `true` |
| `google_adsense.aside_card` | `true` |
| `google_adsense.post_card` | `true` |
| `google_adsense.post_content` | `true` |
| `google_adsense.js` | `"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"` |
| `google_adsense.client` | `null` |
| `google_adsense.slot` | `null` |

## CDN

| Field | Default |
| --- | --- |
| `CDN.internal` | `"local"` |
| `CDN.third_party` | `"custom"` |
| `CDN.version` | `true` |
| `CDN.custom_format` | `"https://cdn.jsdelivr.net/npm/${name}@${version}/${min_file}"` |
| `CDN.options` | `null` |

## Related guides

[Site configuration](/docs/hexo/configuration/site) · [Advanced configuration](/docs/hexo/configuration/advanced)
