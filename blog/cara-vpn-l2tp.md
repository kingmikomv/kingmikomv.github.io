---
title: Cara Membuat VPN L2TP Server di MikroTik Lengkap
date: 2025-01-02
image: blog/img/vpn-l2tp.jpg
---

## Apa itu L2TP?

L2TP (Layer 2 Tunneling Protocol) adalah protokol VPN yang umum digunakan untuk menghubungkan router-client atau remote user ke jaringan pusat.  
Kelebihannya adalah mudah dikonfigurasi dan bisa memakai IPSEC untuk keamanan ekstra.

![Ilustrasi L2TP](https://picsum.photos/seed/l2tp1/800/400)

---

## Konfigurasi L2TP Server

Berikut konfigurasi dasar L2TP server di MikroTik:

![Konfigurasi L2TP Server](https://picsum.photos/seed/l2tp2/800/400)

```shell
/interface l2tp-server server
set enabled=yes use-ipsec=yes ipsec-secret=password123 default-profile=default
