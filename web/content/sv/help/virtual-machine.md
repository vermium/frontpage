---
title: Vad ingår i den virtuella maskinen?
description: En egen server med 4 trådar, 16 GB minne, 160 GB SSD-lagring och egna IP-adresser. Den ingår i medlemskapet.
locale: sv
slug: virtual-machine
category: resources
order: 7
---

| Resurs | Du får |
| --- | --- |
| Processor | 4 trådar |
| Minne | 16 GB |
| Bootdisk | 32 GB |
| Datadisk | 128 GB |
| IPv4 | 1 egen adress |
| IPv6 | Eget /56-nät |

## Operativsystem

I [ansökan](/sv/join) väljer du Debian 13 eller skriver vilken annan Linux- eller BSD-distribution du vill ha.

## Vad kan jag köra?

Till exempel en webbserver, en chattplattform eller en lösenordshanterare. Fler förslag finns på [selfh.st/apps](https://selfh.st/apps/). Är du ny hjälper andra medlemmar dig gärna.

## Vilka portar är blockerade?

Bara utgående trafik på port 25. Den används för att skicka e-post direkt till andra e-postservrar. Du kan fortfarande ta emot e-post.

Vill du skicka e-post från din server kan du använda ett SMTP-relä på port 587 eller 465, till exempel [SMTP2GO](https://www.smtp2go.com/).

## Eget nät med BGP

Föreningen har AS-nummer [AS199656](https://bgp.tools/as/199656) och kan ge dig transit för IPv4 och IPv6. Mejla [ops@zyner.org](mailto:ops@zyner.org).
