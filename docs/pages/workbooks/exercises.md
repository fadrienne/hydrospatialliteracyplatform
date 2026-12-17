---
# Source for exercises.html. Edit this file, then rebuild the page (see docs/README.md).
output: exercises.html
section: workbooks
title: "Workbooks"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: unless-hash
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/exercises.css
nav:
  title: "Workbooks"
  parent: {label: "Workbooks and Guides", href: workbook.html}
footer: standard
converted_from: exercises.html (commit 9b51461, 17/12/2026)
---

::: hero
[Work in progress]{.wip-badge tag="div"}

# Workbooks

Six simple exercises to help you find ocean data, check whether it is good enough, and use it in your work. No mapping or GIS experience is needed. Work through them in order, or pick the one that fits the task in front of you.
:::

[**This workbook is in development.** Exercises are drafts and have not been reviewed for final publication. Each exercise has a downloadable workbook; these are placeholders until each workbook is designed. Content and instructions will change before the platform's public launch.]{.wip-notice tag="div"}

::::::: main
:::::: exercises
::::: {#exercise-01 .ex-card}
::: ex-head
[01]{.ex-num tag="span"}

[[Decision brief]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[Before you look for any data, write down the question you need to answer. This short brief helps you say what decision the data will support, who makes it, where it applies and by when. It saves you from collecting data you do not need, and gives a data provider a clear idea of what you are asking for.]{.ex-desc tag="p"}

::: {}
[What you will write down]{.fields-label tag="p"}

[[The question or decision]{.pill}[Who decides]{.pill}[Where it applies]{.pill}[By when]{.pill}[Who is affected]{.pill}[What information could change the answer]{.pill}]{.field-pills tag="div"}
:::

::: output-box
**Output:** a one-page brief you can share with colleagues or with the organisation that holds the data.
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[KC1 Foundations](cluster-1-foundations.html){.pill}[KC1 practitioner details](cluster-1-foundations-practitioner.html){.pill}[PC Decisions](cluster-5-decisions.html){.pill}[PC practitioner details](cluster-5-decisions-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 01 (PDF)](downloads/workbooks/workbook-01-decision-brief.pdf){.ex-download download=""}]{tag="div"}
::::
:::::

::::: {#exercise-02 .ex-card}
::: ex-head
[02]{.ex-num tag="span"}

[[Source and rights register]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[Use this list every time you find a dataset, whether it comes from a national agency, a global website such as GEBCO or Copernicus Marine, or a colleague. It records where the data came from, who looks after it and whether you are allowed to use and share it. A good place to start looking is the [Data Directory](data-directory.html). **Being able to see data online does not always mean you may use it.**]{.ex-desc tag="p"}

::: {}
[What you will write down]{.fields-label tag="p"}

[[Name of the dataset]{.pill}[Where I found it (link)]{.pill}[Who provides it]{.pill}[Date I downloaded it]{.pill}[Licence or permission]{.pill}[How to credit it]{.pill}[Can I share it?]{.pill}[How often it is updated]{.pill}]{.field-pills tag="div"}
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[KC4 MSDI](cluster-4-msdi.html){.pill}[KC4 practitioner details](cluster-4-msdi-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 02 (PDF)](downloads/workbooks/workbook-02-source-and-rights-register.pdf){.ex-download download=""}]{tag="div"}
::::
:::::

::::: {#exercise-03 .ex-card}
::: ex-head
[03]{.ex-num tag="span"}

[[Quality and coverage worksheet]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[Before you use a dataset, check that it covers your area, is recent enough and is detailed enough for your question. Also note two basic references: the coordinate system the map uses (for example WGS 84), and, for depths or heights, the level they are measured from (for example chart datum or mean sea level). Layers on different references will not line up correctly. **If you cannot find this information, write “unknown” and ask the provider; do not guess.**]{.ex-desc tag="p"}

::: {}
[What you will check]{.fields-label tag="p"}

[[Does it cover my area?]{.pill}[When was it collected?]{.pill}[How detailed is it?]{.pill}[Are there gaps, for example around the outer islands?]{.pill}[Coordinate system]{.pill}[Depths or heights measured from]{.pill}[Warnings from the provider]{.pill}[What is still unknown]{.pill}]{.field-pills tag="div"}
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[KC1 Foundations](cluster-1-foundations.html){.pill}[KC1 practitioner details](cluster-1-foundations-practitioner.html){.pill}[KC2 Seabed](cluster-2-seabed.html){.pill}[KC2 practitioner details](cluster-2-seabed-practitioner.html){.pill}[KC3 Data Quality](cluster-3-data-quality.html){.pill}[KC3 practitioner details](cluster-3-data-quality-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 03 (PDF)](downloads/workbooks/workbook-03-quality-and-coverage-worksheet.pdf){.ex-download download=""}]{tag="div"}
::::
:::::

::::: {#exercise-04 .ex-card}
::: ex-head
[04]{.ex-num tag="span"}

[[Fitness-for-purpose rubric]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[A simple scorecard to decide whether a dataset is good enough for your question. Score each item from 0 to 3: 0 = no information, 1 = a known problem, 2 = good enough for my use, 3 = checked by someone else for this use. Look at each score on its own. **A single 0 on something important can be enough to stop, even if the other scores are high.** Navigation and engineering work also needs the relevant professional standards.]{.ex-desc tag="p"}

::: {}
[Items to score]{.fields-label tag="p"}

[[Where it came from]{.pill}[Covers my area]{.pill}[Recent enough]{.pill}[Lines up with my other data]{.pill}[Accuracy is stated]{.pill}[I am allowed to use it]{.pill}[Someone else could repeat my steps]{.pill}]{.field-pills tag="div"}
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[KC3 Data Quality](cluster-3-data-quality.html){.pill}[KC3 practitioner details](cluster-3-data-quality-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 04 (PDF)](downloads/workbooks/workbook-04-fitness-for-purpose-rubric.pdf){.ex-download download=""}]{tag="div"}
::::
:::::

::::: {#exercise-05 .ex-card}
::: ex-head
[05]{.ex-num tag="span"}

[[National Agreement]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[When your organisation shares data with another, or a project collects data in Seychelles waters, agree in writing who looks after it. This template helps you name the people responsible, where the data is kept, who may see it and what happens when the project ends, so the data stays available in Seychelles. **Whoever stores the files is not automatically the one who decides who may use them.**]{.ex-desc tag="p"}

::: {}
[What you will agree]{.fields-label tag="p"}

[[Who looks after the data]{.pill}[Who approves access]{.pill}[Who keeps it running]{.pill}[Where it is stored]{.pill}[Who may see it]{.pill}[How often it is updated]{.pill}[Who pays for upkeep]{.pill}[What happens when the project ends]{.pill}]{.field-pills tag="div"}
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[KC4 MSDI](cluster-4-msdi.html){.pill}[KC4 practitioner details](cluster-4-msdi-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 05 (PDF)](downloads/workbooks/workbook-05-national-agreement.pdf){.ex-download download=""}]{tag="div"}
::::
:::::

::::: {#exercise-06 .ex-card}
::: ex-head
[06]{.ex-num tag="span"}

[[Evidence chain]{.ex-title}]{.ex-title-block tag="div"}
:::

:::: ex-body
[Link what you are proposing to the data behind it. For each proposal, such as a mooring site, a fishing closure, a coastal works permit or a protected area, note the rule or plan it falls under, the data you used, how sure you are and who you consulted. This lets others follow and check your reasoning. **Always check boundaries against the official legal text: a boundary in a global database is not the legal boundary.**]{.ex-desc tag="p"}

::: {}
[What you will link]{.fields-label tag="p"}

[[What I propose]{.pill}[Rule or plan it falls under]{.pill}[Data or map used]{.pill}[How sure I am]{.pill}[Who I consulted]{.pill}[How we will know it is working]{.pill}[Who checks it, and how often]{.pill}]{.field-pills tag="div"}
:::

::: {}
[Related clusters]{.fields-label tag="p"}

[[PC Decisions](cluster-5-decisions.html){.pill}[PC practitioner details](cluster-5-decisions-practitioner.html){.pill}]{.field-pills tag="div"}
:::

[[Download workbook 06 (PDF)](downloads/workbooks/workbook-06-evidence-chain.pdf){.ex-download download=""}]{tag="div"}
::::
:::::
::::::
:::::::
