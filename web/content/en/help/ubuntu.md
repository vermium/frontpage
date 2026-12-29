---
title: How do I change the mirror in Ubuntu?
description: Replace archive.ubuntu.com/ubuntu with mirror.zyner.org/ubuntu. Then run apt update.
locale: en
slug: ubuntu
category: mirror
order: 4
---

On Ubuntu 24.04 and later the address is in `/etc/apt/sources.list.d/ubuntu.sources`. On older versions it is in `/etc/apt/sources.list`.

Replace the address that ends in `archive.ubuntu.com/ubuntu` with `mirror.zyner.org/ubuntu`. Leave `security.ubuntu.com` as it is.

Then update the package list:

```
sudo apt update
```
