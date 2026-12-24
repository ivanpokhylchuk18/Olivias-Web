'use strict';

// Photo clues use the same palette and block size as the walkers.
const clues = [
  null,
  fluffy.concat([' xwwx        xwwx  ',' xwwx        xwwx  ','  xx          xx   ']),
  [
    '   xxxxxxxxx   ','   xuuuuuuwx   ','   xwxxxxxxx   ','   xwxxxxxxx   ',
    '   xwxrxxrxx   ','   xwrrrrrrx   ','   xwrrrrrrx   ','   xwxrrrrxx   ',
    '   xwxxrrxxx   ','   xwxxxxxxx   ','   xwxxxxxxx   ','   xwwwxuuwx   ','   xxxxxxxxx   '
  ],
  [
    '                   ','       a   a       ','      arraara      ','       rrrrr       ',
    '        ccc        ','         c         ','                   ',' xxxxxxxx xxxxxxxx ',
    ' xxwwwwwxxxwwwwwxx ','  xwuuwwxxxwuuwwx  ','  xuuuuwx xuuuuwx  ','  xvvvuux xvvuuvx  ',
    '   xxxxx   xxxxx   ','                   '
  ],
  [
    '  wwwwwwwwwww  ','  uuuuuuuuuuu  ','  wgsssssssgw  ','  wgswwswwsgw  ','  wgsyysyysgw  ',
    '  wgszzjzzsgw  ','  wgzjeeejzgw  ','  wgjegggejgw  ','  wgjegggejgw  ','  wgejjjjjegw  ',
    '  wggggrrggyw  ','  wgggrarrggw  ','  wgggccgcggw  ','  wgggggggggw  ','  uuuuuuuuuuu  '
  ],
  [
    '         xxxxx  ','      xxxnnwwx  ','    xxnlnnwwnx  ','   xnllwwnnnnx  ','  xlnlwwwnnnkx  ',
    '  xnlwwwnnnnkx  ','  xlwwwnnnnkx   ','  xnwwnnnnkkx   ','  xwnnnnnkkx    ','  xwwnnkkxx     ',
    '  xwknxxx       ','  xxxx          '
  ],
  [
    '        yyy     ','        y       ','        y       ','        y       ','   xjjjjjjjjx   ',
    '  xzzzzzzzzzzx  ','  xeeeeeeeeeex  ','   xwyyyyyyux   ','   xwywwwyyux   ','    xywjyjyx    ',
    '    xwyyyyux    ','    xyyyyyux    ','    xjjjjjex    ','     xxxxxx     '
  ],
  [
    '      xxx       ','    xxwwwxx     ','   xwwoowwwx    ','   xwwwwwwux    ','  xawwuuuuuux   ',
    '  xrawarwwwwwx  ','  xaraaawwwwwx  ','  xrrraawwwwux  ','   xxrrcuuuux   ',
    '    xyllyylx    ','    xlyylnnx    ','     xlyylx     ','     xnylnx     ','      xyxx      ','      xnx       ','       x        '
  ],
  [
    '      u   u     ','     u   u      ','      u   u     ','                ','  wwwwwwwwwww   ',
    '  wuuuuuuuuuw   ','  wwwwwwwwwwwww ','  wwwarwwwwwwuw ','  wwrarawwwwu w ','  wwwrawjwwwu w ',
    '  wwjwjeewwwwww ','  uwwwewwwwwu   ','   uuuuuuuuu    ','    vvvvvvv     '
  ],
  [
    '      rrra     ','     rarrrr    ','    rarrcrrr   ','   rcaaaarcrr  ','  rcrrarrrrcr  ','  rcrrrrrrrcrr ',
    '  rcrrcrrrrccr ',' wwccccccccccc ',' wwuuuuuuuuuuu ',' wwuuuuuuuuuuu ','    wwwwwwwwww '
  ]
];
function clueImage(i){
  const rows=clues[i];
  if(!rows)return '';
  const size=Math.max(...rows.map(r=>r.length),rows.length);
  const pixels=rows.map((row,y)=>[...row].map((c,x)=>
    c===' '?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+inks[c]+'"/>'
  ).join('')).join('');
  return '<span class="souvenir"><svg viewBox="0 0 '+size+' '+rows.length+'" shape-rendering="crispEdges" aria-hidden="true">'+pixels+'</svg></span>';
}

function drawCoupon(canvas,name){
  const c=canvas.getContext('2d');
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
  function label(text,x,y,font,color,width){
    c.fillStyle=color;c.textAlign='center';c.font=font;c.fillText(text,x,y,width);
  }
  const dark='#411833', burgundy='#ad2443', red='#de3643',cream='#ffedba';
  c.clearRect(0,0,1000,364);
  for(const [n,color] of [[0,dark],[8,'#ffeac2'],[15,burgundy],[22,cream]]){
    rect(n+20,n,960-2*n,364-2*n,color);
    rect(n,n+20,1000-2*n,324-2*n,color);
  }
  rect(798,22,158,320,red);rect(948,42,30,280,red);
  for(let j=26;j<344;j+=24)rect(792,j,8,12,dark);
  for(const x of [0,1000]){
    c.clearRect(x-14,150,28,64);
    c.clearRect(x-26,162,52,40);
  }
  function print(rows,x,y,s,paint){
    rows.forEach((row,j)=>[...row].forEach((v,i)=>{
      if(v!==' ')rect(x+s*i,y+s*j,s,s,paint||inks[v]);
    }));
  }
  const heart=[' xx xx ','xxxxxxx','xxxxxxx',' xxxxx ','  xxx  ','   x   '];
  print(clues[7],34,97,11);
  for(const x of [74,194]){
    rect(x,111,8,28,'#d48e40');rect(x-10,121,28,8,'#d48e40');
  }
  print(heart,841,96,13,cream);
  label('XMAS',886,246,'56px Jersey',cream,129);
  label('A DATE WITH ME',493,104,'40px Silk',burgundy,500);
  label('Ice cream for two',493,207,'96px Jersey',dark,530);
  label('For '+name+'  •  No expiry',493,283,'48px Jersey',burgundy,522);
}
