'use strict';
art.sun=[19,19,'<path fill="#ffbd43" d="M8 0h3v3H8zM8 16h3v3H8zM0 8h3v3H0zM16 8h3v3h-3zM2 2h2v1h1v2H3V4H2zM14 3h1V2h2v2h-1v1h-2zM2 15h1v-1h2v2H4v1H2zM14 14h2v1h1v2h-2v-1h-1z"/><path fill="#ff932f" d="M7 4h5v1h2v2h1v5h-1v2h-2v1H7v-1H5v-2H4V7h1V5h2z"/><path fill="#ffe574" d="M7 4h5v1h1v2h1v4h-1v1h-2v1H6v-1H5v-2H4V7h1V5h2z"/><path fill="#fffde5" d="M7 5h3v1H8v1H7v2H6V6h1z"/>'];

// A small sunrise over the lake, inspired by the seventh letter.
function summerLake(canvas){
  canvas.width=208;canvas.height=54;
  const ctx=canvas.getContext('2d');
  const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  let seed=27;
  function rnd(n){seed=seed*16807%2147483647;return Math.floor(n*seed/2147483647);}
  const bands=['#71539e','#9255a4','#b95897','#d56691','#eb788b','#ff9080','#ffad77','#ffca81','#ffdf8c'];
  bands.forEach((color,i)=>rect(0,i*4,208,4,color));
  for(let i=0;i<70;i++){
    const x=rnd(208),y=rnd(12);
    rect(x,y,1,1,'#ffd7b5');if(i%11===0){rect(x-1,y,3,1,'#ffe9bf');rect(x,y-1,1,3,'#fff6d6');}
  }
  for(const [x,y,w] of [[19,14,32],[34,17,28],[142,9,24],[163,11,32],[8,20,59],[158,18,34],[108,22,45]]){
    for(let j=0;j<w;j+=3)rect(x+j,y-rnd(2),5,2,'#ffad94');
    rect(x-2,y,w+6,1,'#ffd18e');
  }
  for(let y=-10;y<=10;y++){
    const r=Math.round(Math.sqrt(107-y*y));
    rect(97-r,27+y,r*2+1,1,y>5?'#ffed98':'#ffffc4');
  }
  const deep='#211d4d';
  for(let x=0;x<208;x++){
    const offset=Math.abs(100-x)/100;
    const peak=32-Math.round(offset*(10+6*Math.sin(x/12)+3*Math.cos(x/4))+rnd(2));
    rect(x,peak,1,35-peak,'#b75685');
    const front=34-Math.round(offset*(9+3*Math.sin(x/9)+rnd(3)));
    rect(x,front,1,36-front,'#724783');
  }
  ['#f98389','#e57891','#bc6295','#8c5895','#594595','#39306d'].forEach((c,i)=>rect(0,35+i*3,208,5,c));
  for(let i=0;i<170;i++)rect(rnd(208),35+rnd(19),2+rnd(9),1,i%2?'#fedda34d':'#71398644');
  for(let i=0;i<54;i++){
    const y=rnd(19),x=94+rnd(14+y)-12;
    rect(x,35+y,2+rnd(11),1,y<7?'#ffed99':'#ffae7d');
  }
  function pine(x,y,h,c){
    rect(x,y-h,1,h,c);
    for(let j=0;j<h-3;j++){
      const w=Math.floor(j*.23-(j%5===0?1:0));
      if(w>0)rect(x-w,y-h+j,2*w+1,1,c);
    }
  }
  for(let side=0;side<2;side++)for(let i=0;i<64;i++){
    const x=side?207-i:i;
    const y=38-Math.floor(i/18);
    rect(x,y-2,1,3,'#47336a');
    if(i%3===0)pine(x,y-2,Math.round((64-i)*.14)+rnd(4),'#47336a');
    if(i<45){
      const base=43-Math.floor(i*.11);
      rect(x,base-2,1,4,deep);
      if(i%6===1)pine(x,base-1,Math.round((44-i)*.6)+rnd(6),deep);
    }
  }
  for(let side=0;side<2;side++)for(let i=0;i<54;i++){
    const x=side?207-i:i;
    rect(x,42+Math.round(i*.23)-rnd(3),1,16,deep);
  }
  for(const x of [114,143,171,196])rect(x,47,3,7,deep);
  rect(110,46,98,3,deep);rect(110,46,96,1,'#573167');
  const silhouettes=[
    ['   x  x    ','  xxxxxx   ',' xxxxxxxx  ','  xxxxxxx  ','  xxxxxxx  ','  xxxxxx   ','   xxxx    ','  xxxxxx   ',' xxxxxxxx  ',' xxxxxxxx  ',' xxxxxxxxx ','xxxxxxxxxx ','xxxxxxxxxxx','xxxxxxxxxxx'],
    ['   xxxx    ','  xxxxxx   ',' xxxxxxxx  ',' xxxxxxxxx ',' xxxxxxxxx ',' xxxxxxxx  ',' xxxxxxxx  ',' xxxxxxxxx ',' xxxxxxxxx ','xxxxxxxxxxx','xxxxxxxxxxx','xxxxxxxxxxx']
  ];
  silhouettes.forEach((p,k)=>p.forEach((line,j)=>[...line].forEach((v,i)=>{
    if(v==='x')rect(122+k*9+i,46-p.length+j,1,1,deep);
  })));
  [' xx xx ','xxxxxxx','xxxxxxx',' xxxxx ','  xxx  ','   x   '].forEach((s,j)=>[...s].forEach((c,i)=>{
    if(c==='x')rect(129+i,23+j,1,1,'#fff7de');
  }));
}

