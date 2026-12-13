---
title: "Equipment Page"
description: "Publish an equipment or toolkit page from grouped YAML data."
---

# Equipment Page

## Create the page

Create `content/equipment/_index.md`:

```yaml
---
title: Equipment Page
type: kit
data: kit
---
```

Each group has a name and optional description. Items can provide a name, specification, description, image, and detail link.

## Example

```yaml
groups:
  - name: Productivity
    description: Tools used every day
    items:
      - name: Example device
        specification: Model
        description: Why it is useful
        image: /img/device.webp
```


## Related guides

[Continue reading](/docs/hugo/configuration/navigation)
