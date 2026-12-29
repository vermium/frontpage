---
title: How do I change the mirror in Alpine?
description: Replace dl-cdn.alpinelinux.org/alpine with mirror.zyner.org/alpine. Then run apk update.
locale: en
slug: alpine
category: mirror
order: 5
---

The address is in `/etc/apk/repositories`.

Replace `dl-cdn.alpinelinux.org/alpine` with `mirror.zyner.org/alpine`.

Then update the package list:

```
apk update
```
