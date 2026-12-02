---
title: "Get in the CV, Shinji: five steps to a CV with AI"
code: cvbot
short: A CV with AI
dek: "What goes in a CV, and how to write one with an AI chat without letting it invent anything, shown through a fictional pilot out of a job."
description: "What a CV should include and how to write a one-page CV in five steps with an AI chat and Overleaf, or an AI assistant, shown through a fictional job seeker."
date: 2026-11-28
unlisted: true
model: guide
topics: [career, ai]
repo: https://github.com/felipiadenildo/cv-with-ai
doodles: true
learn:
  - which sections a CV has, and what to leave out
  - the five steps, in a chat or with an assistant
  - how to keep the AI from inventing facts
prereqs:
  - text: a job posting you would apply to
  - text: any AI chat (a free plan works)
    url: "#ai-chats-and-assistants"
---

<p class="has-doodle"><span class="doodle sticker-doodle" style="--src: url(/blog/cv-with-ai/images/sdat.svg); --x: 1.2rem; --y: -.4rem; --rot: 8deg; --size: 4.2rem" aria-hidden="true"></span>Shinji Ikari piloted Evangelion Unit-01 for eleven years. Then the program closed, and at 25 he had never written a CV. His first draft, typed on his phone, had one line: "Saved the world, several times." He is fictional, but his problems are common: work that sounds odd outside its field, a part of it that is classified, a hobby he was not sure about, and the urge to round everything up. This guide shows what goes in a CV and how he wrote his own with an AI's help, using [cv-with-ai](https://github.com/felipiadenildo/cv-with-ai), an open {% term "t-latex", "LaTeX" %} template with instructions any AI can follow.</p>

<figure id="cvbot-fig-robot">
<div class="taped"><img src="/cv-with-ai/images/get-in-the-robot.jpg" alt="Fan art of the famous scene: Shinji, a boy in a school uniform, being told to get into the giant robot." width="1200" height="849" loading="lazy"></div>
<figcaption>The scene behind the meme, as fan art. Art by Roni Sydänmäki, via <a href="https://cdna.artstation.com/p/assets/images/images/030/233/194/large/roni-sydanmaki-get-in-the-fcking-robot-shinji-ikari-remaster-1.jpg?1600008744">ArtStation</a>.</figcaption>
</figure>

{% termcard "t-latex", "LaTeX", "https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes", "Overleaf: LaTeX in 30 minutes" %}A text file that becomes a PDF with an exact layout. In the template the layout sits on top and the AI writes only the content below it, so it cannot break the design.{% endtermcard %}

## What goes in a CV

{% mnote %}Career change or a gap? Put Skills before Experience: a hybrid CV.{% endmnote %}

One page early in a career, two at most later. Sections in this order, each with a plain heading, so a recruiter and an {% term "t-ats", "ATS" %} both find them ({% ref "cvbot-tab-sections" %}).

<figure id="cvbot-tab-sections" data-kind="table">
<div class="table-wrap">
<table>
<thead><tr><th>Section</th><th>What goes in</th></tr></thead>
<tbody>
<tr><td>Name and contact</td><td>city and country, e-mail, phone, LinkedIn. GitHub or a portfolio only if your field shows work there (software, data, design)</td></tr>
<tr><td>Profile</td><td>two or three lines: what you did, for how long, what you want next</td></tr>
<tr><td>Experience</td><td>newest first; role, organization, city, dates; three to five lines each: verb, what you did, result, a number if you have one</td></tr>
<tr><td>Education</td><td>degree, school, year. Before Experience if you are a student</td></tr>
<tr><td>Skills</td><td>tools and methods grouped, and languages with a level. No bars or stars</td></tr>
<tr><td>Certifications, projects</td><td>only the ones that matter for this job, with year and hours</td></tr>
<tr><td>Leave out</td><td>photo, age, marital status, documents (in Brazil, the US and the UK). Other countries: check the guide</td></tr>
</tbody>
</table>
</div>
<figcaption>The usual sections, from the repository's guide, which lists its sources.</figcaption>
</figure>

{% termcard "t-ats", "ATS", "https://github.com/felipiadenildo/cv-with-ai/blob/main/guide/04-ats.md", "the guide: screening systems" %}Applicant tracking system: the software companies use to receive CVs. It extracts the text into fields that recruiters search, so one column and real text matter.{% endtermcard %}

## The five steps

Each step is a separate conversation, so the one that reviews your CV is not the one that wrote it. In a chat, open a step's prompt, copy it and paste it into a new chat.

