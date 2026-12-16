(()=>{
 const data={"/blog/overseasvirtualassistant-build-an-expense-report-triage-record-that-survives-review": ["2da3d7b860b0869ab7", "Build an expense report triage record that survives review", "/images/thumbnails/generated/overseasvirtualassistant-build-an-expense-report-triage-record-that-survives-review.png"], "/blog/overseasvirtualassistant-make-a-crm-contact-cleanup-log-usable-at-handoff": ["07e18c4dea2b723528", "Make a CRM contact cleanup log usable at handoff", "/images/thumbnails/generated/overseasvirtualassistant-make-a-crm-contact-cleanup-log-usable-at-handoff.png"], "/blog/overseasvirtualassistant-turn-a-travel-itinerary-change-into-a-reviewable-case": ["ac388ae0c8c55261f6", "Turn a travel itinerary change into a reviewable case", "/images/thumbnails/generated/overseasvirtualassistant-turn-a-travel-itinerary-change-into-a-reviewable-case.png"], "/blog/overseasvirtualassistant-keep-a-meeting-minutes-follow-up-record-a-new-reviewer-can-trust": ["67c82f251db5548710", "Keep a meeting minutes follow-up record a new reviewer can trust", "/images/thumbnails/generated/overseasvirtualassistant-keep-a-meeting-minutes-follow-up-record-a-new-reviewer-can-trust.png"], "/blog/overseasvirtualassistant-test-a-vendor-invoice-follow-up-handoff-with-one-adverse-case": ["a1a71a0d1ff95a863d", "Test a vendor invoice follow-up handoff with one adverse case", "/images/thumbnails/generated/overseasvirtualassistant-test-a-vendor-invoice-follow-up-handoff-with-one-adverse-case.png"], "/blog/overseasvirtualassistant-audit-a-task-scope-handoff-for-hidden-assumptions": ["f20f35fdde47234054", "Audit a task scope handoff for hidden assumptions", "/images/thumbnails/generated/overseasvirtualassistant-audit-a-task-scope-handoff-for-hidden-assumptions.png"], "/blog/overseasvirtualassistant-create-a-weekly-trial-scorecard-evidence-sample": ["ec3f90ada9931afc2b", "Create a weekly trial scorecard evidence sample", "/images/thumbnails/generated/overseasvirtualassistant-create-a-weekly-trial-scorecard-evidence-sample.png"], "/blog/overseasvirtualassistant-design-an-exception-lane-for-inbox-triage-that-stops-safely": ["ce174bc86503f8789a", "Design an exception lane for inbox triage that stops safely", "/images/thumbnails/generated/overseasvirtualassistant-design-an-exception-lane-for-inbox-triage-that-stops-safely.png"], "/blog/overseasvirtualassistant-document-a-task-scope-decision-without-overstepping": ["226c717bc6a650d312", "Document a task scope decision without overstepping", "/images/thumbnails/generated/overseasvirtualassistant-document-a-task-scope-decision-without-overstepping.png"], "/blog/overseasvirtualassistant-handle-a-disputed-inbox-triage-record-without-rewriting-history": ["c4306d2d6b6cc21eed", "Handle a disputed inbox triage record without rewriting history", "/images/thumbnails/generated/overseasvirtualassistant-handle-a-disputed-inbox-triage-record-without-rewriting-history.png"], "/blog/overseasvirtualassistant-keep-meeting-notes-evidence-usable-across-a-system-migration": ["113eeaceeb6d482c30", "Keep meeting notes evidence usable across a system migration", "/images/thumbnails/generated/overseasvirtualassistant-keep-meeting-notes-evidence-usable-across-a-system-migration.png"], "/blog/overseasvirtualassistant-prepare-calendar-control-for-an-audit-walkthrough": ["ed2e0b234e3868cf50", "Prepare calendar control for an audit walkthrough", "/images/thumbnails/generated/overseasvirtualassistant-prepare-calendar-control-for-an-audit-walkthrough.png"], "/blog/overseasvirtualassistant-rebuild-trust-in-calendar-control-after-a-wrong-update": ["bab4745579a70deb65", "Rebuild trust in calendar control after a wrong update", "/images/thumbnails/generated/overseasvirtualassistant-rebuild-trust-in-calendar-control-after-a-wrong-update.png"], "/blog/overseasvirtualassistant-review-content-approval-permissions-after-a-role-change": ["4f889e6bf392c72515", "Review content approval permissions after a role change", "/images/thumbnails/generated/overseasvirtualassistant-review-content-approval-permissions-after-a-role-change.png"], "/blog/overseasvirtualassistant-run-a-monthly-meeting-notes-recovery-drill": ["40a372a060c4271d3d", "Run a monthly meeting notes recovery drill", "/images/thumbnails/generated/overseasvirtualassistant-run-a-monthly-meeting-notes-recovery-drill.png"], "/blog/overseasvirtualassistant-set-a-same-day-close-rule-for-research-brief": ["c9f18c172b2fe429a1", "Set a same-day close rule for research brief", "/images/thumbnails/generated/overseasvirtualassistant-set-a-same-day-close-rule-for-research-brief.png"], "/blog/overseasvirtualassistant-write-a-backup-owner-plan-for-crm-hygiene": ["589849697d07f234b9", "Write a backup-owner plan for CRM hygiene", "/images/thumbnails/generated/overseasvirtualassistant-write-a-backup-owner-plan-for-crm-hygiene.png"], "/blog/philippines-virtual-assistant-calendar-management": ["ccda3584cfbc4cb2cf", "When is calendar management a good Philippines virtual assistant role?", ""], "/blog/philippines-virtual-assistant-remote-onboarding": ["11e5dfbdc56119635f", "What should a remote assistant\u2019s first week include?", ""], "/blog/philippines-virtual-assistant-travel-planning": ["db842391c7d11afc84", "Travel planning support from a Philippines virtual assistant", ""]}, aliases={}, prefix='/post-covers-v1/';
 function route(link) {
  try {
   const url=new URL(link,location.href);
   if(url.hostname.replace(/^www\./,'')!==location.hostname.replace(/^www\./,''))return '';
   const p=decodeURIComponent(url.pathname).replace(/\/+$/,'');return aliases[p]||p;
  }catch{return ''}
 }
 const dest=a=>route(a.href);
 function isPhoto(i){
  return !i.closest('footer,nav,[role=navigation]') && !/avatar|logo|author-|favicon|stealthagents-team|signature[.]|profile-picture|[/-](chart|graph|figure|diagram)[-./]/i.test(i.src)
 }
 function apply(i,p,hero){
  const [id,title]=data[p],src=prefix+id+'.webp';
  if(i.getAttribute('src')===src && i.dataset.cover===id && !i.srcset)return;
  i.dataset.cover=id;i.removeAttribute('srcset');i.removeAttribute('sizes');
  i.closest('picture')?.querySelectorAll('source').forEach(s=>s.removeAttribute('srcset'));
  i.alt=title;i.width=1200;i.height=630;i.loading=hero?'eager':'lazy';
  i.style.setProperty('object-fit','contain','important');
  i.style.setProperty('object-position','center','important');
  if(getComputedStyle(i).position!=='absolute'){
   i.style.setProperty('height','auto','important');i.style.setProperty('aspect-ratio','1200 / 630','important');
   i.style.setProperty('max-width','100%','important');
  }
  i.setAttribute('src',src)
 }
 function fresh(){
  const img=document.createElement('img');img.style.cssText='display:block;width:100%;margin:0 auto 1rem;border-radius:8px;max-height:660px';return img
 }
 function refresh(){
  const p=route(location.href);if(!/^\/(blog|research)(\/|$)/.test(p))return;
  const main=document.querySelector('main')||document.body;
  const h=main.querySelector('h1')||document.querySelector('h1');
  if(data[p]&&h){
   const old=data[p][2];
   const imgs=Array.from(main.querySelectorAll('img')).filter(i=>isPhoto(i)&&!i.closest('a[href]')?.matches('a[href*="/blog/"],a[href*="/research/"]'));
   let i=imgs.find(x=>x.dataset.cover===data[p][0])||imgs.find(x=>old&&decodeSafe(x.src).includes(old))||imgs.find(x=>x.closest('[class*="hero"],[class*="cover"],[class*="featured"]')&&!x.closest('[class*="related"]'));
   if(!i){i=fresh();h.after(i)}
   apply(i,p,true);
  }
  const seen=new Set();
  for(const a of main.querySelectorAll('a[href]')){
   const q=dest(a);if(!data[q]||q===p||a.closest('nav,footer,[role=navigation]'))continue;
   let card=a.closest('article,li')||a.closest('[class*="card"],[class*="Card"]')||a;
   const placeholder=a.querySelector('.gradient-placeholder');
   if(placeholder){placeholder.style.display='none';if(!a.querySelector('img'))a.prepend(fresh())}
   if(card!==a&&Array.from(card.querySelectorAll('a[href]')).some(b=>data[dest(b)]&&dest(b)!==q))card=a;
   let img=Array.from(a.querySelectorAll('img')).find(isPhoto)||Array.from(card.querySelectorAll('img')).find(isPhoto);
   if(!img&&!data[p]&&!seen.has(q)&&!a.closest('p,aside')&&(card!==a||a.querySelector('h2,h3,h4')||a.closest('h2,h3,h4'))){
    img=fresh();(card===a?a:card).prepend(img)
   }
   if(img){apply(img,q,false);seen.add(q)}
  }
 }
 function decodeSafe(v){try{return decodeURIComponent(v)}catch{return v}}
 let frame=0;
 function queue(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 if(!window.__postCoverWatch){
  window.__postCoverWatch=new MutationObserver(queue);
  window.__postCoverWatch.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']});
  window.addEventListener('pageshow',queue);window.addEventListener('popstate',queue);
  refresh()
 }
})();
