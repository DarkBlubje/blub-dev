---
title: "Blogs"
layout: default
---

# Blog Posts

<div class="container">

    {% assign blogs = site.blogs | sort: "date" | reverse %}
    {% for blog in blogs %}
        <a href="{{ blog.url | relative_url }}" class="container__item">

            <div class="container__item-image">
                <img src="{{ blog.icon | relative_url }}" alt="{{ blog.title }}">
            </div>

            <div class="container__item-description">
                <div class="container__item-header">
                    <h3 class="container__item-title">{{ blog.title }}</h3>
                    <span class="container__item-date">{{ blog.date | date: "%d/%m/%Y" }}</span>
                </div>

                <p class="container__item-text">{{ blog.description }}</p>

                {% if blog.tags %}
                    <div class="container__item-tags">
                        {% for tag in blog.tags %}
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