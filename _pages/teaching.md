---
layout: archive
title: "Teaching"
permalink: /teaching/
author_profile: true
schools:
  insa:
    name: INSA Lyon
    department: Industrial Engineering Department
    url: https://gi.insa-lyon.fr
  lyon2:
    name: Université Lumière Lyon 2
    department: Master Géomatique / Géographies numériques
    url: https://mastergeonum.org/programme/
  navale:
    name: École navale
    department: Département formation scientifique (informatique)
    url: https://www.ecole-navale.fr
  pau:
    name: Université de Pau et des Pays de l’Adour
    department: Computer Science Department
    url: https://www.univ-pau.fr/fr/index.html
---

{% assign current = site.data.courses | where_exp: "course", "course.end == nil" %}
{% assign past = site.data.courses | where_exp: "course", "course.end != nil" %}
<div class="teaching">
  <h1 class="page__title">Teaching</h1>
  <nav aria-label="Course lists">
    <a href="#list-of-current-teaching">Current courses <strong>{{ current.size }}</strong></a>
    <a href="#past-teaching">Past courses <strong>{{ past.size }}</strong></a>
  </nav>
  <h2 id="list-of-current-teaching">Current courses</h2>
  {% assign groups = current | group_by: "school" %}
  {% for group in groups %}
    {% assign school = page.schools[group.name] %}
    <h3>{{ school.name }} · <a href="{{ school.url }}">{{ school.department }}</a></h3>
    {% include course-list.html courses=group.items %}
  {% endfor %}
  <h2 id="past-teaching">Past courses</h2>
  {% assign groups = past | group_by: "school" %}
  {% for group in groups %}
    {% assign school = page.schools[group.name] %}
    {% assign first_year = group.items | map: "start" | sort | first %}
    {% assign last_year = group.items | map: "end" | sort | last %}
    <details>
      <summary>{{ school.name }} <span>{{ first_year }}–{{ last_year }} · {{ group.items.size }} {% if group.items.size == 1 %}course{% else %}courses{% endif %}</span></summary>
      <a href="{{ school.url }}">{{ school.department }}</a>
      {% include course-list.html courses=group.items %}
    </details>
  {% endfor %}
</div>
