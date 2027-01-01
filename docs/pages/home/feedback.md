---
# Source for feedback.html. Edit this file, then rebuild the page (see docs/README.md).
output: feedback.html
section: home
title: "Feedback"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/feedback.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
script: _scripts/feedback.js
created: 02/01/2027 (beta review form; answers go to the hlp_feedback table, see docs/supabase/feedback.sql)
---

::: hero
# Beta feedback

You're one of the first people to see the Hydrospatial Literacy Platform. I'd value your honest feedback before it opens more widely.
:::

::::: main
:::: section
[About three minutes]{.section-label tag="p"}

## Six questions

Questions 1, 4, 5 and 6 need an answer. Everything else, including your name, organisation and email, is optional. See the [privacy notice](privacy.html) for how your answers are used.

```{=html}
<form class="form" id="feedback-form" novalidate>
      <fieldset class="question">
        <legend><span class="q-num">1.</span>Your role</legend>
        <div class="choices">
          <label class="choice"><input type="radio" name="role" value="hydrographer_gis" required> Hydrographer or GIS</label>
          <label class="choice"><input type="radio" name="role" value="policy_government"> Policy or government</label>
          <label class="choice"><input type="radio" name="role" value="researcher"> Researcher</label>
          <label class="choice"><input type="radio" name="role" value="educator"> Educator</label>
          <label class="choice"><input type="radio" name="role" value="student"> Student</label>
          <label class="choice"><input type="radio" name="role" value="other"> Other</label>
        </div>
        <div class="field">
          <label for="fb-role-other">If other, what is your role? (optional)</label>
          <input id="fb-role-other" name="role_other" type="text" maxlength="200">
        </div>
      </fieldset>
      <fieldset class="question">
        <legend><span class="q-num">2.</span>What did you come looking for, and did you find it?</legend>
        <div class="field">
          <label for="fb-looking">Short answer</label>
          <textarea id="fb-looking" name="looking_for" maxlength="2000" rows="3"></textarea>
        </div>
      </fieldset>
      <fieldset class="question">
        <legend><span class="q-num">3.</span>What was unclear, wrong or missing?</legend>
        <div class="field">
          <label for="fb-unclear">Tell us as much as you like</label>
          <textarea id="fb-unclear" name="unclear_missing" maxlength="4000" rows="5"></textarea>
        </div>
      </fieldset>
      <fieldset class="question">
        <legend><span class="q-num">4.</span>How useful is it for your work?</legend>
        <div class="choices">
          <label class="choice"><input type="radio" name="usefulness" value="1" required> 1</label>
          <label class="choice"><input type="radio" name="usefulness" value="2"> 2</label>
          <label class="choice"><input type="radio" name="usefulness" value="3"> 3</label>
          <label class="choice"><input type="radio" name="usefulness" value="4"> 4</label>
          <label class="choice"><input type="radio" name="usefulness" value="5"> 5</label>
        </div>
        <p class="hint">1 is not useful, 5 is very useful.</p>
      </fieldset>
      <fieldset class="question">
        <legend><span class="q-num">5.</span>Would you send it to a colleague?</legend>
        <div class="choices">
          <label class="choice"><input type="radio" name="would_recommend" value="yes" required> Yes</label>
          <label class="choice"><input type="radio" name="would_recommend" value="maybe"> Maybe</label>
          <label class="choice"><input type="radio" name="would_recommend" value="no"> No</label>
        </div>
        <div class="field">
          <label for="fb-why">Why?</label>
          <textarea id="fb-why" name="recommend_why" maxlength="2000" rows="3"></textarea>
        </div>
      </fieldset>
      <fieldset class="question">
        <legend><span class="q-num">6.</span>May I quote your answers?</legend>
        <div class="choices stack">
          <label class="choice"><input type="radio" name="quote_permission" value="named" required> Yes, with my name and role</label>
          <label class="choice"><input type="radio" name="quote_permission" value="anonymous"> Yes, anonymously</label>
          <label class="choice"><input type="radio" name="quote_permission" value="no"> No</label>
        </div>
        <p class="hint">Quotes may appear in funding applications and reports about the platform. If you choose your name and role, please add your name below.</p>
      </fieldset>
      <hr class="form-divider">
      <div class="field">
        <label for="fb-name">Name (optional)</label>
        <input id="fb-name" name="name" type="text" autocomplete="name" maxlength="200">
      </div>
      <div class="field">
        <label for="fb-org">Organisation (optional)</label>
        <input id="fb-org" name="organisation" type="text" autocomplete="organization" maxlength="200">
      </div>
      <div class="field">
        <label for="fb-email">Email (optional)</label>
        <input id="fb-email" name="email" type="email" autocomplete="email" maxlength="320">
        <p class="hint">Only if you are happy for us to write back about your feedback.</p>
      </div>
      <div class="hp" aria-hidden="true">
        <label for="fb-website">Leave this empty</label>
        <input id="fb-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div>
        <button class="btn" type="submit" id="fb-submit">Send feedback</button>
      </div>
    </form>
```

::: {#fb-status .notify role="status" aria-live="polite" hidden=""}
[]{tag="p"}
:::
::::
:::::
