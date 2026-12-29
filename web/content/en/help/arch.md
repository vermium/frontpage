---
title: How do I change the mirror in Arch Linux?
description: Replace the Server line with mirror.zyner.org/archlinux/$repo/os/$arch. Then run pacman -Syy.
locale: en
slug: arch
category: mirror
order: 2
---

The address is in `/etc/pacman.d/mirrorlist`.

Replace the active `Server` line with:

```
Server = https://mirror.zyner.org/archlinux/$repo/os/$arch
```

Then update the package list:

```
sudo pacman -Syy
```
