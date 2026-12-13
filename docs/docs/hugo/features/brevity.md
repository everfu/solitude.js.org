---
title: "Brevity Page"
description: "Publish short updates from data/brevity.yaml."
---

# Brevity Page

## Create the page

Create `content/brevity/_index.md`:

```yaml
---
title: Brevity Page
type: brevity
data: brevity
---
```

Entries may include a date, content, location, images, links, music, or video. Configure the public page URL and optional home summary under `params.solitude.brevity`.

## Example

```yaml
items:
  - date: 2026-08-26T10:00:00+08:00
    content: Solitude Hugo documentation is online.
    location: Project repository
    image: [/img/update.webp]
```


## Related guides

[Continue reading](/docs/hugo/configuration/navigation)
