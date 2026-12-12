---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

{% include base_path %}

[XML sitemap]({{ base_path }}/sitemap.xml)

<h2>Pages</h2>
<ul>
  <li><a href="{{ base_path }}/#home">Home</a></li>
  {% for link in site.data.navigation.main %}
    <li><a href="{{ base_path }}/#{{ link.section }}">{{ link.title | escape }}</a></li>
  {% endfor %}
</ul>
