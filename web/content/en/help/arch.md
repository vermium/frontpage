---
title: How do I change the mirror in Arch Linux?
description: Add mirror.zyner.org/archlinux/$repo/os/$arch above the other Server lines. Then run pacman -Syy.
locale: en
slug: arch
category: mirror
order: 2
---

The address is in `/etc/pacman.d/mirrorlist`.

Add this line above the other `Server` lines:

```
Server = https://mirror.zyner.org/archlinux/$repo/os/$arch
```

Then update the package list:

```
sudo pacman -Syy
```
