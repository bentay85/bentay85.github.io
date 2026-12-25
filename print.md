---
layout: section
title: "Print: 3D printing"
description: "3D printing projects, from useful household parts to multicolour figures, and the workflows behind them."
pillar: print
permalink: /print/
---
{% assign p_figures = site.posts | where: "slug", "multicolour-figures" | first %}
{% assign p_coloured_print = site.posts | where: "slug", "coloured-3d-print" | first %}

I print things we need and things we love. Around the house I’ve designed pipe clips for our toilet, a wall holder and charging dock for our stick vacuum, and stopper blocks that keep the kitchen appliances from sliding off their shelf. My daughter finds cool prints on YouTube and I make them in the colours she picks: a full-colour Trace-e robot, a multi-part Flygon and a mechanical hand she can control with her fingers are just some of the examples. For myself I print [multicolour figures]({{ p_figures.url | relative_url }}) from games I love, like Cloud, 2B, Mario and Gundam — some made with [turning an image into a coloured 3D print]({{ p_coloured_print.url | relative_url }}). My current printer is a Snapmaker U1.
