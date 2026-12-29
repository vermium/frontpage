---
title: Hur byter jag spegel i Ubuntu?
description: Byt ut archive.ubuntu.com/ubuntu mot mirror.zyner.org/ubuntu. Kör sedan apt update.
locale: sv
slug: ubuntu
category: mirror
order: 4
---

På Ubuntu 24.04 och senare står adressen i `/etc/apt/sources.list.d/ubuntu.sources`. På äldre versioner står den i `/etc/apt/sources.list`.

Byt ut adressen som slutar på `archive.ubuntu.com/ubuntu` mot `mirror.zyner.org/ubuntu`. Lämna `security.ubuntu.com` som den är.

Uppdatera sedan paketlistan:

```
sudo apt update
```
