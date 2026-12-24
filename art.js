'use strict';

// The two title lines are hand-lettered on the same grid as the sprites.
const letters = {
  O: [
    '..######..',
    '.########.',
    '###....###',
    '###....###',
    '###....###',
    '###....###',
    '###....###',
    '###....###',
    '###....###',
    '.########.',
    '..######..'
  ],
  u:['###..###','###..###','###..###','###..###','###..###','###..###','.#######','..###.##'],
  r:['###.###','#######','####...','###....','###....','###....','###....','###....'],
  L:['###.....','###.....','###.....','###.....','###.....','###.....','###.....','###.....','###.....','########','########'],
  i:['###','###','...','###','###','###','###','###','###','###','###'],
  t:['.###..','.###..','.###..','######','######','.###..','.###..','.###..','.###..','.#####','..####'],
  l:['###','###','###','###','###','###','###','###','###','###','###'],
  e:['..####..','.######.','###..###','########','###.....','###..###','.#######','..#####.'],
  C:['..######..','.########.','###....###','###....###','###.......','###.......','###.......','###....###','###....###','.########.','..######..'],
  h:['###.....','###.....','###.....','###.###.','########','###..###','###..###','###..###','###..###','###..###','###..###'],
  s:['.######.','########','###.....','.######.','..######','.....###','########','.######.'],
  m:['###.###.###.','############','###..###.###','###..###.###','###..###.###','###..###.###','###..###.###','###..###.###'],
  a:['.######.','.#######','.....###','.#######','###..###','###..###','########','.####.##']
};

function drawLogo(canvas) {
  const ctx = canvas.getContext('2d');
  const lines = ['Our Little','Christmas'];
  const advance = c => c === ' ' ? 4 : letters[c][0].length + 1;
  const widths = lines.map(line => [...line].reduce((sum,c) => sum + advance(c), -1));
  canvas.width = Math.max(...widths) + 6;
  canvas.height = 30;
  lines.forEach((line,n) => {
    let x = Math.round((canvas.width-widths[n])/2);
    const blocks = [];
    for (const c of line) {
      if (c !== ' ') {
        const rows = letters[c];
        rows.forEach((row,y) => [...row].forEach((bit,p) => {
          if(bit === '#') blocks.push([x+p, 11-rows.length+y, rows[y+1]?.[p]!=='#', rows[y-1]?.[p]!=='#']);
        }));
      }
      x += advance(c);
    }
    const top = n*14+1;
    // Shadow, outer keyline and the beveled face.
    for(const [offset, width, color] of [[3,1,'#100e39'],[2,1,'#200f38'],[1,1,'#251039'],[0,1,'#251039'],[2,0,'#7b3441'],[1,0,'#b45b38']]){
      ctx.fillStyle=color;
      for(const [a,b] of blocks) ctx.fillRect(a-width, b+top+offset-width,1+width*2,1+width*2);
    }
    for(const [a,b,bottom,high] of blocks){
      ctx.fillStyle= bottom ? (n?'#fca238':'#ffce7c') :
        high ? (n?'#fff8ae':'#fffef5') :
        n ? (b<5?'#ffe98a':b<9?'#ffda65':'#ffc648') :
        (b<7?'#fffbe8':'#ffefc5');
      ctx.fillRect(a,b+top,1,1);
    }
  });
}

