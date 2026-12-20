const dialog=document.querySelector('.dialog'), title=dialog.querySelector('h2'), body=dialog.querySelector('p');
document.querySelectorAll('[data-discord]').forEach(el=>el.addEventListener('click',e=>{
  e.preventDefault();
  const join=el.dataset.discord==='join';
  const config=window.MOONVEIL_CONFIG||{}, url=join?config.discordInvite:config.discordLogin;
  if(url){window.location.assign(url);return;}
  title.textContent=join?'Join Moonveil':'Discord login';
  body.textContent=join?'The Discord invitation has not been configured yet. Please check back once the community invitation is available.':'Discord sign-in is not connected yet. Secure Discord authentication will be available after the server’s OAuth integration is configured.';
  dialog.showModal();
}));
dialog.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const search=document.querySelector('#rule-search');
if(search){
  const groups=[...document.querySelectorAll('.rule-section')], count=document.querySelector('#rule-count');
  const filter=()=>{const q=search.value.trim().toLowerCase();let found=0;
    groups.forEach(group=>{let matches=0;group.querySelectorAll('details').forEach(d=>{const visible=!q||d.textContent.toLowerCase().includes(q);d.hidden=!visible;if(visible){matches++;found++;}});group.hidden=matches===0;});
    count.textContent=found+' rules shown';
  };
  search.addEventListener('input',filter);filter();
  document.querySelector('#expand').addEventListener('click',()=>document.querySelectorAll('.rule-section details:not([hidden])').forEach(d=>d.open=true));
  document.querySelector('#collapse').addEventListener('click',()=>document.querySelectorAll('.rule-section details').forEach(d=>d.open=false));
}
