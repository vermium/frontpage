---
title: Vi byter sökväg för vår mirror
description: Sökvägen byts från /mirror/ till roten.
date: "2026-08-24"
author: Axel Olausson Holtenäs
locale: sv
slug: mirror-path
cover: i-ph-folder-fill
timeline: Vi byter sökväg för vår mirror, från /mirror/ till roten.
tags:
  - mirror
---

Vi byter sökväg för vår mirror. `/mirror` avvecklas.

| Sökväg | Exempel |
| --- | --- |
| **Tidigare** | `mirror.zyner.org/mirror/archlinux` |
| **Ny** | `mirror.zyner.org/archlinux` |

Vår mirror nås nu via följande protokoll:

| Protokoll | Adress |
| --- | --- |
| HTTP | [http://mirror.zyner.org](http://mirror.zyner.org) |
| HTTPS | [https://mirror.zyner.org](https://mirror.zyner.org) |
| rsync | [rsync://mirror.zyner.org](rsync://mirror.zyner.org) |

::note
Båda sökvägarna fungerar för närvarande, men vi kan inte garantera att den tidigare fortsätter att fungera. Uppdatera därför sökvägen på dina maskiner.
::

Vi gör ändringen eftersom vissa distributioner, däribland Debian, förutsätter sökvägen `/debian`. Då fyller prefixet `/mirror` ingen funktion. I roten blir det också lättare att se vad som finns.

Ny mirror kan efterfrågas via e-post till [ops@zyner.org](mailto:ops@zyner.org).