<dl>
<dt>1. Interview<button class="prompt-btn" type="button" popovertarget="prompt-1">prompt</button></dt>
<dd class="has-doodle">{% doodle "conversation-chat" %}The AI asks, you answer. It writes your notes and may not add or guess anything.</dd>
<dt>2. Target<button class="prompt-btn" type="button" popovertarget="prompt-2">prompt</button></dt>
<dd>With a real posting, it picks the format and asks about what the posting wants and your notes lack.</dd>
<dt>3. Write<button class="prompt-btn" type="button" popovertarget="prompt-3">prompt</button></dt>
<dd>It fills the template from your notes only.</dd>
<dt>4. Build<button class="prompt-btn" type="button" popovertarget="prompt-4">prompt</button></dt>
<dd>You type your contacts and build the PDF. Its copied text should read in order.</dd>
<dt>5. Review<button class="prompt-btn" type="button" popovertarget="prompt-5">prompt</button></dt>
<dd>A fresh conversation lists every line your notes do not support. Then you read the PDF yourself.</dd>
</dl>

<div id="prompt-1" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-1" popovertargetaction="hide">close</button>
<b>Step 1 prompt</b>
<pre class="prompt-text">Help me prepare a professional CV. Interview me first. Rules:&#10;&#10;- Ask one short question at a time and wait for my answer.&#10;- Start by asking: my situation (first job, career change, update, or coming back&#10;  after a break), the country where I will apply, and the language of the CV.&#10;- Then go through, in this order: each job or role (title, organization, city,&#10;  start and end month and year, what I did, results, tools), education, courses,&#10;  languages, tools, and anything else that could matter (volunteering, projects,&#10;  awards, a hobby only if it shows a skill).&#10;- When I describe a task, ask what changed because of it and whether I have a&#10;  number for it. If I do not know, write &quot;no number&quot; and move on. Never guess.&#10;- If something is confidential, help me describe it at the level I can share:&#10;  the kind of work, how often, with whom, under what conditions. No secrets.&#10;- Never add, improve or assume anything I did not say.&#10;- Do not ask for my phone, address, document numbers, date of birth or a photo.&#10;&#10;When I say &quot;done&quot;, write my notes as plain text, in the first person and in my&#10;own words, grouped by the topics above, with dates. No advice, no CV yet.</pre>
<button type="button" class="copy" data-copy="Help me prepare a professional CV. Interview me first. Rules:&#10;&#10;- Ask one short question at a time and wait for my answer.&#10;- Start by asking: my situation (first job, career change, update, or coming back&#10;  after a break), the country where I will apply, and the language of the CV.&#10;- Then go through, in this order: each job or role (title, organization, city,&#10;  start and end month and year, what I did, results, tools), education, courses,&#10;  languages, tools, and anything else that could matter (volunteering, projects,&#10;  awards, a hobby only if it shows a skill).&#10;- When I describe a task, ask what changed because of it and whether I have a&#10;  number for it. If I do not know, write &quot;no number&quot; and move on. Never guess.&#10;- If something is confidential, help me describe it at the level I can share:&#10;  the kind of work, how often, with whom, under what conditions. No secrets.&#10;- Never add, improve or assume anything I did not say.&#10;- Do not ask for my phone, address, document numbers, date of birth or a photo.&#10;&#10;When I say &quot;done&quot;, write my notes as plain text, in the first person and in my&#10;own words, grouped by the topics above, with dates. No advice, no CV yet.">copy the prompt</button>
</div>

<div id="prompt-2" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-2" popovertargetaction="hide">close</button>
<b>Step 2 prompt</b>
<pre class="prompt-text">Below are my notes and a job posting I want to apply to. Answer in short lines:&#10;&#10;1. Format: reverse chronological, or hybrid (a short profile and skills first,&#10;   then the full dated history)? Why, in one sentence.&#10;2. Which facts from my notes matter most for this posting, in order.&#10;3. What the posting asks for that my notes do not show. Do not invent it: ask me&#10;   whether it is true, and if it is, tell me the line to add to my notes.&#10;4. For the country in my notes: photo or not, personal data to leave out, length&#10;   (one or two pages), and anything else local recruiters expect.&#10;&#10;MY NOTES:&#10;[paste your notes]&#10;&#10;THE POSTING:&#10;[paste the posting]</pre>
<button type="button" class="copy" data-copy="Below are my notes and a job posting I want to apply to. Answer in short lines:&#10;&#10;1. Format: reverse chronological, or hybrid (a short profile and skills first,&#10;   then the full dated history)? Why, in one sentence.&#10;2. Which facts from my notes matter most for this posting, in order.&#10;3. What the posting asks for that my notes do not show. Do not invent it: ask me&#10;   whether it is true, and if it is, tell me the line to add to my notes.&#10;4. For the country in my notes: photo or not, personal data to leave out, length&#10;   (one or two pages), and anything else local recruiters expect.&#10;&#10;MY NOTES:&#10;[paste your notes]&#10;&#10;THE POSTING:&#10;[paste the posting]">copy the prompt</button>
</div>