function installDecember({el,button,show,closePanel,prefs,key,canOpen,completed,showLetter,startWalk}){
  const {recipient,december,summerDate,cat}=window.GIFT;
  const $=id=>document.getElementById(id);
  const readDays=new Set();
  const postKey=key+'.letters';
  try{for(const day of JSON.parse(localStorage.getItem(postKey)||'[]'))readDays.add(day);}catch{}
  const dates=december.map((_,i)=>i===21?'22 + 23':String(i<21?i+1:i+2));
  const stamp=(name)=>{const i=el('i');i.innerHTML=icon(name);return i;};
  function heading(text){
    const h=el('h2',null,text);h.id='panelTitle';return h;
  }
  function mailbox(last){
    const box=el('section','popup mailroom');
    const shelf=el('div','postboxes');
    const finalDay=dates.length;
    let focus;
    [...dates,'25'].forEach((date,i)=>{
      const final=i===finalDay;
      const b=button('','envelope',()=>openDay(i));
      b.setAttribute('aria-label',final?'Christmas Day letter':i===21?'December 22 and 23':'December '+date);
      b.append(stamp(final&&!completed()?'lock':'mail'),el('span',null,date));
      if(i===21)b.classList.add('double');
      if(final)b.classList.add('christmas');
      if(readDays.has(i)||(final&&completed()))b.classList.add('opened');
      shelf.append(b);
      if(last===i)focus=b;
    });
    box.append(el('div','kicker','December 2026'),heading('My little letters'),shelf,
      el('p',null,completed()?'All 25 days of my romantic yapping, in one place hehehe':'I saved the Christmas Day letter for the end of our walk 🤍'));
    show(box,null,focus);
  }
  function openDay(i){
    music.melody([74,78,81]);
    if(i===dates.length){
      if(completed()){showLetter(()=>mailbox(i));return;}
      const box=el('section','popup sealed');
      const go=button('Go to our walk','pixel red',startWalk);
      box.append(stamp('mail'),heading('For Christmas morning'),
        el('p',null,'You’re going to have to come find this one, my love hehehe. Collect all ten photos and look for the glowing envelope.'),
        go,button('Back to letters','pixel',()=>mailbox(i)));
      show(box,null,go);return;
    }
    readDays.add(i);
    try{localStorage.setItem(postKey,JSON.stringify([...readDays]));}catch{}
    const box=el('article','letter daily');
    const next=button(i===dates.length-1?'Christmas Day':'Next letter','pixel red',()=>openDay(i+1));
    const nav=el('div','row');
    nav.append(button('All letters','pixel',closePanel),next);
    const postmark=heading('December '+dates[i]);
    const name=el('div','postmark',i===21?'A two-in-one Christmas special':i===22?'Christmas Eve':'A little letter for '+recipient);
    box.append(stamp('mail'),name,postmark,el('p',null,december[i]),nav);
    show(box,()=>mailbox(i));
  }
  $('letters').onclick=()=>{if(canOpen()){music.resume();mailbox();}};
  // Like the original Valentine, count down to midnight in the viewer's time zone.
  const target=new Date(summerDate+'T00:00:00');
  const pretty=target.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  const year=target.getFullYear();
  const dateKey=key+'.summer.'+summerDate;
  const ideas=[
    ['Late night drive','No destination, just you, me and our absolutely phenomenal singing abilities HAHAHA. You’re in charge of the playlist.'],
    ['Sunrise picnic','I’ll bring breakfast and a blanket. You bring your gorgeous little self. Now we just have to figure out how to actually wake up that early hehehe'],
    ['Ice cream date','Two little cups, two spoons, and a very serious obligation to take another picture together exactly like the one in our album.']
  ];
  let pick=null;
  try{pick=localStorage.getItem(dateKey);}catch{}
  if(pick!=='yes'&&!ideas.some(([name])=>name===pick))pick=null;
  function remember(value){
    pick=value;
    try{value?localStorage.setItem(dateKey,value):localStorage.removeItem(dateKey);}catch{}
  }
  function updateClock(){
    const ms=Math.max(0,target.getTime()-Date.now());
    const t=Math.ceil(ms/1000),days=Math.floor(t/86400),hours=Math.floor(t/3600)%24;
    const short=days?days+'d':hours?hours+'h':t?'Soon!':'Summer!';
    const text=days?days+(days===1?' day':' days')+' until summer':hours?hours+(hours===1?' hour':' hours')+' until summer':t?'Summer starts soon!':'Summer is here!';
    const label=$('summerLabel');
    if(label.textContent!==text){
      label.textContent=text;
      $('summerShort').textContent=short;
      $('summer').title=text+' · '+pretty;
      $('summer').setAttribute('aria-label','Countdown to our summer, '+text);
    }
    const clock=$('summerClock');
    if(!clock)return;
    const vals=[days,hours,Math.floor(t/60)%60,t%60];
    clock.hidden=!t;
    $('summerArrived').hidden=!!t;
    vals.forEach((n,i)=>{
      const num=clock.children[i].firstElementChild;
      const value=String(n).padStart(2,'0');
      if(num.textContent!==value)num.textContent=value;
    });
  }
  function hearts(box){
    if(prefs.matches)return;
    for(let i=0;i<25;i++){
      const h=el('span','flutter','♥');h.setAttribute('aria-hidden','true');
      h.style.left=Math.random()*96+'%';h.style.fontSize=(14+Math.random()*26)+'px';
      box.append(h);
      const sway=(Math.random()-.5)*100;
      const a=h.animate([{opacity:0,transform:'translateY(0)'},{opacity:1,offset:.13},{opacity:0,transform:'translate('+sway+'px,-440px) rotate(25deg)'}],
        {duration:1600+Math.random()*1000,delay:Math.random()*450,fill:'both'});
      a.onfinish=()=>h.remove();
    }
  }
  function summer(){
    const box=el('section','popup summer');
    const lake=el('canvas','sunset');lake.setAttribute('aria-hidden','true');summerLake(lake);
    const when=el('time','kicker',pretty);when.dateTime=summerDate;
    const clock=el('div','clock');clock.id='summerClock';clock.setAttribute('role','timer');
    for(const unit of ['Days','Hours','Minutes','Seconds']){
      const part=el('div');
      part.append(el('span'),el('small',null,unit));clock.append(part);
    }
    const arrived=el('div','arrived','SUMMER IS HERE!!! 🤍');arrived.id='summerArrived';arrived.hidden=true;
    const valentines=el('div','valentines');
    const image=el('img','cat');image.src=cat;image.alt='The gray cat holding a red heart from our first Valentine’s Day.';
    const answer=el('div','answer');
    const talk=(message)=>el('h3',null,message);
    function renderAnswer(focus){
      answer.replaceChildren();
      if(!pick){
        const row=el('div','answerRow');
        const yes=button('Yes! 🤍','pixel red',()=>{
          remember('yes');music.melody([74,78,81,86,90]);renderAnswer(true);hearts(box);
        });
        const no=button('No','pixel',closePanel);
        let escapes=0;
        function dodge(){
          if(prefs.matches||escapes>=2)return false;
          const gap=Math.floor(Math.max(0,(row.clientWidth-yes.offsetWidth-no.offsetWidth-22)/2));
          no.style.translate=escapes++?'0':Math.min(52,gap)+'px -15px';
          return true;
        }
        no.onpointerenter=e=>{if(e.pointerType==='mouse')dodge();};
        no.onclick=e=>{if(e.detail===0||!dodge())closePanel();};
        row.append(yes,no);
        answer.append(talk(recipient+', will you be my summer date?'),row);
      }else if(pick==='yes'){
        const plans=el('div','plans');
        for(const [name] of ideas){
          plans.append(button(name,'plan',()=>{
            remember(name);music.melody([81,86]);renderAnswer(true);
          }));
        }
        answer.append(talk('WOOOOP WOOOOOOOP!!!'),el('p',null,'Which one are we doing first, divaaa?'),plans);
      }else{
        const idea=ideas.find(([name])=>name===pick);
        answer.append(talk(idea[0]+' it is!!!'),el('p',null,idea[1]),
          button('Pick another date','changePlan',()=>{remember('yes');renderAnswer(true);}));
      }
      if(pick){
        answer.append(button('Ask me again hehehe','changePlan',()=>{remember(null);renderAnswer(true);}));
      }
      if(focus)answer.querySelector('button').focus({preventScroll:true});
    }
    renderAnswer(false);valentines.append(image,answer);
    box.append(lake,heading('Our summer '+year),when,clock,arrived,valentines);
    show(box,null);updateClock();
  }
  $('summer').onclick=()=>{if(canOpen()){music.resume();summer();}};
  updateClock();
  setInterval(updateClock,1000);
  document.addEventListener('visibilitychange',updateClock);
}
