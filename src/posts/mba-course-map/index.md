---
title: "MBA in Software Engineering: a map of the course"
short: A map of the course
dek: "What the USP/Esalq MBA covers, when, and which notes are out. The entry point to Class notes."
description: "The MBA in Software Engineering at USP/Esalq: its timeline and rules, every subject on a map of a software system, and the plan for the Class notes series."
date: 2026-11-28
model: hub
topics: [career]
series: Class notes
doodles: true
ogDoodle: notes-book
writtenFrom: "the course's public pages and his own notes"
aiHelp: "Claude helped with research and review."
updated: 2026-11-28
status:
  now: "Cloud computing, part II on 3 Dec"
  next: ""
log:
  - { date: 2026-11-28, text: "Page created: the course, the plan, the map and the class dates scheduled up to February 2027." }
layers:
  people: { name: "People and product", what: "what to build, for whom, within which rules" }
  code: { name: "Code and design", what: "how the code is shaped, tested and written" }
  services: { name: "Services and APIs", what: "how the parts talk to each other" }
  data: { name: "Data and AI", what: "where data lives and what learns from it" }
  platform: { name: "Platform and operations", what: "where it runs, what it costs, how it is watched" }
modules:
  - name: Leveling bootcamp
    short: Bootcamp
    when: 22 Oct to 9 Nov 2026
    items:
      - { t: "Containers with Docker", l: platform, c: "22 Oct 2026" }
      - { t: "Frontend development", l: code, c: "26 and 29 Oct 2026" }
      - { t: "Backend development", l: code, c: "5 and 9 Nov 2026" }
  - name: "Module 1: Management and Cloud"
    short: Module 1
    when: from 12 Nov 2026
    items:
      - { t: "Cloud computing (IaaS, PaaS, SaaS)", l: platform, c: "25 Nov and 3 Dec 2026" }
      - { t: "Container orchestration (Kubernetes)", l: platform, c: "10 Dec 2026, 21 Jan 2027" }
      - { t: "Microservices", l: services }
      - { t: "Serverless", l: services }
      - { t: "DevOps", l: platform }
      - { t: "Infrastructure as code", l: platform, c: "11 and 18 Feb 2027" }
      - { t: "FinOps", l: platform, c: "19 Nov 2026" }
      - { t: "Information security", l: platform }
      - { t: "Agile methods (Scrum, Kanban, XP)", l: people, c: "28 Jan and 4 Feb 2027" }
      - { t: "User experience (UX)", l: people, c: "12 Nov 2026" }
  - name: "Module 2: Data and Business"
    short: Module 2
    when: dates to be set
    items:
      - { t: "Relational databases", l: data }
      - { t: "Non-relational databases", l: data }
      - { t: "RAG and vector databases", l: data }
      - { t: "Orchestrating AI agents", l: data }
      - { t: "Machine learning techniques", l: data }
      - { t: "AI applied to products", l: people }
      - { t: "Data protection law (LGPD)", l: people }
      - { t: "Leading technology projects", l: people }
  - name: "Module 3: Development"
    short: Module 3
    when: dates to be set
    items:
      - { t: "Clean Architecture", l: code }
      - { t: "Domain-driven design (DDD)", l: code }
      - { t: "Event Storming", l: code }
      - { t: "Test-driven development (TDD)", l: code }
      - { t: "Design patterns", l: code }
      - { t: "AI-assisted development", l: code }
      - { t: "Spec-driven development with AI", l: code }
      - { t: "APIs", l: services }
      - { t: "Queues", l: services }
      - { t: "Monitoring and observability", l: platform }
---

