(function(){
  const cards=document.querySelectorAll('.card');
  const countEl=document.getElementById('count');
  const empty=document.getElementById('empty');
  const searchEl=document.getElementById('search');
  const btns=document.querySelectorAll('.filter-btn');
  let activeCluster='all';
  let searchQuery='';

  function update(){
    let visible=0;
    cards.forEach(c=>{
      if(!c.classList.contains('card')) return;
      const cluster=c.dataset.cluster;
      const text=(c.textContent||'').toLowerCase();
      const clusterMatch=(activeCluster==='all'||cluster===activeCluster);
      const searchMatch=(!searchQuery||text.includes(searchQuery.toLowerCase()));
      if(clusterMatch&&searchMatch){c.hidden=false;visible++;}
      else{c.hidden=true;}
    });
    document.querySelectorAll('.section-head').forEach(h=>{
      let n=h.nextElementSibling,any=false;
      while(n&&!n.classList.contains('section-head')){
        if(n.classList.contains('card')&&!n.hidden){any=true;break;}
        n=n.nextElementSibling;
      }
      h.hidden=!any;
    });
    countEl.textContent=visible+' dataset'+(visible===1?'':'s');
    empty.style.display=visible===0?'block':'none';
  }

  btns.forEach(btn=>{
    btn.addEventListener('click',()=>{
      btns.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      activeCluster=btn.dataset.cluster;
      update();
    });
  });

  searchEl.addEventListener('input',e=>{
    searchQuery=e.target.value.trim();
    update();
  });
})();