<div id="prompt-3" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-3" popovertargetaction="hide">close</button>
<b>Step 3 prompt</b>
<pre class="prompt-text">Write my CV for the LaTeX template below, using only facts from my notes.&#10;&#10;Rules:&#10;- Every line must come from my notes. If something is missing, leave it out and&#10;  tell me at the end. Never invent a number, a tool, a name or a result.&#10;- Follow this plan from the posting analysis: [paste the format and the facts to&#10;  stress from step 2].&#10;- Each bullet: an action verb, what I did, and the result, with the number if my&#10;  notes have one. Past tense for past roles. No &quot;responsible for&quot;. No empty words&#10;  such as &quot;passionate&quot;, &quot;results-driven&quot;, &quot;spearheaded&quot; or &quot;leveraged&quot;.&#10;- One page, unless my notes cover more than ten years of relevant work.&#10;- Put the sections in the order the plan gives (a hybrid CV has Skills before&#10;  Experience).&#10;- Use only the template&#x27;s commands: \name, \contact, \section, \job, \entry,&#10;  \skill and itemize. Escape LaTeX characters: \&amp; \% \$ \# \_&#10;- Keep the \name and \contact lines exactly as they are. I fill them in myself.&#10;- Write in the language of my notes unless I say otherwise.&#10;&#10;Reply with one code block, from \name to \end{document}, and nothing else in&#10;it. After the block, list anything you left out because my notes did not have it.&#10;&#10;TEMPLATE (the part to fill):&#10;[paste from \name to \end{document} of cv.tex]&#10;&#10;MY NOTES:&#10;[paste your notes]</pre>
<button type="button" class="copy" data-copy="Write my CV for the LaTeX template below, using only facts from my notes.&#10;&#10;Rules:&#10;- Every line must come from my notes. If something is missing, leave it out and&#10;  tell me at the end. Never invent a number, a tool, a name or a result.&#10;- Follow this plan from the posting analysis: [paste the format and the facts to&#10;  stress from step 2].&#10;- Each bullet: an action verb, what I did, and the result, with the number if my&#10;  notes have one. Past tense for past roles. No &quot;responsible for&quot;. No empty words&#10;  such as &quot;passionate&quot;, &quot;results-driven&quot;, &quot;spearheaded&quot; or &quot;leveraged&quot;.&#10;- One page, unless my notes cover more than ten years of relevant work.&#10;- Put the sections in the order the plan gives (a hybrid CV has Skills before&#10;  Experience).&#10;- Use only the template&#x27;s commands: \name, \contact, \section, \job, \entry,&#10;  \skill and itemize. Escape LaTeX characters: \&amp; \% \$ \# \_&#10;- Keep the \name and \contact lines exactly as they are. I fill them in myself.&#10;- Write in the language of my notes unless I say otherwise.&#10;&#10;Reply with one code block, from \name to \end{document}, and nothing else in&#10;it. After the block, list anything you left out because my notes did not have it.&#10;&#10;TEMPLATE (the part to fill):&#10;[paste from \name to \end{document} of cv.tex]&#10;&#10;MY NOTES:&#10;[paste your notes]">copy the prompt</button>
</div>

<div id="prompt-4" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-4" popovertargetaction="hide">close</button>
<b>Step 4 prompt, only if Overleaf shows an error</b>
<pre class="prompt-text">Overleaf shows this error when compiling my CV. Fix only what causes it. Do not&#10;change any words. Reply with the corrected block only.&#10;&#10;ERROR:&#10;[paste the first error message]&#10;&#10;MY BLOCK:&#10;[paste from \name to \end{document}]</pre>
<button type="button" class="copy" data-copy="Overleaf shows this error when compiling my CV. Fix only what causes it. Do not&#10;change any words. Reply with the corrected block only.&#10;&#10;ERROR:&#10;[paste the first error message]&#10;&#10;MY BLOCK:&#10;[paste from \name to \end{document}]">copy the prompt</button>
</div>

