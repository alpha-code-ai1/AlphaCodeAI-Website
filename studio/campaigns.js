const el=(s)=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
function activate(button){
 for(const b of button.parentNode.querySelectorAll('button'))b.setAttribute('aria-pressed',b===button)
}
all('.screens button').forEach((button,i)=>button.onclick=()=>{
 activate(button)
 all('.screens img').forEach((img,k)=>img.hidden=i!==k)
})
const category=document.body.dataset.modePage
if(category){
 const source=new URLSearchParams(location.search)
 const track=(event,props={})=>{
  const data={event,category,...props}
  for(const key of ['utm_source','utm_medium','utm_campaign'])if(source.has(key))data[key]=source.get(key).slice(0,100)
  ;(window.dataLayer=window.dataLayer||[]).push(data)
 }
 track('offer_view')
 all('a[href="#plan"]').forEach(a=>a.addEventListener('click',()=>track('plan_click')))
 const film=el('video'), preview=el('.preview'), toggle=el('.reelToggle')
 const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
 let requested=!motionPreference.matches, inView=false, first=true, completed=false, lastTime=0
 film.muted=true
 film.autoplay=requested
 function status(){
  const paused=film.paused
  toggle.setAttribute('aria-label',paused?'Play reel':'Pause reel')
  toggle.querySelector('path').setAttribute('d',paused?'M5 2v16l13-8z':'M4 3h4v14H4zM12 3h4v14h-4z')
 }
 function syncFilm(){
  if(requested&&inView&&!document.hidden)film.play().catch(status)
  else film.pause()
  status()
 }
 toggle.onclick=()=>{
  requested=film.paused
  syncFilm()
  track(requested?'reel_play':'reel_pause')
 }
 film.onplaying=()=>{status();if(first){track('reel_start');first=false}}
 film.onpause=status
 film.ontimeupdate=()=>{
  if(!film.duration)return
  el('.filmTrack i').style.transform='scaleX('+film.currentTime/film.duration+')'
  if(!completed&&lastTime>film.duration*.8&&film.currentTime<lastTime){track('reel_finish');completed=true}
  lastTime=film.currentTime
 }
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncFilm()},{threshold:0.12}).observe(film)
 motionPreference.addEventListener('change',()=>{requested=!motionPreference.matches;syncFilm()})
 document.addEventListener('visibilitychange',syncFilm)
 syncFilm()
 const form=el('.lead')
 const choice=()=>el('.choices [aria-pressed=true] b').textContent
 const advice=el('.advice')
 all('.choices button').forEach(b=>b.onclick=()=>{
  activate(b)
  advice.textContent=b.dataset.advice
  el('.backup').hidden=true
  track('priority_select',{priority:choice()})
 })
 const text=el('#draftBody'),goal=el('#goal'),copy=el('.backup button')
 goal.oninput=()=>el('.backup').hidden=true
 form.onsubmit=e=>{
  e.preventDefault()
  const channel=e.submitter?.value||'whatsapp'
  const title=el('.pitch .tag').textContent+' enquiry'
  text.value=['Hi AlphaCodeAI, I’d like '+form.dataset.request+'.',(category==='applications'?'First users':category==='web-design'?'Website goal':'Workflow')+' — '+choice(),goal.value.trim(),'Could we discuss the first steps, timing and estimated cost?'].filter(Boolean).join('\n\n')
  el('.backup').hidden=false
  copy.textContent='Copy draft'
  track('contact_draft',{channel,priority:choice()})
  if(channel==='whatsapp')window.open(form.dataset.wa+'?text='+encodeURIComponent(text.value),'_blank','noopener,noreferrer')
  else location.href='mailto:'+form.dataset.mail+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text.value)
 }
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(text.value);copy.textContent='Copied'}
  catch{text.focus();text.select();copy.textContent='Draft selected'}
 }
 const pitch=el('.pitch'),canvas=el('.pitch canvas'),ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let w,h,frame,visible=false,x=0,y=0,color
 function resize(){
  const d=Math.min(2,devicePixelRatio)
  w=canvas.clientWidth;h=canvas.clientHeight
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
  color=getComputedStyle(pitch).getPropertyValue('--tone')
  draw(0)
 }
 function draw(time){
  ctx.clearRect(0,0,w,h);ctx.fillStyle=color
  const t=reduced.matches?0:time*.00055
  const count=w<750?108:177
  for(let j=0;j<23;j++){
   const shift=j/23
   for(let i=0;i<count;i++){
    const a=i/count,u=.23+.82*a,depth=Math.cos(a*5+t*.4+shift*1.8)
    const left=w*u+x*depth*12
    const top=h*((w<780?.75:.6)+.23*Math.sin(5.6*a+t*.42+shift*.66)+.17*shift*depth)+y*depth*23
    ctx.globalAlpha=.39*Math.pow(a,.95)*(.7+.3*depth)
    ctx.beginPath()
    ctx.arc(left,top,Math.max(.5,w/1300)*(.88+.59*depth+.25*Math.cos(3*t+i+j)),0,2*Math.PI)
    ctx.fill()
   }
  }
 }
 function loop(time){draw(time);frame=requestAnimationFrame(loop)}
 function update(){
  cancelAnimationFrame(frame);resize()
  if(visible&&!reduced.matches)frame=requestAnimationFrame(loop)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(pitch)
 window.addEventListener('resize',resize)
 window.addEventListener('theme-change',resize)
 reduced.addEventListener('change',update)
 pitch.onpointermove=e=>{
  if(reduced.matches||e.pointerType==='touch')return
  x=e.clientX/w-.5;y=(e.clientY-pitch.getBoundingClientRect().top)/h-.5
  preview.style.setProperty('--ry',(-9+x*18)+'deg')
  preview.style.setProperty('--rx',(3-y*13)+'deg')
 }
 pitch.onpointerleave=()=>{x=y=0;preview.removeAttribute('style')}
}

const previous=new URLSearchParams(location.search).get('from')
const origins={'ai-automations':'Plan my automation','applications':'Scope my app','web-design':'Plan my website'}
if (category){
 for(const a of all('.proofGrid a')){
  const u=new URL(a.href)
  u.searchParams.set('from',category)
  a.href=u
  a.addEventListener('click',()=>window.dataLayer.push({event:'client_story',category}))
 }
}
if(Object.hasOwn(origins,previous)&&el('.story')){
 for(const a of all('.bar .ink,.outro .btn,.profile .actions .inline')){
  a.href='../../'+previous+'/index.html#plan'
  a.firstChild.textContent=origins[previous]+' '
 }
 const back=el('.profile .back')
 if(back){
  back.href='../../'+previous+'/index.html#work'
  back.lastChild.textContent=' Client work'
 }
}
