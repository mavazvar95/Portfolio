const menuEl=document.querySelector('#menu'),navEl=document.querySelector('nav');
function toggle(open){
 navEl.classList.toggle('open',open);menuEl.setAttribute('aria-expanded',open);menuEl.textContent=open?'[[t:Close ×]]':'[[t:Menu +]]'
}
menuEl.onclick=()=>toggle(!navEl.classList.contains('open'))
navEl.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navEl.classList.contains('open')){toggle(false);menuEl.focus()}})
document.querySelector('header').onfocusout=e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}
const links=[...navEl.querySelectorAll('a[href^="#"]')],sections=[...document.querySelectorAll('section[id]:not(#traffic-twin,#street-level),footer')]
function locationMark(){
 const id=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?'contact':sections.filter(e=>e.getBoundingClientRect().top<=innerHeight*.32).at(-1)?.id
 for(const a of links)if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
}
window.addEventListener('scroll',locationMark,{passive:true});locationMark()
const all=q=>[...document.querySelectorAll(q)]
for(const e of all('#filters,#ranges,.hud,canvas'))e.hidden=false
function buttons(id,onChange){
 const list=all(id+' button')
 list.forEach((b,i)=>b.onclick=()=>{list.forEach(e=>e.setAttribute('aria-pressed',e===b));onChange(b,i)})
}
const workProjects = document.querySelector('#work-projects')
const workCards = [...workProjects.querySelectorAll('article')]
const workCount = document.querySelector('#work-count')
buttons('#filters', (button, index) => {
 workProjects.classList.toggle('filtered', index !== 0)
 let visible = 0
 for (const card of workCards) {
  card.hidden = index !== 0 && card.dataset.group !== button.textContent
  visible += Number(!card.hidden)
 }
 workCount.textContent = visible === 1 ? '[[t:1 project]]' : `[[t:${visible} projects]]`
})
const trips=@@trips
buttons('#ranges',b=>{
 const key=parseInt(b.textContent),legs=trips[key]
 document.querySelector('#towns').textContent=key===250?'Bembibre → Arévalo → Tembleque → Jaén':'La Bañeza → Valdemoro → Valdepeñas'
 document.querySelector('#result').textContent=key+'[[t: km of usable range · ]]'+(legs.length-1)+'[[t: stops]]'
 all('.bar').forEach((row,i)=>{
  row.hidden=!legs[i]
  if(!row.hidden){
   row.classList.toggle('longest',legs[i]===Math.max(...legs))
   row.querySelector('i').style.width=legs[i]/3.5+'%'
   row.lastElementChild.textContent=legs[i].toLocaleString(document.documentElement.lang,{minimumFractionDigits:1,maximumFractionDigits:1})+' km'
  }
 })
})
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const obs=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.animate([{transform:'translateY(22px)',opacity:.35},{transform:'translateY(0)',opacity:1}],{duration:570,easing:'cubic-bezier(.2,.7,.15,1)'});obs.unobserve(target)}
 }))
 all('article,h2,.intro h1,.intro p').forEach(e=>obs.observe(e))
 if(matchMedia('(pointer:fine)').matches){
 const b=document.querySelector('.button')
 b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.08)+'px,'+((e.clientY-r.top-r.height/2)*.12)+'px)'}
 b.onpointerleave=()=>b.style.transform=''
 }
}

document.querySelector('#explain').onclick=()=>document.querySelector('#example').showModal()
document.querySelector('#researchLink').onclick=()=>document.querySelector('#example').close()