<div id="prompt-5" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-5" popovertargetaction="hide">close</button>
<b>Step 5 prompt</b>
<pre class="prompt-text">You did not write this CV. Check it against my notes, strictly.&#10;&#10;1. List every line that claims more than my notes support: a number, tool, name&#10;   or result that is not in the notes, or a bigger claim (&quot;led&quot; for &quot;helped&quot;,&#10;   &quot;all&quot; for &quot;some&quot;, &quot;expert&quot; for &quot;used&quot;).&#10;2. List lines that are vague or hard to understand on a quick read.&#10;3. List spelling and grammar mistakes.&#10;4. Up to five suggestions, each tied to a fact that is already in my notes.&#10;&#10;Do not rewrite the CV. Short lines only.&#10;&#10;MY NOTES:&#10;[paste your notes]&#10;&#10;MY CV (text copied from the PDF):&#10;[paste]</pre>
<button type="button" class="copy" data-copy="You did not write this CV. Check it against my notes, strictly.&#10;&#10;1. List every line that claims more than my notes support: a number, tool, name&#10;   or result that is not in the notes, or a bigger claim (&quot;led&quot; for &quot;helped&quot;,&#10;   &quot;all&quot; for &quot;some&quot;, &quot;expert&quot; for &quot;used&quot;).&#10;2. List lines that are vague or hard to understand on a quick read.&#10;3. List spelling and grammar mistakes.&#10;4. Up to five suggestions, each tied to a fact that is already in my notes.&#10;&#10;Do not rewrite the CV. Short lines only.&#10;&#10;MY NOTES:&#10;[paste your notes]&#10;&#10;MY CV (text copied from the PDF):&#10;[paste]">copy the prompt</button>
</div>

## In a chat, with Overleaf

{% mnote %}Never type your phone, address, documents or date of birth into a chat.{% endmnote %}

This is how Shinji did it, with free accounts only.

