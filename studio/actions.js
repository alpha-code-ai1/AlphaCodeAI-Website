import {ScrollTrigger} from "gsap/ScrollTrigger"
const team = document.querySelector("#jobTeam")
if (team) {
  team.parentElement.hidden = false
  team.onchange = () => {
    const rows = document.querySelectorAll(".jobRow")
    let count = 0
    for (const row of rows) {
      row.hidden = team.selectedIndex > 0 && row.dataset.team !== team.value
      if (!row.hidden) count++
    }
    document.querySelector(".jobHeading sup").textContent = count
    ScrollTrigger.refresh()
  }
  team.onchange()
}
const copyTemplate = document.querySelector(".jobDetail details button")
if (copyTemplate) {
  copyTemplate.hidden = false
  copyTemplate.onclick = async () => {
    const box = copyTemplate.previousElementSibling
    try {
      await navigator.clipboard.writeText(box.value)
      copyTemplate.textContent = "Copied"
    } catch {
      box.focus()
      box.select()
      copyTemplate.textContent = "Selected for copying"
    }
  }
}
const all=(s,p=document)=>[...p.querySelectorAll(s)]
const choose=(b,sel)=>all(sel,b.parentElement).forEach(q=>q.setAttribute('aria-pressed',q===b))
const refresh=()=>requestAnimationFrame(()=>ScrollTrigger.refresh())
for(const b of all('[data-filter]'))b.onclick=()=>{
 choose(b,'button')
 for(const row of all('[data-group]')){
  row.hidden=b.dataset.filter!=='-1'&&row.dataset.group!==b.dataset.filter
  const item=row.querySelector('.project')
  if(item&&!row.hidden){item.style.visibility='visible';item.style.opacity=1}
 }
 refresh()
}
for(const b of all('[data-view]'))b.onclick=()=>{
 choose(b,'button')
 all('.scenario').forEach((el,i)=>el.hidden=i!==Number(b.dataset.view))
 refresh()
}
for(const demo of all('.demo')){
 const buttons=all('[data-step]',demo),next=demo.querySelector('.advance')
 let index=0
 function show(i){
  index=i
  choose(buttons[i],'button')
  all('.stepRead p',demo).forEach((el,k)=>el.hidden=i!==k)
  next.firstChild.textContent=i===buttons.length-1?'Start again ':'Next step '
  refresh()
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 next.onclick=()=>show((index+1)%buttons.length)
}
const brief=document.querySelector('.brief')
if(brief){
 const pick=brief.querySelector('select'),need=brief.querySelector('#need')
 if(all('option',pick).some(o=>o.value===location.hash.slice(1)))pick.value=location.hash.slice(1)
 const draft=brief.querySelector('.draft'),box=draft.querySelector('textarea'),copy=draft.querySelector('button')
 brief.oninput=()=>{draft.hidden=true;need.setCustomValidity('')}
 brief.onsubmit=e=>{
  e.preventDefault()
  if(!need.value.trim()){need.setCustomValidity('Tell us about the task you want to improve.');need.reportValidity();return}
  const name=brief.querySelector('#person').value.trim(),tools=brief.querySelector('#tools').value.trim()
  const subject=pick.value?pick.selectedOptions[0].textContent:'Project enquiry'
  const text=['Hello AlphaCodeAI,',pick.value?'I’m interested in '+subject+'.':'I’d like help choosing a starting point.',need.value.trim(),tools?'Current tools: '+tools:'',name?'Thanks,\n'+name:''].filter(Boolean).join('\n\n')
  draft.hidden=false;box.value=text;copy.textContent='Copy draft'
  const email=document.querySelector('.direct a[href^="mailto"]').href,wa=document.querySelector('.direct a[href*="wa.me"]').href
  if(e.submitter?.value==='whatsapp')window.open(wa+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')
  else location.href=email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)
 }
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(box.value);copy.textContent='Copied'}
  catch{box.focus();box.select();copy.textContent='Draft selected for copying'}
 }
}

