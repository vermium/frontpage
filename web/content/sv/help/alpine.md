---
title: Hur byter jag spegel i Alpine?
description: Byt ut dl-cdn.alpinelinux.org/alpine mot mirror.zyner.org/alpine. Kör sedan apk update.
locale: sv
slug: alpine
category: mirror
order: 5
---

Adressen står i `/etc/apk/repositories`.

Byt ut `dl-cdn.alpinelinux.org/alpine` mot `mirror.zyner.org/alpine`.

Uppdatera sedan paketlistan:

```
apk update
```
