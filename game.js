'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const game=$('game'), modal=$('modal'), panel=$('panel'), couple=$('couple'),
    land=$('location'), thing=$('find'), pair=$('pair'), weather=$('weather'), magic=$('magic');
  const prefs=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(pointer:coarse)');
  const {recipient,signature,memories,letter}=window.GIFT;
  const total=memories.length;
  const sites=['Christmas Lane','Snowlight Cinema','Lantern Woods','The Christmas Market','Wish Lake','Home for Christmas'];
  const key='our-little-christmas.4.'+recipient;
  const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
  let found=0,read=false,audio=true,mode='home',index=0,room=0,pos=.5,target=.5,held=0;
  let facing=1,moving=false,exitPanel,lightbox=false,collecting=false;
  let W,H,sceneWidth,flakes=[],sparks=[],lastTick=0,lastSprite=0,fireTime=0,toastTimer;
  try{
    const saved=JSON.parse(localStorage.getItem(key));
    if(saved){
      found=Number.isInteger(saved.found)?clamp(saved.found,0,total):0;
      read=found===total&&!!saved.read;
      audio=saved.audio!==false;
    }
  }catch{}
  function persist(){
    try{localStorage.setItem(key,JSON.stringify({found,read,audio}));}catch{}
    $('count').textContent=found+'/'+total;
    $('album').setAttribute('aria-label','Memories, '+found+' of '+total+' photos collected');
    $('start').querySelector('span').textContent=read?'Open Gift':found?'Continue':'Start Adventure';
  }
  function notify(message){
    clearTimeout(toastTimer);
    $('toast').textContent=message;
    toastTimer=setTimeout(()=>$('toast').textContent='',2700);
  }
  function soundUI(){
    music.set(audio);
    setIcon($('sound').firstElementChild,audio?'sound':'muted');
    $('sound').setAttribute('aria-pressed',String(audio));
    $('sound').title=audio?'Turn sound off (M)':'Turn sound on (M)';
  }
  $('sound').onclick=()=>{
    audio=!audio;soundUI();persist();
    if(audio){music.resume();music.melody([74,81]);}
  };
  const full=$('fullscreen');
  full.hidden=!document.fullscreenEnabled;
  full.onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch{notify('Fullscreen is unavailable in this browser.');}
  };
  document.addEventListener('fullscreenchange',()=>{
    const on=!!document.fullscreenElement;
    setIcon(full.firstElementChild,on?'shrink':'expand');
    full.setAttribute('aria-label',on?'Exit fullscreen':'Enter fullscreen');
    full.title=full.getAttribute('aria-label')+' (F)';
  });

  function resize(){
    W=game.clientWidth;H=game.clientHeight;
    sceneWidth=Math.max(W,H*1.51);
    weather.width=magic.width=Math.round(W/2);
    weather.height=magic.height=Math.round(H/2);
    flakes=Array.from({length:clamp(Math.round(W*H/6800),50,250)},()=>({
      x:Math.random()*weather.width,y:Math.random()*weather.height,
      speed:5+Math.random()*21,size:Math.random()<.75?1:2,phase:Math.random()*6.28
    }));
    place();sky(0,0);
  }
  let hugUntil=0,hugs=0,hugTimeout;
  const messages=['There you are 🤍','One more pleaseeee','I missed this.','Okay, last one…','I lied hehehe','I love you, divaaa!'];
  $('hug').onclick=()=>{
    const bounds=pair.getBoundingClientRect();
    burst((bounds.left+bounds.width/2)/2,(bounds.top+bounds.height*.42)/2,true);
    hugUntil=performance.now()+1600;
    $('hugText').textContent=messages[hugs++%messages.length];
    clearTimeout(hugTimeout);
    hugTimeout=setTimeout(()=>$('hugText').textContent='',1900);
    music.resume();music.melody([74,81]);
  };
  function tab(next){
    $('hug').hidden=next==='walk';
    $('hugText').textContent='';hugUntil=0;
    mode=next;game.dataset.mode=mode;
    $('titleMenu').hidden=mode!=='home';
    $('home').hidden=mode==='home';
    $('trail').hidden=mode!=='walk';
    $('finale').hidden=mode!=='end';
    held=0;moving=false;collecting=false;lastSprite=0;target=pos;
    if(mode!=='walk'){
      land.style.opacity=0;
      couple.style.left='50%';
      thing.hidden=true;
      persist();
    }
    if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur();
  }
  function direction(){return room===1||room===3?-1:1;}
  function startAt(i){return i===total?.28:i%2?.44:.15;}
  function goal(){return index===total?.74:index%2?.8:.44;}
  function screenX(x){
    const left=W/H<.91?.22:.15;
    const frac=left+(x-.15)/.65*(1-left*2);
    return direction()===1?frac:1-frac;
  }
  function place(){
    if(mode!=='walk')return;
    couple.style.left=screenX(pos)*100+'%';
    thing.style.left=screenX(goal())*100+'%';
    if(room>0&&room<=4){
      const x=(room-1)%2,y=Math.floor((room-1)/2);
      const progress=clamp((pos-.15)/.65,0,1);
      const pan=prefs.matches?.5:.12+.76*(direction()===1?progress:1-progress);
      land.style.backgroundSize=(sceneWidth*2+8)+'px '+(H*2+8)+'px';
      land.style.backgroundPosition=(-2-x*(sceneWidth+4)-(sceneWidth-W)*pan)+'px '+(-2-y*(H+4))+'px';
    }
  }
  function journey(i){
    const was=room,prev=mode;
    tab('walk');index=i;room=Math.floor(index/2);
    pos=target=startAt(i);facing=direction();
    const mail=i===total, noun=mail?'letter':'photo';
    land.style.opacity=room===0||mail?0:1;
    $('destination').innerHTML='<small>'+(mail?'A letter for you':'Memory '+(i+1)+' of '+total)+'</small>'+sites[room];
    $('how').textContent=((touch.matches||W<620)?'Tap the glowing '+noun+' to walk to it':'Click the '+noun+' or use the arrow keys');
    setIcon($('pickup'),mail?'mail':'photo');
    if(!mail)$('pickup').insertAdjacentHTML('beforeend',clueImage(i));
    thing.hidden=false;
    thing.setAttribute('aria-label','Walk to the glowing '+noun);
    place();
    if(!prefs.matches && (prev!=='walk'||was!==room)){
      $('land').animate([{opacity:.45},{opacity:1}],{duration:430});
      $('destination').animate([{opacity:0,translate:'0 -10px'},{opacity:1,translate:'0 0'}],{duration:430});
    }
    if(!mail){const preload=new Image();preload.src=memories[i].photo;}
  }
  function begin(){
    music.resume();
    if(read){finish();return;}
    music.melody([69,74,78,81]);journey(found);
  }
  $('start').onclick=begin;
  $('replay').onclick=()=>{
    found=0;read=false;persist();sparks=[];
    magic.getContext('2d').clearRect(0,0,magic.width,magic.height);
    begin();
  };
  $('home').onclick=()=>{tab('home');music.melody([74,69]);};
  function finish(){
    read=true;tab('end');
    drawCoupon($('coupon'),recipient);
    Promise.all([document.fonts.load('40px Silk'),document.fonts.load('96px Jersey')]).then(()=>drawCoupon($('coupon'),recipient));
    music.melody([62,66,69,74,78,81,86]);
    fireTime=0;
  }
  function walkTo(x){
    if(mode!=='walk'||modal.open||collecting)return;
    held=0;target=clamp(x,.115,goal());
    if(prefs.matches){pos=target;place();if(pos===goal())collect();}
  }
  thing.onclick=()=>walkTo(goal());
  game.addEventListener('click',e=>{
    if(e.target.closest('button,dialog')||modal.open)return;
    if(mode==='walk'){
      const x=direction()===1?e.clientX/W:1-e.clientX/W;
      const left=W/H<.91?.22:.15;
      let hit=.15+(x-left)*.65/(1-left*2);
      walkTo(hit>=goal()-.06?goal():hit);
    }else{
      burst(e.clientX/2,e.clientY/2,true);music.melody([74,78]);
    }
  });
  function collect(){
    if(collecting||mode!=='walk')return;
    moving=false;held=0;collecting=true;thing.hidden=true;
    const captured=index;
    if(captured<total)found=Math.max(found,captured+1);
    persist();music.melody(captured===total?[62,69,74,78,81]:[74,78,81,86]);
    burst(screenX(pos)*magic.width,magic.height*.77,false);
    setTimeout(()=>{
      if(mode!=='walk'||index!==captured||!collecting)return;
      if(captured===total)showLetter(finish);
      else story(captured,false);
    },prefs.matches?0:330);
  }
  function move(dt){
    if(mode!=='walk'||collecting||modal.open)return;
    if(held)target=held===direction()?goal():.115;
    const delta=target-pos;
    moving=Math.abs(delta)>.0001;
    if(!moving)return;
    facing=Math.sign(delta)*direction();
    const speed=clamp(H/W*.36,.215,.37);
    pos+=Math.sign(delta)*Math.min(Math.abs(delta),dt*speed);
    place();
    if(pos>=goal()-.0001){pos=goal();collect();}
  }

  // One native modal holds the album, individual prints, zoomed photos and letter.
  function show(content,onClose,focus){
    held=0;moving=false;target=pos;lightbox=false;
    panel.replaceChildren(content);
    exitPanel=onClose;
    if(!modal.open)modal.showModal();
    panel.scrollTop=0;
    (focus||$('close')).focus({preventScroll:true});
  }
  function closePanel(){
    if(!modal.open)return;
    const callback=exitPanel;
    exitPanel=null;modal.close();panel.replaceChildren();callback?.();
  }
  $('close').onclick=closePanel;
  modal.addEventListener('cancel',e=>{e.preventDefault();closePanel();});
  modal.addEventListener('click',e=>{
    if(e.target===modal)closePanel();
  });
  function el(tag,cls,content){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(content!=null)node.textContent=content;
    return node;
  }
  function button(text,cls,action){
    const b=el('button',cls,text);b.onclick=action;return b;
  }
  function pic(i){
    const m=memories[i],img=el('img','picture');
    img.src=m.photo;img.alt=m.alt;img.draggable=false;
    return img;
  }
  function album(){
    if(collecting||modal.open)return;
    const box=el('section','popup book');
    const title=el('h2',null,'Our memories');title.id='panelTitle';
    const shelf=el('div','shelf');
    for(let i=0;i<total;i++){
      const b=button('','tile',()=>story(i,true));
      if(i>=found){
        b.disabled=true;b.innerHTML=icon('lock');b.setAttribute('aria-label','Memory '+(i+1)+' is locked');
      }else{
        b.append(pic(i));b.title=memories[i].title;
        b.setAttribute('aria-label','Read '+b.title);
      }
      shelf.append(b);
    }
    const msg=found===0?'Walk to the glowing photos to fill this album. There’s a letter waiting for you at the end.':
      found<total?'Choose a photo to read its story again.':read?'Ten photos, one little world, and you.':'All ten photos! There’s a letter waiting back in the village.';
    box.append(el('div','kicker',found+' of '+total+' photos'),title,shelf,el('p',null,msg));
    const actions=el('div','row');
    if(read)actions.append(button('Read letter','pixel red',()=>showLetter(()=>album())));
    actions.append(button(mode==='home'&&!read?(found?'Continue':'Start Adventure'):mode==='walk'?'Back to walk':'Close album',read?'pixel':'pixel red',()=>{
      closePanel();if(mode==='home'&&!read)begin();
    }));
    box.append(actions);
    show(box,null,$('close'));
  }
  $('album').onclick=album;
  function story(i,fromAlbum){
    const m=memories[i],box=el('section','popup story');
    const title=el('h2',null,m.title);title.id='panelTitle';
    const photo=button('','polaroid',()=>enlarge(i,fromAlbum));
    photo.setAttribute('aria-label','Enlarge photo');
    const heart=el('i');heart.innerHTML=icon('heart');
    photo.append(pic(i),heart);
    const back=()=>fromAlbum?album():journey(i+1);
    const next=button(fromAlbum?'Back to album':i===total-1?'Find my letter':'Keep walking','pixel red',closePanel);
    box.append(el('div','kicker','Memory '+(i+1)+' of '+total),photo,title,el('p',null,m.story),next);
    show(box,back,next);
  }
  function enlarge(i,fromAlbum){
    const big=button('','zoom',closePanel);big.id='panelTitle';
    big.setAttribute('aria-label','Return to story');
    big.append(pic(i));show(big,()=>story(i,fromAlbum),big);
    lightbox=true;
  }
  function showLetter(onClose){
    const box=el('article','letter'),heart=el('i');heart.innerHTML=icon('heart');
    const greeting=el('h2',null,window.GIFT.greeting);greeting.id='panelTitle';
    const done=button(read?'Close letter':'One last surprise','pixel red',closePanel);
    box.append(heart,el('div','postmark','December 25 · Christmas Day'),greeting,el('p',null,letter),el('div','signature',signature),done);
    show(box,onClose);
  }
  $('reread').onclick=()=>showLetter(null);
  $('ticket').onclick=()=>{
    const box=el('section','popup reward'),title=el('h2',null,'Our next date');
    title.id='panelTitle';
    const card=el('canvas');card.width=1000;card.height=364;
    drawCoupon(card,recipient);
    const ticket=el('img');
    ticket.src=card.toDataURL('image/png');
    ticket.alt='A date with me. Ice cream for two. For '+recipient+' • No expiry.';
    const hint=el('p','downloadHint');
    const save=button('Save ticket','pixel red',()=>{
      const link=el('a');
      link.download='Our ice cream date.png';
      link.href=ticket.src;
      box.append(link);link.click();link.remove();music.melody([74,81]);
      hint.textContent='You can also hold or right-click the ticket to save the image.';
    });
    box.append(el('div','kicker','Just for '+recipient),title,ticket,
      el('p',null,'Show me this ticket any time you want an ice cream date. You pick the flavors. I’ll take the picture.'),save,hint);
    show(box,null,save);
  };
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey)return;
    const k=e.key.toLowerCase();
    if(k==='m'&&!e.repeat){$('sound').click();return;}
    if(k==='f'&&!e.repeat&&!full.hidden){full.click();return;}
    if(modal.open){
      if(e.repeat&&['enter',' '].includes(k))e.preventDefault();
      if(!lightbox && panel.querySelector('.letter') && (k===' '||k==='enter') && e.target===$('close')){
        e.preventDefault();
        if(panel.scrollHeight-panel.scrollTop-panel.clientHeight<3)closePanel();
        else panel.scrollBy({top:panel.clientHeight*.75,behavior:prefs.matches?'auto':'smooth'});
      }
      return;
    }
    if(k==='escape'&&mode!=='home'){tab('home');return;}
    if(mode==='walk'&&['arrowright','arrowleft','d','a'].includes(k)){
      e.preventDefault();
      if(collecting)return;
      const dir=k==='arrowright'||k==='d'?1:-1;
      if(prefs.matches)walkTo(dir===direction()?goal():.115);
      else held=dir;
    }
    if((k==='enter'||k===' ')&&!e.target.closest('button')){
      e.preventDefault();if(e.repeat)return;
      if(mode==='walk')walkTo(goal());
      if(mode==='home')begin();
    }
  });
  function stop(){if(held){held=0;target=pos;moving=false;}}
  window.addEventListener('keyup',e=>{if(['arrowright','arrowleft','d','a'].includes(e.key.toLowerCase()))stop();});
  window.addEventListener('blur',stop);

  function sky(t,dt){
    const ctx=weather.getContext('2d'),w=weather.width,h=weather.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#fff';
    for(const f of flakes){
      f.y=(f.y+f.speed*dt)%h;
      f.x=(f.x+(Math.sin(t*.001+f.phase)*5+2)*dt+w)%w;
      ctx.globalAlpha=.18+.023*f.speed;
      const x=Math.round(f.x),y=Math.round(f.y);
      ctx.fillRect(x,y,f.size,f.size);
      if(f.size===2&&f.phase>4.5){
        ctx.globalAlpha=.33;ctx.fillRect(x-1,y,4,2);ctx.fillRect(x,y-1,2,4);
      }
    }
    if(mode!=='walk'||room===0||room===5){
      const mobile=W/H<=.75;
      const stars=mobile?[[.13,.34],[.84,.2],[.79,.42],[.43,.115],[.22,.48],[.94,.29]]:
        [[.283,.238],[.72,.201],[.692,.468],[.31,.458],[.598,.107],[.78,.362],[.86,.27],[.253,.35]];
      for(const [i,[u,v]] of stars.entries()){
        const mid=.5+.5*Math.sin(t*.0023+i*2.3);
        const x=Math.round(u*w),y=Math.round(v*h),r=Math.round(1+mid*3);
        ctx.globalAlpha=.32+.6*mid;ctx.fillStyle='#ffe484';
        ctx.fillRect(x-r,y,r*2+1,1);ctx.fillRect(x,y-r-1,1,2*r+3);
        ctx.fillStyle='#fffbe0';ctx.fillRect(x-1,y-1,3,3);
      }
    }
    ctx.globalAlpha=1;
  }
  function burst(x,y,heart){
    if(prefs.matches)return;
    const size=Math.min(magic.width,magic.height)/250;
    const colors=heart?['#ff4966','#ff9d87','#fff8bb']:['#ffdd79','#fff9ca','#ff9d5b'];
    for(let i=0;i<42;i++){
      const a=i*Math.PI/21,s=size*(2+Math.random()*2);
      sparks.push({x,y,dx:heart?16*Math.sin(a)**3*s:Math.cos(a)*20*s,
        dy:heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*s:Math.sin(a)*20*s,
        age:0,color:colors[i%3]});
    }
    if(sparks.length>500)sparks.splice(0,sparks.length-500);
  }
  function effects(t,dt){
    if(mode==='end'&&!modal.open&&!prefs.matches&&t>fireTime){
      burst((.12+Math.random()*.76)*magic.width,(.16+Math.random()*.32)*magic.height,true);
      fireTime=t+1400;
    }
    if(!sparks.length)return;
    const ctx=magic.getContext('2d');
    ctx.clearRect(0,0,magic.width,magic.height);
    for(const s of sparks){
      s.age+=dt;s.x+=s.dx*dt;s.y+=s.dy*dt;s.dy+=26*dt;
      ctx.fillStyle=s.color;ctx.globalAlpha=Math.max(0,1-s.age*.8);
      ctx.fillRect(Math.round(s.x),Math.round(s.y),2,2);
    }
    sparks=sparks.filter(s=>s.age<1.25);
  }
  function frame(t){
    const dt=Math.min((t-lastTick)/1000,.05);
    lastTick=t;
    move(dt);
    if(!prefs.matches)sky(t,dt);
    effects(t,dt);
    if(t-lastSprite>75||!lastSprite){
      drawCouple(pair,t,moving,facing,prefs.matches,mode==='walk'&&index>=2&&index<5,mode==='walk'&&(index===3||index===4||index>=9),t<hugUntil?Math.min(3,Math.ceil((hugUntil-t)/75)):0);
      lastSprite=t;
    }
    requestAnimationFrame(frame);
  }
  installCabin({el,button,show,closePanel,key,prefs});
  installDecember({
    el,button,show,closePanel,prefs,key,
    canOpen:()=>!collecting&&!modal.open,
    completed:()=>read,
    showLetter,
    startWalk:()=>{closePanel();if(mode==='home')begin();}
  });
  document.querySelectorAll('[data-icon]').forEach(n=>setIcon(n,n.dataset.icon));
  drawLogo($('logo'));
  $('dedicated').textContent='For '+recipient;
  $('name').textContent=recipient;
  document.title='Our Little Christmas · For '+recipient;
  persist();soundUI();resize();tab('home');
  window.addEventListener('resize',resize);
  requestAnimationFrame(frame);
})();
