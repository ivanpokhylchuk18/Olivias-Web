'use strict';
// The game and the printed set use the same two-sided keepsake.
const enamel=[
  ['Cranberry','#a2183a','#661a36'],
  ['Evergreen','#116152','#093b3a'],
  ['Midnight','#303366','#151835']
];
function paintOrnament(canvas,img,choice,back,gift){
  const c=canvas.getContext('2d'),[,face,shadow]=enamel[choice.color],gold='#f4c471',light='#fff1b8';
  canvas.width=canvas.height=1080;
  c.translate(540,540);
  function circle(x,y,r,fill){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();
  }
  function star(x,y,r,fill){
    c.fillStyle=fill;c.fillRect(x-r,y-r/4,r*2,r/2);c.fillRect(x-r/4,y-r,r/2,r*2);
    c.fillRect(x-r*.5,y-r*.5,r,r);
  }
  function heart(x,y,s){
    c.fillStyle='#e02d46';
    [' xx xx ','xxxxxxx','xxxxxxx',' xxxxx ','  xxx  ','   x   '].forEach((l,j)=>[...l].forEach((v,i)=>{
      if(v==='x')c.fillRect(x+(i-3.5)*s,y+(j-3)*s,s,s);
    }));
  }
  function label(text,y,font,ink,max){
    c.fillStyle=ink;c.font=font;c.textAlign='center';c.fillText(text,0,y,max);
  }
  const rim=c.createLinearGradient(-320,-450,360,510);
  [gold,light,'#d78d3c',light,gold].forEach((color,i)=>rim.addColorStop(i/4,color));
  for(const [radius,color] of [[534,shadow],[522,rim],[508,face],[479,gold],[474,face]])circle(0,0,radius,color);
  for(let i=0;i<96;i++){
    const a=Math.PI*2*i/96;
    circle(Math.cos(a)*493,Math.sin(a)*493,5,i%2?gold:light);
  }
  for(let i=0;i<32;i++){
    const a=Math.PI*2*i/32;
    const x=Math.cos(a)*431,y=Math.sin(a)*431;
    if(y>300||y< -414)continue;
    if(i%2===0)star(x,y,24,light);
    else circle(x,y,6,gold);
  }
  circle(0,-439,32,gold);circle(0,-439,22,shadow);circle(0,-439,18,'#fffdf4');
  c.save();c.translate(0,-7);
  circle(0,0,391,shadow);circle(0,0,382,rim);circle(0,0,365,'#fff4d9');
  if(!back){
    c.save();c.beginPath();c.arc(0,0,362,0,Math.PI*2);c.clip();
    const ratio=[.405,.42,.42,.48,.49,.41,.389,.413,.39,.414][choice.photo]||.45;
    const width=img.naturalWidth||img.width,height=img.naturalHeight||img.height;
    const side=Math.min(width,height),sy=Math.max(0,Math.min(height-side,height*ratio-side/2));
    c.imageSmoothingQuality='high';
    c.drawImage(img,(width-side)/2,sy,side,side,-362,-362,724,724);c.restore();
    star(-311,270,25,light);star(311,270,25,light);
  }else{
    heart(0,-263,12);
    label('Remember when?',-147,'78px Caveat',face,534);
    let lines;
    for(let size=46;size>=26;size-=2){
      c.font=size+'px Lora';
      lines=[];let line='';
      for(let word of gift.ornament.trim().split(/\s+/)){
        const trial=line?line+' '+word:word;
        if(c.measureText(trial).width>562&&line){lines.push(line);line=word;}
        else line=trial;
      }
      if(line)lines.push(line);
      if(lines.length*size<226){
        const step=size*1.28;
        lines.forEach((str,j)=>label(str,26+(j-(lines.length-1)/2)*step,c.font,'#342038',554));
        break;
      }
    }
    label('Ivan & '+gift.recipient,239,'76px Caveat',face,444);
  }
  c.restore();
  label('2026',451,'86px Jersey',light,208);
}

art.door=[15,16,'<path fill="#60213d" d="M2 0h11v15H2z"/><path fill="#ffc064" d="M1 0h13v16H1z"/><path fill="#772338" d="M3 2h9v14H3z"/><path fill="#d6423f" d="M4 3h7v12H4z"/><path fill="#ffedb4" d="M5 3h2v3H5zM8 3h2v3H8zM5 7h2v2H5zM8 7h2v2H8zM9 11h2v2H9z"/>'];

