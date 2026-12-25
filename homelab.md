---
layout: section
title: "Homelab: storage and home automation"
description: "Storage, smart devices and small scripts for home automation."
pillar: homelab
permalink: /homelab/
---
{% assign p_smart_clock = site.posts | where: "slug", "smart-clock" | first %}
{% assign p_homescreen = site.posts | where: "slug", "phone-homescreen-lights-fan" | first %}
{% assign p_storage = site.posts | where: "slug", "tiered-storage-pool" | first %}

Some projects are about the machine's plumbing, like [tiered storage pools]({{ p_storage.url | relative_url }}). Others exist purely for comfort at home, like the [smart clock that turns on my TV]({{ p_smart_clock.url | relative_url }}) and the [buttons on my phone's homescreen that run my room lights and fan]({{ p_homescreen.url | relative_url }}).
