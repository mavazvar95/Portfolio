(()=>{
const geo=@@geo,trip=geo.routes[0],root=$('.journey'),stage=$('.journey .stage'),c=$('#terrain'),g=c.getContext('2d'),panels=all('.journey .chapter'),buttons=all('.steps button'),roads=new Image(),canary=new Image(),image=new Image()
let W,H,D,step=0,sceneIndex=-1,frame=0,manual=0
const clamp=n=>Math.min(1,Math.max(0,n)), mix=(a,b,u)=>a+(b-a)*u,smooth=t=>t*t*(3-2*t)

function path(pts){g.beginPath();for(const [x,y] of pts)g.lineTo(x,y)}
function dot(x,y,r,colour){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=colour;g.fill()}
function render(){
 frame=0
 if(!root.closest("details").open||!W||!H)return
 let top=root.getBoundingClientRect().top
 if(top>innerHeight||top<-root.offsetHeight)return
 step=manual
 const i=Math.round(step),small=W<=760,base=Math.floor(Math.min(2,step)),t=smooth(clamp((step-base-.09)/.82))
 const tween=(v)=>mix(v[base],v[base+1],t)
 if(i!==sceneIndex){
 sceneIndex=i
 panels.forEach((p,k)=>{p.inert=k!==i;p.classList.toggle('active',k===i);buttons[k].setAttribute('aria-pressed',i===k)})
 $('#nextscene em').textContent=i===3?'[[t:Results]]':'[[t:Next chapter]]'
 $('#rangelegend').textContent=i===3?'[[t:350 km range]]':'[[t:250 km range]]'
 $('.old').hidden=i!==3
 }
 $('.track i').style.width=step/3*100+'%'
 panels.forEach((p,k)=>{
 const dist=k-step;p.style.opacity=k===i?1:0
 p.style.transform='translate3d(0,'+Math.max(-48,Math.min(48,dist*72))+'px,0)'
 })
 const cx=tween([557,308,285,308]),cy=tween([510,477,278,477])
 const lens=small?Math.min((H*.395)/740,W*.81/520):Math.min((H-260)/740,W*.4/500)
 const overview=small?Math.min(W*.94/1250,H*.405/1050):Math.min(W*.56/1250,(H-220)/1030)
 const z=tween([overview,lens*.92,lens*2.82,lens*.92]), dx=W*(small?.505:tween([.69,.72,.72,.72])),dy=small?H*.676:H*.519
 const X=x=>dx+(x-cx)*z,Y=y=>dy+(y-cy)*z
 g.setTransform(D,0,0,D,0,0);g.fillStyle='#111416';g.fillRect(0,0,W,H)
 g.save();g.translate(dx-cx*z,dy-cy*z);g.scale(z,z)
 if(image.naturalWidth){
 g.globalAlpha=.48;g.drawImage(image,-80,0,1180,1000);g.globalAlpha=1
 for(const [x,y,dx,dy] of [[-80,0,110,0],[-80,0,0,75],[1100,1000,-100,0],[1100,1000,0,-80]]){
 const shade=g.createLinearGradient(x,y,x+dx,y+dy)
 shade.addColorStop(0,'#111416');shade.addColorStop(1,'#11141600')
 g.fillStyle=shade;g.fillRect(-80,0,1180,1000)
 }
 }
 path(geo.coast);g.closePath();g.fillStyle='#292b2c';g.fill();g.strokeStyle='#9f998d88';g.lineWidth=.95/z;g.stroke();g.clip()
 if(image.naturalWidth)g.drawImage(image,-80,0,1180,1000)
 g.fillStyle='#0c10120a';g.fillRect(-80,0,1180,1000)
 g.restore()
 g.save()
 g.globalCompositeOperation='screen'
 if(roads.naturalWidth){
  g.globalAlpha=mix(.85,.21,smooth(clamp(step)))
  g.drawImage(roads,X(-80),Y(0),1350*z,1060*z)
 }
 if(canary.naturalWidth&&step<.65){
  g.globalAlpha=1-smooth(step/.65)
  const x=X(815),y=Y(748)
  g.globalCompositeOperation='source-over'
  g.fillStyle='#111416';g.fillRect(x,y,350*z,186*z)
  g.globalCompositeOperation='screen'
  g.drawImage(canary,x,y,350*z,186*z)
  g.strokeStyle='#eee4cc55';g.lineWidth=.8;g.strokeRect(x,y,350*z,186*z)
  g.fillStyle='#eee4cc';g.font=(small?9:11)+'px Plex, monospace';g.fillText('CANARIAS',x+2,y-6)
 }
 g.restore()
 g.save();g.translate(dx-cx*z,dy-cy*z);g.scale(z,z)
 g.globalAlpha=smooth(clamp((step-.32)*2))
 if(step>.32)for(const [x,y,cluster] of geo.stations)dot(x,y,(cluster?1.55:1.05)/z,cluster?'#f4e5cfbd':'#f6edd794')
 g.restore()
 g.strokeStyle='#dac9ac1c';g.lineWidth=.6
 for(let k=-150;k<1300;k+=100){
 path([[X(k),0],[X(k),H]]);g.stroke();path([[0,Y(k)],[W,Y(k)]]);g.stroke()
 }
 const A=trip['250'],B=trip['350']
 const trace=(r,color,width,dash=[])=>{
 g.setLineDash(dash);path(r.path.map(([a,b])=>[X(a),Y(b)]));g.lineJoin='round';g.lineCap='round';g.strokeStyle=color;g.lineWidth=width;g.stroke();g.setLineDash([])
 }
 const alt=smooth(clamp((step-2.37)*2))
 const active=alt>.5?B:A
 if(alt>.5)trace(A,'#ffffffaa',1.8,[3,6])
 trace(active,'#200e05a9',small?6:9);trace(active,'#ff6026',small?3:4.7)
 const progress=step<1?.39*(1-step):step<=2?.32*(step-1):.32+.68*(step-2)
 const pos=(active.path.length-1)*progress,lower=Math.floor(pos),upper=Math.ceil(pos)
 const current=active.path[lower].map((val,k)=>mix(val,active.path[upper][k],pos-lower))
 let px=X(current[0]),py=Y(current[1])
 if(!reduce.matches && i>0){
 for(let j=1;j<=3;j++){g.beginPath();g.arc(px,py,j*(small?13:24),0,Math.PI*2);g.strokeStyle='rgba(255,111,50,'+(.87-j*.18)+')';g.lineWidth=1;g.stroke()}
 dot(px,py,15,'#ff60263b');dot(px,py,6,'#ffe9dc')}
 active.stops.forEach(([a,b,name],j)=>{
 const x=X(a),y=Y(b),end=j===0||j===active.stops.length-1
 if(x<-10||x>W+10||y<75||y>H-42)return
 if(i===0&&!end){dot(x,y,small?2:3.2,'#fff');return}
 const focus=i===2&&(j===1||j===2)
 dot(x,y,end||focus?8:5,'#fff');dot(x,y,end||focus?5:3,'#ff6026')

 const size=small?11:end||focus?16:13
 g.font=(focus||end?'700 ':'500 ')+size+'px Manrope, Arial'
 const tw=g.measureText(name).width,invert=x+tw+32>W-12||(i!==0&&small&&j%2&&x>tw+32)
 const xx=invert?x-tw-19:x+19
 g.fillStyle='#101112ec';g.fillRect(xx-6,y-size*.5-5,tw+12,size+11)
 g.fillStyle='#fff';g.textBaseline='middle';g.fillText(name,xx,y)
 })
}
const visuals=all('.projects .art')
function parallax(){
 if(reduce.matches)return;
 for(const el of visuals){
  const r=el.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight)continue
  const p=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height)
  el.style.setProperty('--travel',p*10+'%')
 }
}
function schedule(){if(!frame)frame=requestAnimationFrame(()=>{render();parallax()})}
function size(){W=stage.clientWidth;H=stage.clientHeight;D=Math.min(1.65,devicePixelRatio);c.width=W*D;c.height=H*D;schedule()}
const study=root.closest('details')
function closeStudy(){
 study.open=false
 study.querySelector('summary').focus({preventScroll:true})
}
$('#leaveRoute').onclick=closeStudy
function go(k){
 if(k===4){closeStudy();$('#play').scrollIntoView();return}
 manual=k
 schedule()
}
study.addEventListener('toggle',()=>{
 if(!study.open)return
 if(!image.src)loadMap()
 manual=0
 size()
 window.scrollTo({top:root.getBoundingClientRect().top+scrollY,behavior:reduce.matches?'instant':'smooth'})
})
buttons.forEach((b,k)=>b.onclick=()=>go(k))
$('#nextscene').onclick=()=>go(sceneIndex+1)
function loadMap(){
roads.onload=canary.onload=image.onload=schedule
roads.src='@@roads';canary.src='@@canary'
image.src='@@relief'
}
document.fonts.ready.then(schedule);new ResizeObserver(size).observe(stage)
addEventListener('scroll',schedule,{passive:true});reduce.addEventListener('change',schedule);size()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting','incoming');observer.unobserve(e.target)}}))
if(!reduce.matches)all('.jobs details').forEach(e=>{e.classList.add('incoming');observer.observe(e)})
if(!reduce.matches)all('article').forEach(e=>{e.classList.add('waiting');observer.observe(e)})
})()
