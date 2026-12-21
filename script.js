if ('IntersectionObserver' in window) {
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.documentElement.classList.add('has-js');
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}

const header=document.getElementById('siteHeader');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>70),{passive:true});

const options=document.querySelectorAll('.audit-option');
const panels=document.querySelectorAll('.audit-result');
function selectAudit(target){
  options.forEach(option=>{
    const selected=option.dataset.audit===target;
    option.classList.toggle('active',selected);
    option.setAttribute('aria-pressed',String(selected));
  });
  panels.forEach(panel=>{
    const selected=panel.dataset.auditPanel===target;
    panel.classList.toggle('active',selected);
    panel.hidden=!selected;
  });
}
options.forEach(option=>option.addEventListener('click',()=>selectAudit(option.dataset.audit)));
selectAudit('reservations');
