---
title: What is included in the virtual machine?
description: Your own server with 4 threads, 16 GB of memory, 160 GB of SSD storage and dedicated IP addresses. It is included in the membership.
locale: en
slug: virtual-machine
category: resources
order: 7
---

| Resource | You get |
| --- | --- |
| Processor | 4 threads |
| Memory | 16 GB |
| Boot disk | 32 GB |
| Data disk | 128 GB |
| IPv4 | 1 dedicated address |
| IPv6 | Your own /56 network |

## Operating system

In the [application](/join) you choose Debian 13 or write which other Linux or BSD distribution you want.

## What can I run?

For example a web server, a chat platform or a password manager. There are more suggestions at [selfh.st/apps](https://selfh.st/apps/). If you are new to this, other members are happy to help.

## Which ports are blocked?

Only outgoing traffic on port 25. It is used to send email directly to other mail servers. You can still receive email.

If you want to send email from your server, you can use an SMTP relay on port 587 or 465, for example [SMTP2GO](https://www.smtp2go.com/).

## Your own network with BGP

The association has AS number [AS199656](https://bgp.tools/as/199656) and can give you IPv4 and IPv6 transit. Email [ops@zyner.org](mailto:ops@zyner.org).
