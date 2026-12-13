---
title: "Sidebar and footer"
description: "Configure the sidebar for home, posts, and pages."
---

# Sidebar and footer

Merge the example fields into your existing `site.config.ts`, keeping your own content.

```ts
// site.config.ts
import { defineSolitudeConfig } from './src/config';

export default defineSolitudeConfig({
  theme: {
    aside: {
      home: { noSticky: 'about', Sticky: 'allInfo' },
      post: { noSticky: 'about', Sticky: 'newestPost,allInfo' },
      page: { noSticky: 'about', Sticky: 'newestPost,allInfo' },
      my_card: {
        author: { img: '/img/logo.png' },
        description: 'Notes from everyday life.',
        content: 'Welcome to my blog.',
      },
    },
    footer: { information: { right: [{ name: 'RSS', url: '/index.xml' }] } },
  },
});
```

`noSticky` and case-sensitive `Sticky` contain comma-separated module names: `about`, `newestPost`, `newest_comment`, and `allInfo`. Recent comments require a service. Some special page layouts omit the sidebar.

## Related guides

[Configuration reference](/docs/astro/reference/configuration) · [Front matter](/docs/astro/content-writing/front-matter)