1. Open the [template in Overleaf](https://www.overleaf.com/docs?snip_uri=https://raw.githubusercontent.com/felipiadenildo/cv-with-ai/main/cv.tex) and create a free account if asked. Overleaf builds the PDF; you will not write LaTeX.
2. Open the [prompts](https://github.com/felipiadenildo/cv-with-ai/blob/main/prompts/prompts.md) in another tab, and a chat: [ChatGPT](https://chatgpt.com), [Gemini](https://gemini.google.com), [Claude](https://claude.ai) or [Copilot](https://copilot.microsoft.com).
3. Paste the step 1 prompt and answer, one question at a time ({% ref "cvbot-fig-chat-interview" %}). Paste the notes it writes at the very end of the file in Overleaf, after <code>\end{document}</code>.

<figure id="cvbot-fig-chat-interview">
<div class="chat"><div class="chat-bar">new chat · step 1</div><div class="chat-log">
<p class="you">Designated pilot, Evangelion Unit-01, at NERV, 2015 to 2026. Does that even count?</p>
<p class="ai">Yes. It's a real role with dates and an organization. What did you do on a normal working day? If some of it is confidential, describe the kind of work and how often.</p>
<p class="you">Synchronization tests with the engineers, two or three a week. I helped with the emergency checklist.</p>
<p class="ai">What was your part in the checklist, exactly?</p>
<p class="you">I wrote the first draft. Two officers reviewed it. Also, I saved the world. Several times.</p>
<p class="ai">A recruiter can't check that, and you said the operations are classified. What can you say about them: how often, with whom, under what conditions?</p>
<p class="you">They happened. I kept radio contact with the command team the whole time.</p>
<p class="ai">That's the line. Anything outside work? Volunteering, teaching, a course?</p>
<p class="you">I teach cello to eight kids on Saturdays at the community center. Does that matter?</p>
<p class="ai">For a job where you train operators, yes: it's teaching. It goes under Volunteering.</p>
</div><div class="chat-box">Message</div></div>
<figcaption>Step 1, illustrative. "Helped" became "wrote the first draft"; "saved the world" became the operations line; the cello became a teaching fact.</figcaption>
</figure>

<figure id="cvbot-fig-sdat">
<div class="taped"><img src="/cv-with-ai/images/shinji-sdat.webp" alt="Shinji Ikari lying down with earphones, listening to his S-DAT player." width="768" height="432" loading="lazy"></div>
<figcaption><i>Neon Genesis Evangelion</i> (Gainax, 1995), via <a href="https://criticalhits.com.br/">Critical Hits</a>.</figcaption>
</figure>

4. In a new chat, paste the step 2 prompt with your notes and the posting. The AI asks before it claims anything ({% ref "cvbot-fig-chat-target" %}).

<figure id="cvbot-fig-chat-target">
<div class="chat"><div class="chat-bar">new chat · step 2</div><div class="chat-log">
<p class="ai">The posting asks for "written English good enough for test reports". Your notes say you never wrote reports in English. Is that right?</p>
<p class="you">Right. I never wrote reports in English.</p>
<p class="ai">Then it stays out, and English goes in as "good, self-assessed", not "fluent". Format: hybrid, since you are changing fields. No GitHub link: this job doesn't look for code. LinkedIn, yes.</p>
<p class="you">I was out of work in October and November. Do I explain that?</p>
<p class="ai">Two months, with a course in them: no line needed.</p>
</div><div class="chat-box">Message</div></div>
<figcaption>Step 2, illustrative. A missing requirement is asked about, never copied.</figcaption>
</figure>

5. In a new chat, paste the step 3 prompt. Replace the part of the file from <code>\name</code> to <code>\end{document}</code> with its answer, type your name and contacts, and click Recompile.
6. Select all the text in the PDF and paste it into a plain editor: it should read top to bottom.
7. In a new chat, paste the step 5 prompt with your notes and that text ({% ref "cvbot-fig-chat-review" %}). Fix what it lists, then read the PDF once yourself and download it.

<figure id="cvbot-fig-chat-review">
<div class="chat"><div class="chat-bar">new chat · step 5</div><div class="chat-log">
<p class="ai">Experience: "Verified each fix." Notes say you verified fixes, and the engineers changed settings "a few times."</p>
<p class="you">Right, only a few times. I'll change it.</p>
<p class="ai">Skills: "Led the pilot team." Notes say you trained six colleagues; nothing about leading a team.</p>
<p class="you">...I may have added that one myself.</p>
</div><div class="chat-box">Message</div></div>
<figcaption>Step 5. The first AI line is verbatim from a real session, the rest illustrative. The review also missed one: "wrote a debrief", though he gave them out loud. Shinji caught it reading the PDF.</figcaption>
</figure>

## With an assistant on your computer

The same steps, with the assistant keeping the order.

1. Install an assistant: [Claude Code](https://code.claude.com/docs), [Codex](https://github.com/openai/codex), [Gemini CLI](https://github.com/google-gemini/gemini-cli), [Cursor](https://cursor.com) or [GitHub Copilot](https://github.com/features/copilot).
2. Download the [repository](https://github.com/felipiadenildo/cv-with-ai) (Code, Download ZIP) and open its folder in the assistant.
3. Say "let's start my CV" ({% ref "cvbot-fig-chat-assistant" %}). It reads `AGENTS.md` and one skill per step, and waits for your ok after each.
4. If LaTeX is installed, it builds and checks the PDF; if not, upload `cv.tex` to Overleaf.

<figure id="cvbot-fig-chat-assistant">
<div class="chat"><div class="chat-bar">cv-with-ai</div><div class="chat-log">
<p class="you">let's start my CV</p>
<p class="ai">Hi. Let's start your CV. [...] You can stop at any point. Your notes are saved in cv.tex, so you can pick up later. I'll wait for your OK before each step. [...] First question: which of these describes you? Pick all that apply.</p>
</div><div class="chat-box">Message</div></div>
<figcaption>The first answer in a real test run, excerpts.</figcaption>
</figure>

## Shinji's CV

{% ref "cvbot-fig-cv" %} is the result: one page, his facts only. A hybrid layout (skills first), the classified work described by frequency and contact, the cello as volunteering, the first aid course as a certification, no photo and no age. [PDF](/assets/files/shinji-ikari-cv.pdf) · [the real sessions of the first version](/assets/files/shinji-sessions.md).

<figure id="cvbot-fig-cv">
<div class="taped has-doodle"><span class="doodle sticker-doodle" style="--src: url(/blog/cv-with-ai/images/cello.svg); --x: 1rem; --y: .2rem; --rot: -6deg; --size: 4.4rem" aria-hidden="true"></span><img src="/cv-with-ai/images/shinji-cv.png" alt="Shinji Ikari's one-page CV: a profile, skills, one job at NERV with five bullets, a software testing course, and schools." width="1241" height="1754" loading="lazy"></div>
<figcaption>After the five steps and his own fixes. Volunteering and the certification were added for this post, after the real sessions. Facts fictional, contacts are example addresses.</figcaption>
</figure>

<figure id="cvbot-fig-congrats">
<div class="taped"><img src="/cv-with-ai/images/congratulations.gif" alt="Animated: the cast of Neon Genesis Evangelion clapping and saying congratulations." width="320" height="240" loading="lazy"></div>
<figcaption><i>Neon Genesis Evangelion</i>, episode 26 (Gainax, 1996), via <a href="https://tenor.com/">Tenor</a>.</figcaption>
</figure>

## Go deeper

**The repository**

- [cv-with-ai](https://github.com/felipiadenildo/cv-with-ai): template, prompts, skills, and the [guide with its sources](https://github.com/felipiadenildo/cv-with-ai/blob/main/guide/sources.md), including customs by country and field.

**Inspirations**

- [RenderCV](https://github.com/rendercv/rendercv): a CV kept as a text file and built into a PDF; the idea of separating content from layout.
- [Jake's Resume](https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs): the popular one-column LaTeX resume; its setting that keeps "fi" and "fl" as letters for ATS is in this template.
- [Awesome-CV](https://github.com/posquit0/Awesome-CV): a well-known LaTeX CV template, for the opposite approach (more design, two-column options).
- [JSON Resume](https://jsonresume.org): a shared format for CV data, the reason the notes live in one place.
- [AGENTS.md](https://agents.md) and [Agent Skills](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation): the files assistants read when they open a project.

**Research**

- [Harvard career services](https://careerservices.fas.harvard.edu/resources/create-a-strong-resume) and [MIT's resume checklist](https://capd.mit.edu/resources/resume-checklist/): action verbs, one page early in a career, the plain-text test.
- [Laszlo Bock's X-Y-Z formula](https://qz.com/201088/google-just-revealed-the-incredibly-simple-formula-for-killer-resumes): a result, how it was measured, how you did it.
- [Recruiters on AI-made CVs](https://topresume.com/career-advice/ai-in-hiring-survey) (TopResume, 2025, a career-services company): about one in five would reject a CV they believed was fully AI-generated; about half accept AI help with drafting.

**Background**

- *Neon Genesis Evangelion* (Hideaki Anno, Gainax, 1995) on [Netflix](https://www.netflix.com/title/81033445) and [Wikipedia](https://en.wikipedia.org/wiki/Neon_Genesis_Evangelion). The title plays on a fan meme about the first episode; the stickers are original drawings.

## AI chats and assistants

Plans and limits change; check each site before you start.

<figure id="cvbot-tab-ai-tools" data-kind="table">
<div class="table-wrap">
<table>
<thead><tr><th>Name</th><th>Kind</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td><a href="https://chatgpt.com">ChatGPT</a></td><td>chat in the browser</td><td>the five prompts, with Overleaf</td></tr>
<tr><td><a href="https://gemini.google.com">Gemini</a></td><td>chat in the browser</td><td>the five prompts, with Overleaf</td></tr>
<tr><td><a href="https://claude.ai">Claude</a></td><td>chat in the browser</td><td>the five prompts, with Overleaf</td></tr>
<tr><td><a href="https://copilot.microsoft.com">Microsoft Copilot</a></td><td>chat in the browser</td><td>the five prompts, with Overleaf</td></tr>
<tr><td><a href="https://code.claude.com/docs">Claude Code</a></td><td>assistant on your computer</td><td>"let's start my CV" in the repository folder</td></tr>
<tr><td><a href="https://github.com/openai/codex">Codex</a></td><td>assistant on your computer</td><td>"let's start my CV" in the repository folder</td></tr>
<tr><td><a href="https://github.com/google-gemini/gemini-cli">Gemini CLI</a></td><td>assistant on your computer</td><td>"let's start my CV" in the repository folder</td></tr>
<tr><td><a href="https://cursor.com">Cursor</a></td><td>code editor with an assistant</td><td>"let's start my CV" in the repository folder</td></tr>
<tr><td><a href="https://github.com/features/copilot">GitHub Copilot</a></td><td>assistant in your editor</td><td>"let's start my CV" in the repository folder</td></tr>
<tr><td><a href="https://www.overleaf.com">Overleaf</a></td><td>LaTeX in the browser</td><td>building the PDF without installing anything</td></tr>
</tbody>
</table>
</div>
<figcaption>Where to run the steps. The browser chats work on their free plans.</figcaption>
</figure>
