---
title: "Navigation"
description: "Configure menus, groups, right-side actions, and the context menu."
icon: "Navigation"
---

# Navigation

## Navigation bar

```yaml [_config.solitude.yml]
nav:
  group:
    Project:
      Solitude: https://github.com/everfu/hexo-theme-solitude || /img/pwa/favicon.png
  menu:
    Home: /
    Posts:
      Archives: /archives/ || fas fa-folder-closed
      Categories: /categories/ || fas fa-clone
      Tags: /tags/ || fas fa-tags
  right:
    random: true
    custom:
      - name: About
        url: /about/
        icon: fas fa-user
        id: about-button
```

The value before `||` is a URL and the value after it is an icon. Nested menu objects create dropdown groups.

## Context menu

```yaml [_config.solitude.yml]
right_menu:
  enable: true
  ctrlOriginalMenu: true
  custom_list:
    - name: Random post
      click: Solitude.randomPost()
      id: menu-random-post
      icon: fas fa-tower-broadcast
```

Use the [Browser API](/docs/hexo/configuration/browser-api) for custom actions. Legacy global calls are not public extension contracts in Solitude 4.

## Related guides

[Configuration reference](/docs/hexo/reference/configuration)
