---
permalink: /
title: "Ludovic Moncla"
hide_title: true
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---


<div class="intro">
  <strong>Associate Professor in Computer Science</strong>
  <p>INSA Lyon · LIRIS, CNRS UMR 5205</p>
  <a href="/publications/">Browse publications →</a>
  <a href="/research/">Research projects</a>
</div>

I teach at the [Industrial Engineering Department](https://gi.insa-lyon.fr/) <span data-fr="de l’">of </span>[INSA Lyon](https://www.insa-lyon.fr/) and conduct research in the [Data Mining and Machine Learning](https://projet.liris.cnrs.fr/dm2l/) research group at [LIRIS laboratory](https://liris.cnrs.fr/) (UMR 5205 CNRS).



I study how to extract knowledge from text and represent it in knowledge graphs using natural language processing (NLP) and large language models (LLMs). More broadly, I explore how to uncover relationships and patterns in complex, heterogeneous data. I also work at the intersection of geographic information science and the digital humanities.

## Latest news

{% assign recent_talks = site.talks | sort: "date" | reverse %}
<ul class="latest-news">
  {% for entry in recent_talks limit:5 %}
    <li>
      <time datetime="{{ entry.date | date: '%Y-%m-%d' }}">{{ entry.date | date: "%d %b %Y" }}</time>
      <span>
        <a href="{{ entry.url | relative_url }}">{{ entry.title | escape }}</a>
        {% case entry.type %}
          {% when "Conference talk", "Talk", "Invited talk" %}
            {% if entry.venue and entry.venue != blank %}<small> · {{ entry.venue | escape }}</small>{% endif %}
        {% endcase %}
        {% if entry.location != blank %}<small> · {{ entry.location | escape }}</small>{% endif %}
      </span>
    </li>
  {% endfor %}
</ul>

[View all talks & news →](/talks/)

## Research interests

  * Natural Language Processing (NLP)
  * Large Language Models (LLMs)
  * Information Extraction
  * Named Entity Recognition and Linking
  * Knowledge Graph Construction
  * Information Retrieval (IR)
  * Hybrid IR (machine learning and rule-based methods)
  * Geographic Information Science (GIScience)
  * Geographical Information Retrieval (GIR)
  * Geoparsing and Toponym Disambiguation
  * Digital Humanities
{: .topics}

<div class="home-paths">
<section markdown="1">

## Research responsibilities
{: #research}

2023 – present
: **Co-organizer** of the International Workshop on Geographic Information Extraction from Texts ([GeoExT](https://geo-ext.github.io/)) at ECIR.

2022 – present
: **Editorial board member** <span data-fr="de la revue">of the</span> [International Journal of Geographical Information Science](https://www.tandfonline.com/toc/tgis20/current) (IJGIS).

2024 – 2026
: **Scientific committee member** <span data-fr="du">of</span> [Consortium-HN ARIANE](https://cst-ariane.huma-num.fr/)

2022 – 2026
: **Work package leader** <span data-fr="">for</span> [Modeling and Digital Humanities](https://aslan.universite-lyon.fr/modeling-and-digital-humanities/) <span data-fr="du">at</span> [LabEx ASLAN](https://aslan.universite-lyon.fr/)

2020 – 2026
: **Co-leader** <span data-fr="du groupe de travail">of the</span> [Humanités Numériques Spatialisées](https://hns-magis.github.io/) working group of [CNRS GdR MAGIS](https://gdr-magis.cnrs.fr/), with [C. Brando](http://crh.ehess.fr/index.php?5088)

2023 – 2025
: **Scientific committee member** <span data-fr="du">of the</span> [RAPIDO project](https://www.ouvrirlascience.fr/rapido/).

2024
: **Expert evaluator** for the French National Research Agency (ANR), evaluation committee CE38.

2019 – 2023
: **Co-organizer** of the ACM SIGSPATIAL [Workshop on Geospatial Humanities](https://ludovicmoncla.github.io/sigspatial-geohumanities-2023/) (GeoHumanities).

[View more](/cv/)

</section>
<section markdown="1">

## Teaching responsibilities
{: #teaching}

2027 – present
: **Study abroad co-coordinator** for the Industrial Engineering Department at INSA Lyon

2025 – present
: **Member of the Industrial Engineering Department Steering Committee** of INSA Lyon

2025 – present
: **Educational representative** of the Industrial Engineering Department for INSA Lyon’s ATENA unit, contributing to the coordination and development of teaching practices and educational initiatives.

2025 – present
: **Coordinator of the competency-based assessment initiative** within the Industrial Engineering Department, contributing to the development and implementation of competency-based evaluation practices.

2024 – present
: **JupyterLab Server Administrator** for Computer Science Teaching

2021 – 2025
: **Elected member** of the Industrial Engineering Department Council at INSA Lyon.

[View more](/cv/)

</section>
</div>

## Research affiliations

- **[DM2L](https://projet.liris.cnrs.fr/dm2l/)** · Team member at [LIRIS](https://liris.cnrs.fr/)
- **[SciDoLySE](http://scidolyse.ens-lyon.fr/)** · Research group member
- **[ObTIC](https://obtic.sorbonne-universite.fr/)** · Team member at Sorbonne University
{: .topics}

## Current and upcoming research projects

{% include project-timeline.html status="current" %}

[View all research projects →](/research/)

## Contact

<address>
  INSA Lyon, <br />LIRIS (UMR 5205 CNRS)<br />Campus La Doua, Batiment Blaise Pascal, 7 avenue Jean Capelle<br /> 69100 Villeurbanne cedex, France<br />
</address>
{: .notice}

<iframe title="INSA Lyon campus map" style="display: block; width: 100%; border: 0;" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.481417854576!2d4.870745851930728!3d45.78158217900327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eaa02ad01fd9%3A0x3cfbadbc3e32d82d!2sINSA+Lyon+-+D%C3%A9partement+InFormatique!5e0!3m2!1sfr!2sfr!4v1554385305389!5m2!1sfr!2sfr" height="450" allowfullscreen="allowfullscreen"></iframe>


