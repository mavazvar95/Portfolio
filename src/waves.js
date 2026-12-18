(() => {
  const stage = document.querySelector(".stage");
  const surface = document.querySelector("#waveField");
  const ctx = surface.getContext("2d");
  const button = document.querySelector("#waveControl");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let width, height,
    phase = 0,
    last = 0,
    frame = 0;
  let targetX = 0,
    targetY = 0,
    px = 0,
    py = 0;
  let visible = false,
    active = true,
    playing = !preference.matches;

  const opening=stage.parentElement, intro=document.querySelector('#introCopy'),
    demo=document.querySelector('#codeDemo'), slider=document.querySelector('#minutes'),
    rain=document.querySelector('#rain'), step=document.querySelector('#sceneStep');
  const scenarios=@@scenarios;
  const modes=['Bus','Bike','Metro'];
  const modeName={Bus:'Bus',Bike:'[[t:Bike]]',Metro:'Metro'};
  let blend=0, selected=[], times={}, page=-1;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>x*x*(3-2*x);
  function compute(){
    const wait=Number(slider.value);
    const [best,results]=scenarios[Number(rain.checked)][wait];
    times=results;
    selected=modes.filter(m=>times[m]===times[best]);
    document.querySelector('#waitValue').textContent=wait;
    document.querySelector('#minuteLabel').textContent=wait+' min';
    document.querySelector('#weather').textContent=rain.checked?'True':'False';
    document.querySelector('#winner').textContent='→ '+selected.map(mode => modeName[mode]).join(' + ')+' · '+times[best]+' min'+(selected.length>1?'[[t: (tie)]]':'[[t: · fastest]]');
    slider.setAttribute('aria-valuetext',wait+'[[t: minutes]]');
    paint();
  }
  slider.oninput=rain.onchange=compute;
  function geometry(small){
    const y0=small?demo.getBoundingClientRect().bottom-stage.getBoundingClientRect().top+13:height*.26;
    const h=small?Math.max(92,height-y0-90):height*.52;
    const x0=width*(small?.092:.55), w=width*(small?.816:.37);
    return {x0,y0,w,h};
  }
  function point(u,r,G){
    const {x0,y0,w,h}=G;
    const t=clamp((u-.09)/.23)*clamp((.91-u)/.23);
    return [x0+w*u,y0+h*(.5+(r-1)*.39*t)];
  }
  function diagram(G,small){
    const {x0,y0,w,h}=G;
    ctx.save();ctx.globalAlpha=ease(clamp((blend-.77)/.23));
    ctx.lineJoin='round';ctx.lineCap='round';
    const dot=(x,y,r,fill)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()};
    for(const r of [0,1,2].sort((a,b)=>Number(selected.includes(modes[a]))-Number(selected.includes(modes[b])))){
      const mode=modes[r],on=selected.includes(mode),color=on?'#ff814f':'#a19d97';
      ctx.beginPath();
      for(const u of [0,.09,.32,.68,.91,1])ctx.lineTo(...point(u,r,G));
      ctx.strokeStyle=color;ctx.lineWidth=on?4:1.6;ctx.stroke();
      for(const u of [.32,.68]){
        const [x,y]=point(u,r,G);dot(x,y,on?5:3,color);dot(x,y,1.8,'#121315');
      }
      for(let j=0;j<3;j++){
        const [x,y]=point((phase*2.7/times[mode]+j/3)%1,r,G);
        if(on)dot(x,y,9,'#ff815533');
        dot(x,y,on?4.3:2.2,on?'#fff5db':'#e5e0dc');
      }
      const [x,y]=point(.5,r,G);
      ctx.font=(small?'11px':'14px')+' Plex, monospace';ctx.textAlign='center';
      ctx.fillStyle=on?'#ffad80':'#f1ede4';
      ctx.fillText(modeName[mode]+' · '+times[mode]+' min',x,y-(small?10:16));
    }
    for(const [x,name] of [[x0,'[[t:Home]]'],[x0+w,'[[t:Work]]']]){
      const y=y0+h/2;
      dot(x,y,9,'#f3efe9');dot(x,y,5,'#141516');
      ctx.font='600 '+(small?12:16)+'px Manrope';ctx.fillStyle='#f6f1e8';ctx.fillText(name,x,y+30);
    }
    ctx.restore();
  }
  function resize() {
    width=surface.clientWidth;
    height=surface.clientHeight;
    const dpr=Math.min(devicePixelRatio,1.8);
    surface.width=Math.round(width*dpr);
    surface.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    paint();
  }
  function paint() {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    const small=width<=760;
    const {sin,cos,PI}=Math;
    const n=small?72:120;
    const time=phase*.72;
    const crest=.76+.052*sin(time)+px*.035;
    const rise=.29+.04*cos(time*1.35)+py*.045;
    const dots=[];
    const G=geometry(small);
    if(blend===1){diagram(G,small);return}

    // Two families of streamlines with staggered crests and a travelling pulse.
    for(let b=0;b<2;b++){
      const count=b?(small?36:55):(small?62:96);
      for(let j=0;j<count;j++){
        const d=j/(count-1), f=d-.5;
        const alpha=.5+.5*cos(d*9-time*1.8);
        const intensity=sin(PI*d)**.55;
        const edge=j%17===2;
        ctx.globalAlpha=(1-.84*blend)*(b?.56:.92)*(.42+.58*alpha)*(.3+.7*intensity);
        ctx.strokeStyle=b?'#ffe9d6':edge?'#ffd0ab':d<.26?'#ffab79':d<.7?'#ff6c30':'#f64416';
        ctx.lineWidth=edge?1.55:small?.82:1.04;
        const pulse=(phase*.13+j*.167)%1;
        ctx.beginPath();
        for(let l=0;l<=n;l++){
          const u=l/n;
          const angle=10.4*(u-crest)+2.5*f;
          const x=u+.045*f*cos(angle+time*.63);
          const fold=sin(7*u+f*3.4+time*.87);
          const y=b
            ?.57+.135*cos(11*u+time*.6+3*f)+.18*f+.1*sin(6*u-2.6*f-time*.77)
            :.54-rise*cos(angle)+.35*f+.095*fold+.04*sin(17*u+time+f*4);
          const X=width*(small?2.08*x-1.03:x);
          const Y=height*(small?.49+.44*y:y);
          const [a,c]=point(u,Math.floor(d*2.999),G);
          ctx.lineTo(X+(a-X)*blend,Y+(c-Y)*blend);
          if(edge&&l===Math.round(pulse*n))dots.push([X,Y]);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    ctx.globalAlpha=1-blend;
    for(const [x,y] of dots){
      ctx.fillStyle='#ff692744';ctx.beginPath();ctx.arc(x,y,6,0,2*PI);ctx.fill();
      ctx.fillStyle='#fff3cf';ctx.beginPath();ctx.arc(x,y,2,0,2*PI);ctx.fill();
    }
    ctx.globalAlpha=1-blend;
    const mask=small?ctx.createLinearGradient(0,0,0,height):ctx.createLinearGradient(0,0,width,0);
    mask.addColorStop(0,'#000e');
    mask.addColorStop(small?.54:.49,'#000f');
    mask.addColorStop(small?.68:.66,'#0000');
    ctx.globalCompositeOperation="destination-out";
    ctx.fillStyle=mask;ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation="source-over";
    ctx.globalAlpha=1;
    if(blend>.77)diagram(G,small);
  }
  function tick(now) {
    if (now - last >= 1000 / 32) {
      const dt = Math.min(0.06, (now - last) / 1000);
      phase += dt * 0.78;
      last = now;
      const follow = 1 - Math.exp(-dt * 5);
      px += (targetX - px) * follow;
      py += (targetY - py) * follow;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (playing && active && visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    button.classList.toggle("still", !playing);
    button.setAttribute("aria-label", playing ? "[[t:Pause waves]]" : "[[t:Play waves]]");
    button.title = button.getAttribute("aria-label");
  }
  button.onclick = () => {
    playing = !playing;
    sync();
  };
  stage.addEventListener("pointermove", (ev) => {
    if (!active || !playing) return;
    const rect = stage.getBoundingClientRect();
    targetX = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    targetY = ((ev.clientY - rect.top) / rect.height) * 2 - 1;
  });
  stage.addEventListener("pointerleave", () => {
    targetX = targetY = 0;
  });
  preference.addEventListener("change", () => {
    playing = !preference.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new ResizeObserver(resize).observe(surface);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(stage);
  function scrollWaves() {
    const span=opening.offsetHeight-stage.offsetHeight;
    const progress=clamp(-opening.getBoundingClientRect().top/span);
    blend=preference.matches?Number(progress>=.5):ease(clamp((progress-.06)/.68));
    const show=blend>=.5;
    intro.style.opacity=clamp(1-blend*2);
    demo.style.opacity=clamp(blend*2-1);
    if(page!==Number(show)){
      page=Number(show);
      intro.inert=show;demo.inert=!show;
      step.textContent=show?'[[t:View projects ↓]]':'[[t:Commute demo ↓]]';
    }
    if(!playing||preference.matches)paint();
  }
  function showCode(){
    window.scrollTo({top:opening.getBoundingClientRect().top+scrollY+(opening.offsetHeight-stage.offsetHeight)*.87,behavior:preference.matches?'instant':'smooth'});
  }
  document.querySelector('#tryCode').onclick=showCode;
  step.onclick=()=>page?document.querySelector('#work').scrollIntoView():showCode();
  window.addEventListener("scroll",scrollWaves,{passive:true});
  window.addEventListener("resize",scrollWaves);
  preference.addEventListener("change",scrollWaves);
  compute();
  scrollWaves();
  resize();
  sync();
})();
