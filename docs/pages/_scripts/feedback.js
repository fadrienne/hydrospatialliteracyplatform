(function(){
  // Supabase project settings. The publishable (anon) key is safe to publish:
  // the feedback table only allows inserts, never reads.
  var SUPABASE_URL = 'https://zwbmupdeukbcctjxiruo.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_1mLsCH6z2VEAffwUKFj4EQ_iZnuotWQ';

  var form = document.getElementById('feedback-form');
  var btn = document.getElementById('fb-submit');
  var status = document.getElementById('fb-status');

  function say(msg){ status.hidden = false; status.querySelector('p').textContent = msg; status.scrollIntoView({block:'nearest'}); }
  function val(n){ var el = form.elements[n]; return el ? (el.value || '').trim() : ''; }
  function picked(n){ var el = form.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ''; }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (val('website')) { say('Thank you. Your feedback has been sent.'); form.reset(); return; }
    var role = picked('role');
    var usefulness = picked('usefulness');
    var recommend = picked('would_recommend');
    var quote = picked('quote_permission');
    var email = val('email');
    if (!role) { say('Please choose the role closest to yours (question 1).'); return; }
    if (!usefulness) { say('Please rate how useful the platform is for your work (question 4).'); return; }
    if (!recommend) { say('Please say whether you would send it to a colleague (question 5).'); return; }
    if (!quote) { say('Please say whether your answers may be quoted (question 6).'); return; }
    if (quote === 'named' && !val('name')) { say('You chose to be quoted with your name and role. Please add your name below, or choose to be quoted anonymously.'); return; }
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { say('Please check your email address, or leave it empty.'); return; }
    btn.disabled = true;
    say('Sending...');
    fetch(SUPABASE_URL + '/rest/v1/hlp_feedback', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        role: role,
        role_other: role === 'other' ? (val('role_other') || null) : null,
        looking_for: val('looking_for') || null,
        unclear_missing: val('unclear_missing') || null,
        usefulness: parseInt(usefulness, 10),
        would_recommend: recommend,
        recommend_why: val('recommend_why') || null,
        quote_permission: quote,
        name: val('name') || null,
        organisation: val('organisation') || null,
        email: email ? email.toLowerCase() : null
      })
    }).then(function(r){
      if (!r.ok) throw new Error(r.status);
      form.reset();
      say('Thank you. Your feedback has been sent, and it will shape the next version of the platform.');
    }).catch(function(){
      say('Something went wrong and your feedback was not saved. Please try again later, or use the contact page.');
    }).then(function(){ btn.disabled = false; });
  });
})();
