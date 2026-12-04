---
title: "Portfolio"
layout: default
---

# Welcome to my portfolio!

<br>
<br>

## Developer Thomas / DarkBlubje
I'm Thomas, a game developer with a passion for building immersive experiences, from gameplay systems to the engines that power them.

With a background spanning game development, web, and software engineering, I bring a broad technical foundation to every project I work on. I'm currently studying at Breda University of Applied Sciences (BUAS), where I'm working towards becoming an engine and tools developer, someone who operates deep in the intersection of software and hardware to build the systems other developers rely on.

I love diving into the lower levels of how things work: understanding what machines are truly capable of and pushing those boundaries. Whether it's a game mechanic, a custom tool, or a full engine system, I'm driven by the desire to build things from the ground up.

<br>
<br>

<div class="container">

    {% if site.blogs and site.blogs.size > 0 %}
    <h2>Latest Blogs</h2>

    {% assign blogs = site.blogs | sort: "date" | reverse %}
    {% for blog in blogs limit: 3 %}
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
    <br>
    {% endif %}

</div>

<div class="container">
    
    {% if site.projects and site.projects.size > 0 %}
    <h2>Latest Projects</h2>

    {% assign projects = site.projects | sort: "date" | reverse %}
    {% for project in projects limit: 3 %}
        <a href="{{ project.url | relative_url }}" class="container__item">

            <div class="container__item-image">
                <img src="{{ project.icon | relative_url }}" alt="{{ project.title }}">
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
    <br>
    {% endif %}

</div>