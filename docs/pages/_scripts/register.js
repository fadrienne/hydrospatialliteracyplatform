(function(){
  // Supabase project settings. The publishable (anon) key is safe to publish:
  // the registrations table only allows inserts, never reads.
  var SUPABASE_URL = 'https://zwbmupdeukbcctjxiruo.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_1mLsCH6z2VEAffwUKFj4EQ_iZnuotWQ';

  var form = document.getElementById('register-form');
  var btn = document.getElementById('reg-submit');
  var status = document.getElementById('reg-status');
  var configured = SUPABASE_URL.indexOf('https://') === 0 && SUPABASE_ANON_KEY.charAt(0) !== '[';

  function say(msg){ status.hidden = false; status.querySelector('p').textContent = msg; }

  if (!configured) {
    btn.disabled = true;
    say('Registration opens soon. Please check back shortly.');
    return;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (form.elements['website'].value) { say('Thank you. You are registered.'); form.reset(); return; }
    var name = form.elements['name'].value.trim();
    var email = form.elements['email'].value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { say('Please enter your name and a valid email address.'); return; }
    if (!form.elements['consent'].checked) { say('Please tick the box to agree to receive updates.'); return; }
    btn.disabled = true;
    say('Sending...');
    fetch(SUPABASE_URL + '/rest/v1/hlp_registrations', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        name: name,
        email: email.toLowerCase(),
        organisation: form.elements['organisation'].value.trim() || null,
        sector: form.elements['sector'].value || null,
        country: form.elements['country'].value.trim() || null,
        gender: form.elements['gender'].value || null,
        age_group: form.elements['age_group'].value || null,
        consent: true
      })
    }).then(function(r){
      if (!r.ok) throw new Error(r.status);
      form.reset();
      say('Thank you. You are registered and will hear from us when new content is published.');
    }).catch(function(){
      say('Something went wrong and your registration was not saved. Please try again later, or use the contact page.');
    }).then(function(){ btn.disabled = false; });
  });
})();
