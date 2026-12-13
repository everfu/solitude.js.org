---
title: "Message Page"
description: "Create a dedicated message page backed by the active comment provider."
---

# Message Page

## Create the page

Create `content/message/_index.md`:

```yaml
---
title: Message Page
type: message
---
```

Set `comment: true` on the page and configure exactly one supported comment provider. Optional envelope animation is controlled by `params.solitude.envelope` and its `page` URL.

## Example

```yaml
---
title: Message Board
type: message
comment: true
---
```


## Related guides

[Continue reading](/docs/hugo/configuration/navigation)