const art = {
  heart: [13,12,`<path fill="#501635" d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z"/><path fill="#ec2041" d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1z"/><path fill="#ff5660" d="M2 1h3v1h1v1h1V2h1V1h3v3h-1v2H8v1H4V6H2V5H1V2h1z"/><path fill="#ffead2" d="M2 2h2v1H3v1H2z"/>`],
  album: [19,17,`<path fill="#111333" d="M0 3h4V0h15v15h-4v2H0z"/><path fill="#adaed0" d="M1 4h13v12H1z"/><path fill="#494977" d="M2 5h12v9H2z"/><path fill="#fff5d8" d="M4 0h14v14H4z"/><path fill="#92ccff" d="M5 1h12v10H5z"/><path fill="#ffdf6a" d="M13 2h3v3h-3z"/><path fill="#50538d" d="M5 8h1V7h1V6h1V5h1v1h1v1h1v1h2V7h1V6h1v1h1v1h1v3H5z"/><path fill="#fcfffa" d="M7 6h1V5h1v1h1v1H7z"/>`],
  play:[9,11,'<path d="M0 0h2v1h1v1h2v1h1v1h2v1h1v1H8v1H6v1H5v1H3v1H2v1H0z"/>'],
  sound:[16,16,'<path d="M1 6h3V5h1V4h1V3h1V2h1v12H7v-1H6v-1H5v-1H4v-1H1zM10 5h1v1h1v4h-1v1h-1zM12 2h1v1h1v2h1v6h-1v2h-1v1h-1v-2h1v-2h1V6h-1V4h-1z"/>'],
  muted:[16,16,'<path d="M1 6h3V5h1V4h1V3h1V2h1v12H7v-1H6v-1H5v-1H4v-1H1zM10 6h1v1h1v1h1V7h1V6h1v2h-1v1h1v2h-1v-1h-1V9h-1v1h-1v1h-1V9h1V8h-1z"/>'],
  expand:[16,16,'<path d="M1 1h5v2H3v3H1zM10 1h5v5h-2V3h-3zM1 10h2v3h3v2H1zM13 10h2v5h-5v-2h3z"/>'],
  shrink:[16,16,'<path d="M4 1h2v5H1V4h3zM10 1h2v3h3v2h-5zM1 10h5v5H4v-3H1zM10 10h5v2h-3v3h-2z"/>'],
  home:[15,14,'<path d="M0 7h1V6h1V5h1V4h1V3h1V2h1V1h1V0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-2v6H9V9H6v5H2V8H0z"/>'],
  close:[12,12,'<path d="M1 2l9 9 1-1-9-9zm0 8L10 1l1 1-9 9z" stroke="currentColor" stroke-width="1.5"/>'],
  lock:[12,14,'<path d="M1 6h1V3h1V2h1V1h4v1h1v1h1v3h1v7H1zm3 0h4V3H4zm1 2v3h2V8z" fill-rule="evenodd"/>'],
  twinkle:[11,13,'<path fill="#ffce57" d="M5 0h1v3h1v2h2v1h2v1H9v1H7v2H6v3H5v-3H4V8H2V7H0V6h2V5h2V3h1z"/><path fill="#fffddd" d="M5 4h1v2h2v1H6v2H5V7H3V6h2z"/>'],
  photo:[26,28,`<path fill="#412844" d="M0 0h26v28H0z"/><path fill="#ffce81" d="M1 1h24v26H1z"/><path fill="#fffbe0" d="M1 1h23v25H1z"/><path fill="#f09190" d="M3 3h19v18H3z"/><path fill="#463470" d="M3 3h19v17H3z"/><path fill="#956295" d="M3 13h19v7H3z"/><path fill="#ffa19d" d="M3 17h19v3H3z"/><path fill="#ffcf73" d="M11 6h3v1h1v3h-1v1h-3v-1h-1V7h1z"/><path fill="#331f54" d="M3 15h2v-2h2v-2h1v1h1v2h2v2h1v1h2v-2h2v-1h2v-2h1v1h1v1h2v6H3z"/><path fill="#fffce5" d="M6 13h1v-2h1v1h1v2H6zM17 14h1v-2h1v1h1v2h-3z"/>`],
  mail:[26,20,`<path fill="#471d38" d="M1 1h24v1h1v16h-1v1H1v-1H0V2h1z"/><path fill="#ffdaa4" d="M1 2h24v16H1z"/><path fill="#d58b6f" d="M1 3h24v2h-2v2h-2v2h-2v2h-2v2H9v-2H7V9H5V7H3V5H1z"/><path fill="#fff8d6" d="M1 2h24v1h-2v2h-2v2h-2v2h-2v2H9V9H7V7H5V5H3V3H1z"/><path fill="#e43448" d="M9 8h3v1h2V8h3v4h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1H9z"/>`]
};
function icon(name) {
  const [w,h,body]=art[name];
  return '<svg viewBox="0 0 '+w+' '+h+'" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">'+body+'</svg>';
}
function setIcon(el,name) {
  el.dataset.icon=name;
  el.innerHTML=icon(name);
}

