const cfg=window.SIYARAM;document.querySelectorAll('[data-manual]').forEach(a=>{let x=cfg.apps[a.dataset.manual];if(x?.manual)a.href=x.manual;});document.querySelectorAll('[data-version]').forEach(a=>a.textContent=cfg.apps[a.dataset.version]?.version||'');document.querySelectorAll('[data-launch]').forEach(a=>{let url=cfg.apps[a.dataset.launch]?.launch;if(url){a.href=url;a.hidden=false;}});document.querySelectorAll('[data-support]').forEach(a=>{if(cfg.supportEmail){a.textContent=cfg.supportEmail;a.href='mailto:'+cfg.supportEmail;}});
// Demo requests are composed locally; no backend or identity verification.
document.querySelectorAll('[data-demo-toggle]').forEach(button=>{
 const panel=document.getElementById(button.getAttribute('aria-controls'));
 button.addEventListener('click',()=>{panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)panel.querySelector('input').focus();});
});
document.querySelectorAll('[data-demo-form]').forEach(form=>{
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const person=form.elements.person.value.trim(),email=form.elements.email.value.trim();
  const status=form.querySelector('[data-demo-status]');
  if(!person){status.textContent='Please enter your full name.';form.elements.person.focus();return;}
  const app=form.dataset.app,to=cfg.supportEmail;
  const subject=app+' – Demo Access Request';
  const body=['Dear Siyaramapps Admin,','','I would like to request 14-day demo access.','','Application: '+app,'Person name: '+person,'Google email ID: '+email,'','Please provide the necessary access details.','','Thank you.'].join('\r\n');
  const enc=encodeURIComponent;
  if(event.submitter?.value==='mailto'){
   window.location.href='mailto:'+to+'?subject='+enc(subject)+'&body='+enc(body);
  }else{
   const url='https://mail.google.com/mail/?view=cm&fs=1&to='+enc(to)+'&su='+enc(subject)+'&body='+enc(body);
   window.open(url,'_blank','noopener,noreferrer');
  }
  status.textContent='Please click Send in your email application to complete the request. If Gmail did not open, use the email app option.';
 });
});
document.querySelectorAll('[data-launch]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer';});
