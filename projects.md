---
title: "Projects"
layout: default
---

# Projects

<div class="container">

    {% assign projects = site.projects | sort: "date" | reverse %}
    {% for project in projects %}
        <a href="{{ project.url | relative_url }}" class="container__item">

            <div class="container__item-image">
                <img src="{{ project.icon | relative_url  }}" alt="{{ project.title }}">
            </div>

            <div class="container__item-description">
                <div class="container__item-header">
                    <h3 class="container__item-title">{{ project.title }}</h3>
                    <span class="container__item-date">{{ project.date | date: "%d/%m/%Y" }}</span>
                </div>

                <p class="container__item-text">{{ project.description }}</p>

                {% if project.tags %}
                    <div class="container__item-tags">
                        {% for tag in project.tags %}
                            <span class="container__item-tag">{{ tag }}</span>
                        {% endfor %}
                    </div>
                {% endif %}
            </div>

            <div class="container__item-arrow">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </div>
        </a>
    {% endfor %}

</div>