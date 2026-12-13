---
title: "First Run"
description: "Generate a Solitude 4 site and verify its modules load correctly."
---

# First Run

## Start the local server

```bash
hexo clean
hexo generate
hexo server
```

Open the URL printed by Hexo, normally `http://localhost:4000`.

## Verify the result

- The homepage uses Solitude and static assets return no 404 responses.
- The browser console has no ES module, configuration JSON, or dynamic import errors.
- `_config.yml` contains `theme: solitude` and `_config.solitude.yml` exists.
- Search, comments, music, and other disabled modules are not requested unnecessarily.

After the base site works, configure identity, navigation, the homepage, the sidebar, and posts in that order. Add search and comments after their external services are ready.

## Related guides

[Continue reading](/docs/hexo/deployment/build)
