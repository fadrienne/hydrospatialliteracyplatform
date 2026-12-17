(function(){
  const rows=document.querySelectorAll('.term-row');
  const countEl=document.getElementById('count');
  const empty=document.getElementById('empty');
  const searchEl=document.getElementById('search');
  const btns=document.querySelectorAll('.filter-btn');
  let activeCluster='all';
  let searchQuery='';

  function update(){
    let visible=0;
    rows.forEach(r=>{
      const cluster=r.dataset.cluster;
      const text=(r.textContent||'').toLowerCase();
      const clusterMatch=(activeCluster==='all'||cluster===activeCluster);
      const searchMatch=(!searchQuery||text.includes(searchQuery.toLowerCase()));
      if(clusterMatch&&searchMatch){r.hidden=false;visible++;}
      else{r.hidden=true;}
    });
    countEl.textContent=visible+' term'+(visible===1?'':'s');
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