const inks={
  x:'#25172e', k:'#3d2133', b:'#663634', n:'#895039', l:'#c68748', h:'#f49d56',
  f:'#ffd3a5', t:'#ec9575', p:'#ff8876', w:'#fff9da', u:'#edc692', v:'#b88e89',
  d:'#733043', c:'#ac1536', r:'#e02437', a:'#ff4a40', o:'#ff9460',
  g:'#22424d', e:'#24605a', j:'#288675', z:'#67bf83', s:'#393052', y:'#ffca54'
};

// Each row is one scanline. Heads, scarves, hands and boots move independently.
const hair=[
  '       xx    xx    ',
  '    xxxbnxxxxnx    ',
  '   xnbnnnnbnnnxxx  ',
  '  xbnnlllnnnnnbbbx ',
  ' xbnlnnbbnnnllnnbx ',
  ' xbnnnbkbbnbbnnbx  ',
  'xkbbnbkffbkbfnnbbx ',
  ' xbbbkfttfkfffkbbx ',
  ' xkbkffftfffffffkx ',
  ' xkkffffffffffffx  ',
  ' xtkffffffffffffx  ',
  ' xttffffffffffffx  ',
  '  xkffppffffffppx  ',
  '  xktfffffffffffxx ',
  '   xkttffffmfffx   ',
  '     xxutttttxx    '
];
const hat=[
  '       xxx         ',
  '      xwwwx        ',
  '      xwwux        ',
  '     xxuuvxxx      ',
  '    xraaaarrcx     ',
  '   xraarrarrccx    ',
  '  xrrarrcrrcrccx   ',
  '  xracrrcrrcrccx   ',
  ' xxxxxxxxxxxxxxxx  ',
  ' xwwwwwwwwwwwwwwx  ',
  ' xwwuwwwwuwwwuwux  ',
  ' xuuvuuuuuuuuuuvx  ',
  ' xbnnbbnnbbbnnnbx  ',
  ' xbkbffknbbkknnbx  ',
  ' xkffftffkfftkblx  ',
  ' xfffffffffffkbnx  ',
  ' xfffffffffffkbnx  ',
  ' xppffffffppfkbnx  ',
  ' xfffffffffffkbnx  ',
  ' xffmfffffftkbnnx  ',
  '  xttttttttkbbnbx  '
];
const parka=[
  '   xxxxxxxxxxx   ',
  '  xcrraaaaarrrx  ',
  '  xccrrrrrrcccx  ',
  ' xxgxcxxxxxxegxx ',
  'xjjrxrxjygjjjjex ',
  'xjerxrxjegjjezjex',
  'xjecccgjygjjexjex',
  'xjexggejegjeegjex',
  'xegxggeeygeegxegx',
  'xggxeeeeegeegxggx',
  ' xxxgggggggggxxx ',
  '   xxxxxxxxxxx   '
];
const coat=[
  '  xxxxxxxxxxx   ',
  '  xwwwwwwwuux   ',
  ' xxuuuuwwwwvxx  ',
  'xraxxxxxxxuwrcx ',
  'xrarrryrrxuwrrcx',
  'xrcxrrrrrxuuxrcx',
  'xrcxrryrraxvxrcx',
  'xccxrrrrraarxccx',
  ' xxcrryrrarrcxx ',
  '  xwwwwwwwwwwx  ',
  '  xuuuuuuuuuux  ',
  '  xxxxxxxxxxxx  '
];
const fluffy=[
 '      xxxxxxx      ',
 '    xxwwwwuwwxx    ',
 '   xwwwkkbbkkwwx   ',
 '  xwwkbbbbbbkkwwx  ',
 '  xwkkuwwwwwukkwx  ',
 ' xwuwwwwwwwwwwbwwx ',
 ' xwuwuwwuuuwwwwuwx ',
 ' xwwkkbbbbbbkkwuux ',
 ' xwubbbnbbnbbbkuwx ',
 ' xwwkkbbkbkbbkkuwx ',
 ' xwwuuxxxxxxxuwwwx ',
 ' xwwux       xwwwx '
];
function drawCouple(canvas,time,walking,facing,reduced,hatOn=false,glasses=false,hug=0) {
  const ctx=canvas.getContext('2d');
  const pixel=(x,y,w,h,c)=>{ctx.fillStyle=inks[c]||c;ctx.fillRect(x,y,w,h);};
  const stamp=(rows,x,y)=>rows.forEach((line,j)=>{
    for(let i=0;i<line.length;i++){
      if(line[i] !== ' ')pixel(x+i,y+j,1,1,line[i]==='m'?'b':line[i]);
    }
  });
  const boots=[' xxxx ',' xssx ',' xksx ',' xbbxx',' xbnnx',' xxxxx'];
  const frame=reduced?0:Math.floor(time/130)%4;
  ctx.clearRect(0,0,54,40);
  for(let i=0;i<2;i++){
    const mid= i ? 37-hug:17+hug;
    pixel(mid-10,37,20,1,'#36317d5e');
    pixel(mid-8,36,16,3,'#3134714e');
    const stride=walking?[1,0,-1,0][frame]*(i?-1:1):0;
    const breathe=reduced?0:walking?(frame%2):Number((time+220*i)%2400<1050);
    const look=walking?facing:i?-1:1;
    const dx=look===-1?-1:0;
    const y=(i?22:19)+breathe;
    for(let f of [-1,1]){
      const slide=walking?f*stride:0;
      const lift=slide<0 ? 2:0;
      ctx.save();
      ctx.translate(mid+f*3+slide+dx,32-lift);
      ctx.scale(look,1);
      stamp(boots,-3,0);
      ctx.restore();
    }
    if(i){
      stamp([' xbbxxxxxxxxxbbx',' xnbxxxxxxxxxnbx',' xbnbxxxxxxxbnbx',' xbnnbxxxxxbnnbx',' xbnbxxxxxxxbnbx',' xnbxxxxxxxxxnbx','xbbbxxxxxxxxxbbbx','xnbxxxxxxxxxxxxbx',' xx           xx'],mid-8,y-1);
      stamp(hat,mid-9+dx,y-21);
      pixel(mid-5+dx,y-1,10,1,'t');
      if(hatOn){
        stamp(fluffy,mid-9+dx,y-21);
        for(const side of [-1,1]){
          stamp(['xwwx','xuwx','xwux','xwwx','xuux','xuux','xuwx','xwbx','xkkx',' xx '],mid+side*8+dx-2,y-11);
        }
      }
      stamp(coat,mid-8,y);
      stamp(['xnbx','xbnx','xbnbx',' xbbx','  xx'],mid+5,y-2);
    }else{
      pixel(mid-5,y+10,10,4,'x');
      pixel(mid-4,y+10,8,3,'s');
      stamp(hair,mid-9+dx,y-16);
      pixel(mid-5,y-1,12,1,'t');
      stamp(parka,mid-8,y);
    }
    // Clear the face enough to leave a pixel between the eyes and smile.
    const face=mid+dx+look;
    pixel(face-5,y-6,11,5,'f');
    pixel(face-5,y-3,3,1,'p');pixel(face+4,y-3,2,1,'p');
    pixel(face,y-2,2,1,'b');
    pixel(face-1,y-3,1,1,'b');pixel(face+2,y-3,1,1,'b');
    const blink=hug>1||(!reduced && (time+1300*i)%4800<170);
    for(const x of [mid-3,mid+3]){
      pixel(x+dx+look,y-6+(blink?1:0),2,blink?1:3,'x');
      if(!blink)pixel(x+dx+look,y-6,1,1,'w');
    }
    if(glasses || !i){
      const x=mid+dx+look-5;
      for(let p of [x,x+7]){
        pixel(p,y-7,6,1,'x');pixel(p,y-6,1,3,'x');
        pixel(p+5,y-6,1,3,'x');pixel(p+1,y-3,4,1,'k');
      }
      pixel(x+6,y-6,1,1,'x');
    }
    const arm=i?1:-1;
    stamp([' xx ','xkkx','xbbx',' xx '],mid+arm*8-2,y+8+stride);
    stamp(['  xx ',' xkkx',' xnbx','  xx '],mid-arm*9-2,y+7);
  }
  if(hug>1){
    stamp(['  xxxxx    ','xxjjjjjxxxx','xayyyjjjkkx','xxjjjjjxbxx','  xxxxxxx  '],19,26);
    stamp(['   xxxxxx ','xxxxcccccx','xkkxrrrrrx','xbxxrrccxx',' xx xxxx  '],25,28);
    return;
  }
  pixel(25,28,2,3,'k');pixel(26,30,3,2,'k');
  pixel(26,29,2,1,'u');
}
