'use strict';

// A music-box waltz. Schedule a little ahead of the animation to keep time
// even as the browser decodes a photo or lays out the next scene.
const music = (() => {
  let ctx, bus, next, step = 0, timer, enabled=true;
  const bars=[
    [50,57,62,66, 69,0,74,0,78,0], [47,54,59,62, 78,0,76,74,71,0],
    [43,50,55,59, 71,0,74,0,79,0], [45,52,57,61, 76,0,0,0,73,0],
    [50,57,62,66, 74,0,78,0,81,0], [42,49,54,57, 85,0,81,78,76,0],
    [43,50,55,59, 74,0,71,0,69,0], [45,52,57,61, 73,0,0,0,0,0],
    [47,54,59,62, 74,0,78,0,83,0], [42,49,54,57, 81,0,78,0,73,0],
    [43,50,55,59, 74,0,71,74,78,0], [50,57,62,66, 76,74,0,0,0,0],
    [40,47,52,55, 71,0,74,0,79,0], [45,52,57,61, 81,0,79,78,76,0],
    [50,57,62,66, 74,0,69,0,66,0], [50,57,62,66, 62,0,0,0,0,0]
  ];
  function tone(note,at,vol,duration,bell=false){
    if(!enabled||!ctx||!note) return;
    for(const [factor,level,decay] of bell?[[1,1,1],[2.002,.16,.65],[3.99,.042,.32]]:[[1,1,1],[2,.12,.65]]){
      const o=ctx.createOscillator(), v=ctx.createGain();
      o.frequency.value=440*Math.pow(2,(note-69)/12)*factor;
      v.gain.setValueAtTime(.00001,at);
      v.gain.exponentialRampToValueAtTime(vol*level,at+(bell?.009:.04));
      v.gain.exponentialRampToValueAtTime(.00001,at+duration*decay);
      o.connect(v);v.connect(bus);o.start(at);o.stop(at+duration*decay+.02);
    }
  }
  function schedule(){
    if(!enabled||!ctx||ctx.state!=='running')return;
    if(next<ctx.currentTime-.15) next=ctx.currentTime+.03;
    while(next<ctx.currentTime+.32){
      const bar=bars[Math.floor(step/6)%bars.length], beat=step%6;
      tone(bar[[0,1,2,3,2,1][beat]],next,beat===0?.13:.065,beat===0?2.7:1.7);
      tone(bar[4+beat],next,.088,2.5,true);
      step++;next+=.368;
    }
  }
  function resume(){
    if(!enabled) return;
    const Player=window.AudioContext||window.webkitAudioContext;
    if(!Player)return;
    if(!ctx){
      ctx=new Player(); bus=ctx.createGain();bus.gain.value=.32;bus.connect(ctx.destination);
      const delay=ctx.createDelay(1),echo=ctx.createGain();
      delay.delayTime.value=.554;echo.gain.value=.18;
      bus.connect(delay);delay.connect(echo);echo.connect(ctx.destination);
      next=ctx.currentTime+.1;
      timer=setInterval(schedule,130);
    }
    if(ctx.state!=='running')ctx.resume().then(schedule).catch(()=>{});
    schedule();
  }
  function melody(notes){
    if(!enabled||!ctx)return;
    notes.forEach((n,i)=>tone(n,ctx.currentTime+i*.105,.147,1.25,true));
  }
  function set(on) {
    enabled=on;
    if(ctx)bus.gain.setTargetAtTime(enabled?.32:0,ctx.currentTime,.04);
    if(!enabled&&ctx)ctx.suspend().catch(()=>{});
  }
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return;
    if(document.hidden)ctx.suspend().catch(()=>{});
    else resume();
  });
  return {resume,set,melody};
})();
