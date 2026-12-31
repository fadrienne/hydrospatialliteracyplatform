---
# Source for register.html. Edit this file, then rebuild the page (see docs/README.md).
output: register.html
section: home
title: "Register"
lang: en
head:
  charset: utf-8
  viewport: "width=device-width,initial-scale=1"
  fonts: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap"
  scroll_reset: always
  analytics: vercel
  description: ""   # not set on the live page yet
  og_image: ""      # not set on the live page yet
styles: _styles/register.css
nav:
  title: "Hydrospatial Literacy Platform"
footer: standard
script: _scripts/register.js
converted_from: register.html (commit 9b51461, 17/12/2026)
---

::: hero
# Register for updates

Hear when new clusters, workbook exercises and resources are published. Reading the platform needs no account.
:::

::::: main
:::: section
[Free registration]{.section-label tag="p"}

## Your details

Only your name and email are required. Your organisation, sector, country, gender and age group help us see who the platform reaches. See the [privacy notice](privacy.html) for how we use them.

```{=html}
<form class="form" id="register-form" novalidate>
      <div class="field">
        <label for="reg-name">Name</label>
        <input id="reg-name" name="name" type="text" autocomplete="name" maxlength="200" required>
      </div>
      <div class="field">
        <label for="reg-email">Email</label>
        <input id="reg-email" name="email" type="email" autocomplete="email" maxlength="320" required>
      </div>
      <div class="field">
        <label for="reg-org">Organisation (optional)</label>
        <input id="reg-org" name="organisation" type="text" autocomplete="organization" maxlength="200">
      </div>
      <div class="field">
        <label for="reg-sector">Sector (optional)</label>
        <select id="reg-sector" name="sector">
          <option value="">Choose one</option>
          <option value="government">Government</option>
          <option value="ngo">NGO or civil society</option>
          <option value="academic">University or research</option>
          <option value="student">Student</option>
          <option value="private">Private sector</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div class="field">
        <label for="reg-country">Country (optional)</label>
        <input id="reg-country" name="country" type="text" autocomplete="country-name" maxlength="100">
      </div>
      <div class="field">
        <label for="reg-gender">Gender (optional)</label>
        <select id="reg-gender" name="gender">
          <option value="">Choose one</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
          <option value="prefer_not_to_say">Prefer not to say</option>
        </select>
      </div>
      <div class="field">
        <label for="reg-age">Age group (optional)</label>
        <select id="reg-age" name="age_group">
          <option value="">Choose one</option>
          <option value="under_18">Under 18</option>
          <option value="18_24">18 to 24</option>
          <option value="25_34">25 to 34</option>
          <option value="35_44">35 to 44</option>
          <option value="45_54">45 to 54</option>
          <option value="55_plus">55 or over</option>
          <option value="prefer_not_to_say">Prefer not to say</option>
        </select>
      </div>
      <div class="hp" aria-hidden="true">
        <label for="reg-website">Leave this empty</label>
        <input id="reg-website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>
      <label class="consent">
        <input id="reg-consent" name="consent" type="checkbox" required>
        <span>I agree to receive email updates about the Hydrospatial Literacy Platform. I can ask for my details to be deleted at any time.</span>
      </label>
      <div>
        <button class="btn" type="submit" id="reg-submit">Register</button>
      </div>
    </form>
```

::: {#reg-status .notify role="status" aria-live="polite" hidden=""}
[]{tag="p"}
:::
::::
:::::