function installCabin({el,button,show,closePanel,key,prefs}){
  const gift=window.GIFT, notes=gift.openWhen;
  const saved=key+'.ornament';
  let hung;
  try{
    const stored=JSON.parse(localStorage.getItem(saved));
    if(stored&&gift.memories[stored.photo]&&enamel[stored.color])hung=stored;
  }catch{}
  const head=text=>{const n=el('h2',null,text);n.id='panelTitle';return n;};
  const illustrated=(i,cls='')=>{
    const span=el('span','vignette '+cls);
    span.style.backgroundPosition=(i%3)*50+'% '+(i<3?0:100)+'%';
    return span;
  };
  function inside(justHung=false){
    const box=el('section','popup cabin');
    const scene=el('div','living');
    scene.setAttribute('role','group');scene.setAttribute('aria-label','You and me watching the snow fall from our couch.');
    const glass=el('span','windowSnow');
    for(let i=0;i<47;i++){
      const flake=el('span','tinySnow');
      flake.style.cssText='left:'+Math.floor(Math.random()*98)+'%;animation-duration:'+(4+Math.random()*7)+'s;animation-delay:-'+Math.random()*12+'s';
      glass.append(flake);
    }
    scene.append(glass,el('span','fireside'));
    const options=el('div','cabinOptions');
    const areas=[
      ['tree',hung?'Our ornament':'Make an ornament',()=>ornaments()],
      ['stockings','Open when…',()=>library()],
      ['coffee','A good morning',()=>morning()]
    ];
    for(const [cls,label,act] of areas){
      const hit=button('','hotspot '+cls,act);
      hit.setAttribute('aria-label',label);hit.title=label;
      if(cls==='tree'&&hung){
        const globe=el('img','onTree');globe.src=gift.memories[hung.photo].photo;globe.alt='';
        globe.style.setProperty('--trim',enamel[hung.color][1]);hit.append(globe);
      }else hit.innerHTML=icon('twinkle');
      scene.append(hit);
      const option=button(label,'roomLink',act);
      const token=el('i');token.innerHTML=icon(cls==='tree'?'twinkle':cls==='stockings'?'mail':'sun');option.prepend(token);
      options.append(option);
    }
    const heading=head('One day, at home');
    box.append(scene,heading,el('p',null,justHung?'There it is, divaaa. Our very own Christmas ornament 🤍':'Remember day 3? I was thinking about that morning again.'),options);
    show(box,null);
    if(justHung&&!prefs.matches){
      scene.querySelector('.onTree').animate([{transform:'translateY(-40px) scale(1.75)',opacity:0},{transform:'translateY(2px) rotate(-10deg)'},{transform:'rotate(7deg)'},{transform:'none'}],{duration:900,easing:'ease-out'});
      music.melody([74,78,81,86]);
    }
  }
  function morning(){
    const box=el('article','letter morning');
    box.append(el('div','kicker postmark','A little letter from someday'),head('On the kitchen counter'),
      el('p',null,gift.someday),el('div','signature',gift.signature),button('Back to the couch','pixel red',closePanel));
    show(box,()=>inside());
  }
  function library(last){
    const box=el('section','popup library'),grid=el('div','postcards');
    let focus;
    notes.forEach((note,i)=>{
      const card=button('','postcard',()=>openNote(i));
      card.append(illustrated(i),el('span',null,note.title));
      grid.append(card);
      if(last===i)focus=card;
    });
    box.append(el('div','kicker','A few extra letters hehehe'),head('Open when…'),grid,button('Back to the couch','pixel',closePanel));
    show(box,()=>inside(),focus);
  }
  function openNote(i){
    const box=el('article','letter illustrated');
    box.append(illustrated(i),el('div','postmark','Open when…'),head(notes[i].title),el('p',null,notes[i].body),
      el('div','signature',gift.signature),button('All six letters','pixel red',closePanel));
    show(box,()=>library(i));music.melody([74,81]);
  }
  function ornaments(){
    const choice=hung?{...hung}:{photo:8,color:0};
    const box=el('section','popup ornamentRoom');
    const compose=el('div','arrange');
    const preview=button('','flip',()=>{back=!back;turn();});
    const face=el('canvas'),message=el('canvas'),flipLabel=el('span','flipLabel');
    const invitation='Remember how I wanted us to pick an ornament every year? You get to pick this one, my love.';
    const prompt=el('p',null,invitation);
    let back=false,seq=0;
    function turn(){
      prompt.textContent=back?gift.ornament:invitation;
      face.hidden=back;message.hidden=!back;
      flipLabel.textContent=back?'See the photo':'Read the back';
      preview.setAttribute('aria-label',flipLabel.textContent);
      if(!prefs.matches)preview.animate([{transform:'scaleX(.08)'},{transform:'scaleX(1)'}],{duration:230,easing:'ease-out'});
    }
    preview.append(face,message,flipLabel);
    const tools=el('div','trims'),photos=el('div','photoChoices'),palette=el('div','palette'),row=el('div','row');
    const hang=button('Hang it on our tree','pixel red',()=>{
      hung={...choice};
      try{localStorage.setItem(saved,JSON.stringify(hung));}catch{}
      inside(true);
    });
    const save=button('Save both sides','pixel',()=>{
      const sheet=el('canvas');sheet.width=2240;sheet.height=1130;
      const ctx=sheet.getContext('2d');
      ctx.fillStyle='white';ctx.fillRect(0,0,sheet.width,sheet.height);
      ctx.drawImage(face,25,25);ctx.drawImage(message,1135,25);
      const img=el('img','savedOrnament');
      img.alt='Front and back of our 2026 ornament';
      const view=el('section','popup downloadOrnament');
      const a=el('a','pixel red','Download PNG');
      try{
        img.src=sheet.toDataURL('image/png');a.href=img.src;
        a.download='Our Christmas ornament 2026.png';
      }catch{
        hint.textContent='Use the single-file game to save your ornament.';return;
      }
      view.append(head('Our 2026 ornament'),img,el('p',null,'Cut out both circles, glue the backs together and thread a ribbon through the little gold ring.'),a,
        button('Back to ornament','pixel',closePanel));
      show(view,()=>{show(box,()=>inside(),save);});
    });
    const hint=el('p','ornHint');
    async function paint(){
      const id=++seq;
      save.disabled=hang.disabled=true;
      [...photos.children].forEach((node,i)=>node.setAttribute('aria-pressed',String(i===choice.photo)));
      [...palette.children].forEach((node,i)=>node.setAttribute('aria-pressed',String(i===choice.color)));
      const img=photos.children[choice.photo].firstChild;
      try{
        await Promise.all([img.decode(),document.fonts.load('86px Jersey'),document.fonts.load('78px Caveat'),document.fonts.load('46px Lora')]);
        if(id!==seq)return;
        paintOrnament(face,img,choice,false,gift);paintOrnament(message,img,choice,true,gift);
        message.setAttribute('aria-label',gift.ornament);
        face.setAttribute('aria-label',gift.memories[choice.photo].alt);
        save.disabled=hang.disabled=false;hint.textContent='';
      }catch{if(id===seq)hint.textContent='That photo didn’t load. Please pick another one.';}
    }
    gift.memories.forEach((memory,i)=>{
      const b=button('','pickPhoto',()=>{choice.photo=i;back=false;turn();paint();});
      const im=el('img');im.src=memory.photo;im.alt='';b.title=memory.title;
      b.setAttribute('aria-label','Choose '+memory.title);
      b.append(im);photos.append(b);
    });
    enamel.forEach(([name,color],i)=>{
      const b=button('','paintChip',()=>{choice.color=i;paint();});
      b.style.setProperty('--paint',color);b.title=name;b.setAttribute('aria-label',name+' frame');
      palette.append(b);
    });
    tools.append(el('div','kicker','Pick a picture'),photos,el('div','kicker','Pick a color'),palette);
    compose.append(preview,tools);row.append(hang,save);
    box.append(el('div','kicker','Christmas 2026'),head('Our ornament'),prompt,compose,row,hint);
    show(box,()=>inside());turn();paint();
  }
  document.getElementById('door').onclick=()=>inside();
}
