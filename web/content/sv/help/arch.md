---
title: Hur byter jag spegel i Arch Linux?
description: Byt ut Server-raden mot mirror.zyner.org/archlinux/$repo/os/$arch. Kör sedan pacman -Syy.
locale: sv
slug: arch
category: mirror
order: 2
---

Adressen står i `/etc/pacman.d/mirrorlist`.

Byt ut den aktiva `Server`-raden mot:

```
Server = https://mirror.zyner.org/archlinux/$repo/os/$arch
```

Uppdatera sedan paketlistan:

```
sudo pacman -Syy
```
