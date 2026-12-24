// Leo mode: pixel versions of ergoCub, R1 and the Franka Panda + XHand that wander around the page.
// Drawn by hand from IIT photos. One character is one pixel; '.' is empty.
{
  const COLORS={K:'#2f3556',W:'#ffffff',G:'#c3cdd6',D:'#14161f',S:'#8a94a3',O:'#ec9a33',Y:'#ffe06b',B:'#5b8cff'};
  const ERGO_TOP=[
    '......KKKK......',
    '....KKKKKKKK....',
    '...KWWWWWWWWK...',
    '..KWWWWWSSSSSK..',
    '..KWWWWDDDDDDK..',
    '..KWKWWDDDDDDK..',
    '..KWWWWDYDDYDK..',
    '..KWWWWDDDDDDK..',
    '..KGWWWWWWWWK...',
    '...KKKKKKKKK....',
    '......KSSK......',
    '...KKOOOOOOKK...',
    '..KOKWWWWWWKOK..',
    '..KWKWWWWWWKWK..',
    '..KWKWWKKWWKWK..',
    '..KOKGWWWWGKOK..',
    '..KWKKWWWWKKWK..',
    '..KWK.KSSK.KWK..',
    '..KSKKKKKKKKSK..'];
  const ERGO_LEGS={
    stand:['....KWWKKWWK....','....KWWKKWWK....','....KOOKKOOK....','....KWWKKWWK....','....KWWKKWWK....','....KWWWKWWWK...','....KKKKKKKKK...'],
    stride:['....KWWKKWWK....','...KWWK.KWWK....','...KOOK..KOOK...','..KWWK...KWWK...','..KWWK....KWWK..','..KWWWK...KWWWK.','..KKKKK...KKKKK.'],
    lift:['....KWWKKWWK....','....KWWKWWK.....','....KOOKOOK.....','...KWWKKWWK.....','...KWWWKWWK.....','...KKKKKWWWK....','.......KKKKK....']};
  const R1_TOP=[
    '...KKKKKKKKKKKK...',
    '..KDDDDDDDDDDDDK..',
    '.KGDDDDDDDDDDDDGK.',
    '.KGDDDDBBDDDBBDGK.',
    '.KGDDDDBBDDDBBDGK.',
    '..KDDDDDDDDDDDDK..',
    '...KKKKKKKKKKKK...',
    '.......KSSK.......',
    '...KKWWWWWWWWKK...',
    '..KGKWWWWWWWWKGK..',
    '..KWKWWWWWWWWKWK..',
    '..KWKKWWWWWWKKWK..',
    '..KGK.KWWWWK.KGK..',
    '..KWK.KWWWWK.KWK..',
    '..KWK.KDDDDK.KWK..',
    '..KSKKWWWWWWKKSK..',
    '..KKKKWWWWWWKKKK..',
    '.....KWWWWWWK.....',
    '.....KGWWWWGK.....'];
  // R1's wheels: a hub and one bright spot that goes round as it rolls.
  const wheels=spot=>{
    const rows=['...KKKKGWWGKKKK...'];
    for(let y=0;y<5;y++){
      let w='';
      for(let x=0;x<5;x++)w+=(x===2&&y===2)||(x===spot[0]&&y===spot[1])?'S':'D';
      rows.push('.K'+w+(y?'KDDK':'KWWK')+w+'K.');
    }
    return [...rows,'..KKKKK....KKKKK..'];
  };

  // Franka Panda arm with the XHand, on a little cart so it can come along.
  const PANDA=[
    '......KKKKK.............',
    '.....KWWWWWKKK..........',
    '....KWWDDWWWWWKKK.......',
    '....KWDSSDWWWWWWWKK.....',
    '....KWDSSDWGGWWWWWWK....',
    '....KWWDDWWKKKGWWWWWK...',
    '.....KWWWWK...KKGWDDWK..',
    '.....KWWWK......KWDDWK..',
    '.....KWWWK.......KWWWK..',
    '.....KGWWK.......KGGGK..',
    '.....KDDDK.......KDDDDK.'];
  const PANDA_LOW=[
    '....KWWWWWK.............',
    '....KWDDWWK.............',
    '....KWDDWWK.............',
    '....KWWWWK..............',
    '.....KWWWK..............',
    '.....KGWWK..............',
    '....KWWWWWKK............',
    '....KWBBWWWK............',
    '....KWWWWWWK............',
    '..KKKKKKKKKKKKKK........',
    '..KGGGGGGGGGGGGK........',
    '..KKKKKKKKKKKKKK........'];
  const HANDS={
    open:['KDDDDDDK','KDSDDSDK','KDKDKDKD','KSKSKSKS','.K.K.K.K'],
    shut:['KDDDDDDK','KDSSSSDK','KDDDDDDK','.KSKSKK.','........']};
  const panda=(hand,dip,spot)=>{
    const rows=[...PANDA,'.....KWWWK..............',...PANDA_LOW];
    HANDS[hand].forEach((h,i)=>{rows[11+i]=rows[11+i].slice(0,16)+h});
    // Dip the forearm by one pixel, so the arm nods as it goes.
    const out=dip?rows.map((r,y)=>y<5||y>17?r:r.slice(0,14)+rows[y-1].slice(14)):rows;
    const w=spot?'KDSDK':'KSDSK';
    return [...out,'...'+w+'..'+w+'.........','....KKK....KKK..........'];
  };

  const paint=rows=>{
    const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;
    const g=c.getContext('2d');
    rows.forEach((r,y)=>[...r].forEach((p,x)=>{if(COLORS[p]){g.fillStyle=COLORS[p];g.fillRect(x,y,1,1)}}));
    return c;
  };
  const ergo=k=>paint([...ERGO_TOP,...ERGO_LEGS[k]]),r1=spot=>paint([...R1_TOP,...wheels(spot)]);
  const KINDS=[
    {frames:['stride','stand','lift','stand'].map(ergo),rate:130,speed:42,bob:1},
    {frames:[[2,0],[4,2],[2,4],[0,2]].map(r1),rate:110,speed:58,bob:0}];

  KINDS.push({frames:[['open',0,0],['open',0,1],['open',1,0],['shut',1,1],['shut',1,0],['shut',0,1],['shut',0,0],['open',0,1]].map(a=>paint(panda(...a))),rate:190,speed:34,bob:0});

  let layer=null,bots=[],raf=0,last=0,moving=true;
  const scale=()=>innerWidth<700?2:3;
  const width=()=>document.documentElement.clientWidth;

  // Things a robot can stand on, in page coordinates. The bottom of the window always counts.
  const ledges=()=>{
    const out=[{x0:0,x1:width(),y:()=>scrollY+innerHeight}];
    const add=(el,edge)=>{
      const at=()=>el.getBoundingClientRect(),r=at();
      out.push({x0:Math.max(0,r.left),x1:Math.min(width(),r.right),y:()=>at()[edge]+scrollY});
    };
    add(document.querySelector('header'),'bottom');
    document.querySelectorAll('main video').forEach(v=>add(v,'top'));
    add(document.querySelector('footer'),'top');
    return out;
  };
  const visible=(l,h)=>{const y=l.y()-scrollY;return y>h&&y<=innerHeight+1};

  const hop=(b,h,w)=>{
    const from=b.ledge.y(),near=ledges().filter(l=>visible(l,h)&&l.x1-l.x0>w*1.5&&Math.abs(l.y()-from)>4);
    if(!near.length)return false;
    const l=near[Math.floor(Math.random()*near.length)];
    const x=Math.min(l.x1-w,Math.max(l.x0,b.x+(Math.random()-.5)*300));
    b.hop={t:0,x0:b.x,y0:b.y,x1:x,ledge:l};b.dir=x<b.x?-1:1;
    return true;
  };
  const draw=b=>{
    const s=scale(),f=b.kind.frames[b.frame],c=b.el;
    if(b.drawn!==f){c.width=f.width;c.height=f.height;c.getContext('2d').drawImage(f,0,0);b.drawn=f}
    c.style.width=f.width*s+'px';c.style.height=f.height*s+'px';
    const lift=b.kind.bob&&!b.hop&&b.frame%2?s/2:0;
    c.style.transform=`translate(${Math.round(b.x)}px,${Math.round(b.y-f.height*s-lift)}px) scaleX(${b.dir})`;
  };
  const step=(b,dt)=>{
    const s=scale(),f=b.kind.frames[0],w=f.width*s,h=f.height*s;
    if(b.hop){
      const j=b.hop;j.t=Math.min(1,j.t+dt/.75);
      const y1=j.ledge.y();
      b.x=j.x0+(j.x1-j.x0)*j.t;
      b.y=j.y0+(y1-j.y0)*j.t-Math.sin(Math.PI*j.t)*70;
      if(j.t===1){b.ledge=j.ledge;b.hop=null;b.next=4+Math.random()*7}
      return;
    }
    b.y=b.ledge.y();
    if(!visible(b.ledge,h)){b.y=Math.max(scrollY,Math.min(scrollY+innerHeight+h,b.y));if(hop(b,h,w))return}
    b.next-=dt;
    if(b.next<0){b.next=4+Math.random()*7;if(hop(b,h,w))return}
    b.x+=b.dir*b.kind.speed*dt;
    if(b.x<=b.ledge.x0){b.x=b.ledge.x0;b.dir=1}
    if(b.x>=b.ledge.x1-w){b.x=b.ledge.x1-w;b.dir=-1}
    b.clock+=dt*1000;b.frame=Math.floor(b.clock/b.kind.rate)%b.kind.frames.length;
  };
  const tick=now=>{
    // The first frame's timestamp can be earlier than start(), so never step backwards.
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
    for(const b of bots){if(moving)step(b,dt);else if(!b.hop)b.y=b.ledge.y();draw(b)}
    raf=requestAnimationFrame(tick);
  };
  const start=()=>{
    if(layer)return;
    layer=document.createElement('div');layer.className='bots';layer.setAttribute('aria-hidden','true');
    document.body.append(layer);
    const all=ledges();
    bots=KINDS.map((kind,i)=>{
      const el=document.createElement('canvas');layer.append(el);
      const home=all[1]&&visible(all[1],90)?all[1]:all[0];
      const b={kind,el,ledge:home,x:width()*[.06,.42,.22][i],dir:i===1?-1:1,frame:1%kind.frames.length,clock:0,next:3+i*2,hop:null};
      b.y=home.y();draw(b);return b;
    });
    last=performance.now();raf=requestAnimationFrame(tick);
  };
  const stop=()=>{cancelAnimationFrame(raf);layer?.remove();layer=null;bots=[]};
  addEventListener('resize',()=>{for(const b of bots){b.ledge=ledges()[0];b.hop=null;b.x=Math.min(b.x,width()-80)}});
  window.leoBots={start,stop,move:v=>{moving=v}};
}