This page opens Class notes, a series that follows the MBA in Software Engineering at the University of São Paulo (USP), one subject at a time. It is the map of the series: what the course asks, when things happen, where each of the 31 planned subjects sits in a software system, and which notes are out. It changes as the course goes on; the [log](#log) at the end says what changed.

## The course at a glance

The class started in October 2026 and has 18 months of classes before the final project ({% ref "fig-timeline" %}). Classes are scheduled a few weeks ahead, about one a week, and most subjects take two classes (part I and part II). The dates scheduled so far, up to February 2027, are in {% ref "tab-plan" %}.

<figure id="fig-timeline">
<svg class="sketch timeline-sketch" viewBox="0 0 640 190" role="img" aria-labelledby="fig-timeline-t">
<title id="fig-timeline-t">Timeline: classes from October 2026 to about April 2028, up to three more months for holidays, then the Business Case. The modules run in order: bootcamp, Module 1, Module 2, Module 3.</title>
<path d="M40 92 C200 90 420 94 610 91" stroke="var(--ink)"/>
<path d="M603 86 L611 91 L603 97" stroke="var(--ink)"/>
<rect x="40" y="70" width="425" height="20" rx="3" fill="var(--kraft)" opacity=".55"/>
<rect x="465" y="70" width="71" height="20" rx="3" fill="none" stroke="var(--kraft-dark)" stroke-dasharray="4 4"/>
<rect x="95" y="70" width="31" height="20" fill="var(--paper)"/>
<text x="110" y="58" text-anchor="middle" class="hand">recess</text>
<path d="M40 64 V100 M111 86 V97 M252 86 V97 M394 86 V97 M465 64 V100 M536 64 V100" stroke="var(--ink-soft)"/>
<text x="40" y="122" text-anchor="middle" class="code">Oct 2026</text>
<text x="252" y="122" text-anchor="middle" class="code">Jul 2027</text>
<text x="465" y="122" text-anchor="middle" class="code">Apr 2028</text>
<text x="252" y="58" text-anchor="middle">18 months of classes</text>
<text x="500" y="58" text-anchor="middle" class="hand">+ up to 3</text>
<text x="575" y="122" text-anchor="middle">Business Case</text>
<path d="M85 140 C84 128 85 112 85 100" stroke="var(--accent)"/>
<path d="M80 106 L85 98 L90 106" stroke="var(--accent)"/>
<text x="92" y="158" class="hand">this page, 28 Nov 2026</text>
<text x="60" y="184">bootcamp → Module 1 → Module 2 → Module 3</text>
<text x="470" y="184" class="hand">dated up to Feb 2027</text>
</svg>
<figcaption>The course on a time line, placed by month. The gap is the year-end recess (11 December to 20 January); the dashed box is the extra time holidays can add.</figcaption>
</figure>

{% ref "tab-course" %} sums up the rules, from the [official page](https://mbauspesalq.com/en/courses/mba-in-software-engineering) and the course brochure.

<figure id="tab-course" data-kind="table">
<div class="table-wrap" role="region" aria-label="The course in one table" tabindex="0"><table>
<thead><tr><th>Item</th><th>How it works</th></tr></thead>
<tbody>
<tr><td>Institution</td><td>USP. The program is run by Esalq, USP's "Luiz de Queiroz" College of Agriculture, in Piracicaba</td></tr>
<tr><td>Kind of course</td><td>{% term "t-lato", "Lato sensu" %} specialization, online. The certificate is issued by USP/Esalq</td></tr>
<tr><td>Classes</td><td>Online at 7 p.m. (Brasília time), about one a week, and recorded to watch later. Each class has its test; talks are extra, with no test</td></tr>
<tr><td>Languages</td><td>No official programming language; JavaScript and Python come first</td></tr>
<tr><td>After each subject</td><td>An online test: 10 multiple-choice questions, open for three weeks, three attempts, the best one counts</td></tr>
<tr><td>To pass</td><td>A final average of at least 7 out of 10, and at least 75% attendance, counted by the tests taken</td></tr>
<tr><td>Final project</td><td>A Business Case: a real technical or business problem, advised and presented online to a USP/Esalq board</td></tr>
</tbody>
</table></div>
<figcaption>The rules of the MBA in Software Engineering at USP/Esalq, from its official page and brochure.</figcaption>
</figure>

{% termcard "t-lato", "Lato sensu", "https://www.insper.edu.br/pt/cursos/pos-graduacao/diferenca-pos-graduacao-lato-sensu-stricto-sensu", "the difference, explained by Insper (Portuguese)" %}In Brazil, a graduate course that grants a specialization certificate, such as an MBA. Master's and doctoral degrees are the other kind, stricto sensu.{% endtermcard %}

## From class to note

Each subject goes through the same three steps ({% ref "fig-loop" %}). The third one happens here.

<figure id="fig-loop">
<ol class="strip three" aria-label="From class to note">
<li><b>The class</b>Recorded lectures, many with a practical part: the course page says students build software in class, from design to tests.</li>
<li><b>The test</b>Ten questions, open for three weeks. The best of three attempts counts, and taking it counts as attendance.</li>
<li><b>The note</b>What the subject covers, the ideas worth keeping and something to try. When the class builds something, the note links to the code.</li>
</ol>
<figcaption>From class to note. Each note ends with a link back to this map.</figcaption>
</figure>

## The map

A list of 31 subjects is hard to hold in mind. {% ref "fig-course-map" %} places each one by module (the columns) and by the layer of a software system it deals with (the rows), from the people who decide what to build down to the machines that run it. Each dot is a subject, and it fills in when its note is out.

{% mnote %}Six of Module 1's ten subjects sit on the platform row.{% endmnote %}

<figure id="fig-course-map">
<div class="taped lab" data-island="course-map">
<p class="question">Where does each subject sit?</p>
<ol class="fig-steps js-only">
<li><span>Choose a cell to see its subjects.</span></li>
</ol>
<div class="stage">
<div class="dot-map" role="group" aria-label="Subjects by module and layer">
<span></span>{% for m in modules %}<span class="col-head">{{ m.short }}</span>{% endfor %}
{%- for key, layer in layers %}
<span class="row-head"><b>{{ layer.name }}</b>{{ layer.what }}</span>
{%- for m in modules %}{% set cell = m.items | where("l", key) %}
<button type="button" class="cell" data-names="{% for i in cell %}{{ i.t }}{% if not loop.last %}; {% endif %}{% endfor %}" data-where="{{ m.short }}, {{ layer.name }}" aria-label="{{ m.short }}, {{ layer.name }}: {{ cell | length }} subjects"{% if not cell | length %} disabled{% endif %}>{% for i in cell %}<i class="dot{% if i.url %} out{% endif %}" title="{{ i.t }}"></i>{% endfor %}</button>
{%- endfor %}
{%- endfor %}
</div>
</div>
<div class="fig-foot js-only"><output>No cell chosen.</output><button type="button" class="restart" data-action="clear">clear</button></div>
</div>
<figcaption>Every subject as a dot, by module and layer. Filled dots have a note. The layers are this series' way of reading the plan; the course does not use them.</figcaption>
</figure>

The weight is uneven. Module 1 is mostly platform: where software runs and what that costs. Module 3 is mostly code. AI appears in three rows: as data infrastructure (RAG, agents), as a product feature and as a way of writing code.

{% ref "tab-plan" %} is the same plan as a list, with the date of each class and a link to each note once it is out. Notes you have marked "read it" or better on this browser get a tick.

<figure id="tab-plan" data-kind="table">
<div class="table-wrap" role="region" aria-label="The plan of the course and its notes" tabindex="0"><table class="plan" id="course-plan">
<thead><tr><th>Subject</th><th>Layer</th><th>Class</th><th>Note</th></tr></thead>
{%- for m in modules %}
<tbody>
<tr class="group"><th colspan="4" scope="rowgroup">{{ m.name }}<span>{{ m.items | length }} subjects · {{ m.when }}</span></th></tr>
{%- for i in m.items %}
<tr data-layer="{{ i.l }}"><td>{{ i.t }}</td><td>{{ layers[i.l].name }}</td>{% if i.c %}<td>{{ i.c }}</td>{% else %}<td class="unset">to be set</td>{% endif %}{% if i.url %}<td data-path="{{ i.url }}"><a href="{{ i.url }}">read</a></td>{% elif i.n %}<td>{{ i.n }}</td>{% else %}<td class="unset">planned</td>{% endif %}</tr>
{%- endfor %}
</tbody>
{%- endfor %}
</table></div>
<figcaption>The plan published for this class, which may change.</figcaption>
</figure>

## The final project

<p class="has-doodle">{% doodle "creativity-idea-bulb", "-3.4rem", ".2rem", "-8deg", "3rem" %}The Business Case closes the course. It takes a real problem, technical or from a business, and works it through with an advisor, ending in a presentation to a USP/Esalq board by video call. The first class about it is scheduled for 16 February 2027, and the system where the work is written is not open yet. The topic is still open [confirm]. Once it is chosen, it gets its own posts in this series.</p>

## Words used in this series

<dl>
<dt>IaaS, PaaS, SaaS</dt>
<dd>Three ways to rent computing: raw machines (infrastructure), a place to run your code without managing machines (platform), or finished software used over the web.</dd>
<dt>Infrastructure as code</dt>
<dd>Servers, networks and permissions described in files kept in version control, so the setup can be reviewed and recreated like code.</dd>
<dt>FinOps</dt>
<dd>The practice of tracking and planning what cloud services cost, shared between engineering and finance.</dd>
<dt>RAG</dt>
<dd>Retrieval-augmented generation: before a language model answers, the system looks up relevant documents and adds them to the question.</dd>
<dt>Domain-driven design</dt>
<dd>Shaping the code around the language and the rules of the business it serves, worked out with the people who know that business.</dd>
<dt>Event Storming</dt>
<dd>A workshop where people map a business process as a timeline of events on sticky notes, often the first step of domain-driven design.</dd>
<dt>Test-driven development</dt>
<dd>Writing a failing test first, then the code that makes it pass, then cleaning up, in short cycles.</dd>
<dt>LGPD</dt>
<dd>Brazil's General Data Protection Law (Law 13.709/2018), which sets the rules for handling personal data.</dd>
</dl>

## Official pages

- [MBA in Software Engineering](https://mbauspesalq.com/en/courses/mba-in-software-engineering): the program, the rules and the faculty.
- [Esalq](https://www.esalq.usp.br/): the USP school behind the program.

## Log

<ol class="log" id="log" reversed>
{%- for e in log %}
<li><time datetime="{{ e.date | isoDate }}">{{ e.date | readableDate }}</time> {{ e.text }}</li>
{%- endfor %}
</ol>
