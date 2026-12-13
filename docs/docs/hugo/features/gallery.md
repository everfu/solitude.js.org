---
title: "Gallery"
description: "Compose responsive galleries with Solitude Hugo shortcodes."
---

# Gallery

## Add it to content

Use `gallery` as the container, `galleryItem` for each image, and `galleryGroup` for a linked collection cover. Images should include meaningful alt text.

## Example

```html
{{< gallery columns="2" >}}
{{< galleryItem src="/img/one.webp" alt="First image" >}}
{{< galleryItem src="/img/two.webp" alt="Second image" >}}
{{< /gallery >}}
```


## Related guides

[Continue reading](/docs/hugo/configuration/navigation)
