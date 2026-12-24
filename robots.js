// Pixel versions of ergoCub, R1 and the Franka Panda + XHand that wander around the page.
// Drawn by hand from IIT photos. One character is one pixel; '.' is empty.
{
  const COLORS={K:'#2f3556',W:'#ffffff',G:'#c3cdd6',D:'#14161f',S:'#8a94a3',O:'#3565d6',Y:'#ffe06b',B:'#5b8cff'};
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

  // What each robot says when it stands on a video of itself. The key is the video's file name.
  const LINES=[
    {ergocub:["Oh! That's me!","Hey, I'm in this one!","That's me, after training!"]},
    {r1:["Oh! That's me!","Hey, I'm on TV!","Look, that's my good side!"]},
    {lamp:["Oh! That's me!","I switched that lamp on!"],card:["Oh! That's me!","That's me with the card!"],
     shaker:["Oh! That's me!","That's me with the shaker!"],cup:["Oh! That's me!","That's me with the cup!"]}];
  KINDS.forEach((k,i)=>{k.lines=LINES[i]});

  // Robots live in one of two layers, so the browser itself keeps them in place while scrolling:
  // 'page' scrolls with the content, 'floor' is pinned to the bottom of the screen.
  // y is where the feet are: page pixels in 'page', pixels from the bottom edge (0 or less) in 'floor'.
  let layers=null,bots=[],spots=[],raf=0,last=0,moving=true,scrolled=0,wide=0;
  const scale=()=>innerWidth<700?2:3;
  const width=()=>document.documentElement.clientWidth;
  const height=()=>layers.floor.getBoundingClientRect().height;
  const rand=(a,b)=>a+Math.random()*(b-a);
  const size=b=>{const s=scale(),f=b.kind.frames[0];return[f.width*s,f.height*s]};

  const FLOOR={floor:true,y:0,x0:0,get x1(){return width()}};
  // Edges in the page to stand on. Measured once, then again only if the layout changes.
  const measure=()=>{
    const list=[[document.querySelector('header'),'bottom'],[document.querySelector('footer'),'top'],
      ...[...document.querySelectorAll('video')].map(v=>[v,'top'])];
    // The theme buttons sit just above the first video: robots stop before them.
    const m=document.querySelector('.modes button').getBoundingClientRect(),tall=26*scale();
    spots=list.map(([el,edge])=>{
      const r=el.getBoundingClientRect(),end=edge==='top'&&r.top>m.top&&r.top-tall<m.bottom?m.left-12:width();
      return{el,name:(el.getAttribute('src')||'').replace(/^.*\/|\..*$/g,''),floor:false,y:Math.round(r[edge]+scrollY),top:r.top+scrollY,bottom:r.bottom+scrollY,x0:Math.max(0,r.left),x1:Math.min(end,r.right)};
    });
    for(const b of bots){
      const same=l=>l&&!l.floor?spots.find(n=>n.el===l.el):l;
      b.ledge=same(b.ledge);if(b.hop)b.hop.ledge=same(b.hop.ledge);if(b.about)b.about=same(b.about);
    }
  };
  const inView=(l,h)=>l.floor||(l.y-scrollY>h&&l.y-scrollY<=height());

  // The whole video is on screen, top to bottom.
  const whole=l=>l.top>=scrollY-1&&l.bottom<=scrollY+height()+1;

  const place=(b,floor)=>{
    if(b.floor===floor)return;
    b.y+=floor?-scrollY-height():scrollY+height();
    b.floor=floor;layers[floor?'floor':'page'].append(b.el);
  };
  // One robot at a time gets to talk: 'star' is the one talking, or on its way to its video.
  let star=null;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const QUIET=60; // seconds a robot stays silent after each exclamation
  const hush=b=>{
    if(b.bubble){b.bubble.remove();b.bubble=null;b.quiet=performance.now()+QUIET*1000}
    b.talk=0;b.about=null;if(star===b)star=null;
  };
  const speak=b=>{
    const[w,h]=size(b),lines=b.kind.lines[b.about.name],d=document.createElement('div');
    star=b;b.talk=2.8;
    d.className='say';d.textContent=lines[b.said++%lines.length];b.el.after(d);b.bubble=d;
    const bw=d.offsetWidth,bh=d.offsetHeight,top=b.y-h+(b.floor?height():0);
    // Beside the robot, where the page keeps a clear strip. Above it only if neither side has room.
    const side=b.x>bw+18?'left':b.x+w+bw+18<width()?'right':'up';
    const x=side==='left'?b.x-bw-10:side==='right'?b.x+w+10:Math.max(8,Math.min(b.x+w/2-bw/2,width()-bw-8));
    const y=side==='up'?top-bh-10:top+6;
    d.classList.add(side);d.style.left=x+'px';d.style.top=y+'px';
    d.style.setProperty('--tail',Math.max(12,Math.min(bw-12,b.x+w/2-x))+'px');
  };
  // 'about' is the robot's own video, when it is hopping over to talk about it.
  const hop=(b,to,about)=>{
    const[w,h]=size(b);
    // The bottom of the screen may have text on it, so it is only used when there is no line in view.
    let near=to?[to]:spots.filter(l=>l!==b.ledge&&inView(l,h)&&l.x1-l.x0>w*1.5);
    if(!near.length){if(b.floor||inView(b.ledge,h))return;near=[FLOOR]}
    const l=pick(near);
    place(b,l.floor);
    const box=about||l,x=Math.min(box.x1-w,Math.max(box.x0,b.x+rand(-150,150)));
    b.hop={t:0,x0:b.x,y0:b.y,x1:x,ledge:l};b.dir=x<b.x?-1:1;
  };
  const draw=b=>{
    const s=scale(),f=b.kind.frames[b.frame],c=b.el,h=f.height*s;
    if(b.drawn!==f){c.width=f.width;c.height=f.height;c.getContext('2d').drawImage(f,0,0);b.drawn=f}
    if(b.scale!==s){c.style.width=f.width*s+'px';c.style.height=h+'px';b.scale=s}
    const lift=b.kind.bob&&!b.hop&&b.frame%2?s/2:0;
    c.style.transform=`translate(${Math.round(b.x)}px,${Math.round(b.y-(b.floor?0:h)-lift)}px) scaleX(${b.dir})`;
  };
  const step=(b,dt,settled)=>{
    const[w,h]=size(b);
    if(b.hop){
      const j=b.hop;j.t=Math.min(1,j.t+dt/.75);
      b.x=j.x0+(j.x1-j.x0)*j.t;
      b.y=j.y0+(j.ledge.y-j.y0)*j.t-Math.sin(Math.PI*j.t)*70;
      if(j.t===1){
        b.ledge=j.ledge;b.hop=null;b.next=rand(4,11);
        if(b.about&&whole(b.about))speak(b);else if(star===b)hush(b);
      }
      return;
    }
    b.y=b.ledge.y;
    // Left behind by scrolling: wait for the page to stop, then hop in from the nearest screen edge.
    if(!inView(b.ledge,h)){
      hush(b);
      if(settled){b.y=Math.max(scrollY,Math.min(scrollY+height()+h,b.y));hop(b)}
      return;
    }
    if(b.talk>0){
      if(!whole(b.about)){hush(b);return}
      // Two excited little jumps, then stand still until done.
      b.talk-=dt;const t=2.8-b.talk;
      if(t<.7)b.y-=Math.abs(Math.sin(t/.35*Math.PI))*8;
      b.frame=1%b.kind.frames.length;
      if(b.talk<=0){hush(b);b.next=rand(3,6)}
      return;
    }
    if(!star&&settled&&performance.now()>b.quiet){
      const own=spots.filter(l=>b.kind.lines[l.name]&&whole(l));
      if(own.includes(b.ledge)){b.about=b.ledge;speak(b);return}
      if(own.length){
        // Stand on the video, or in front of it at the bottom of the screen if there is no room on top.
        const l=pick(own);star=b;b.about=l;hop(b,inView(l,h)?l:FLOOR,l);return;
      }
    }
    if(b.floor&&settled&&b.next>1.5&&spots.some(l=>inView(l,h)))b.next=rand(.3,1.5);
    b.next-=dt;
    if(b.next<0&&settled){b.next=rand(4,11);hop(b);if(b.hop)return}
    b.x+=b.dir*b.kind.speed*dt;
    if(b.x<=b.ledge.x0){b.x=b.ledge.x0;b.dir=1}
    if(b.x>=b.ledge.x1-w){b.x=b.ledge.x1-w;b.dir=-1}
    b.clock+=dt*1000;b.frame=Math.floor(b.clock/b.kind.rate)%b.kind.frames.length;
  };
  // While motion is off nobody walks or hops, so anyone scrolled out of sight just stands on the floor.
  const keepInView=b=>{
    const[w,h]=size(b);
    if(b.floor||inView(b,h))return;
    hush(b);b.hop=null;b.ledge=FLOOR;place(b,true);b.y=0;b.x=Math.max(0,Math.min(b.x,width()-w));draw(b);
  };
  const tick=now=>{
    // The first frame's timestamp can be earlier than start(), so never step backwards.
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
    const settled=performance.now()-scrolled>200;
    if(moving)for(const b of bots){step(b,dt,settled);draw(b)}
    else if(settled)bots.forEach(keepInView);
    raf=requestAnimationFrame(tick);
  };
  const redraw=()=>{for(const b of bots){if(!b.hop)b.y=b.ledge.y;draw(b)}};
  const layout=new ResizeObserver(()=>{
    if(!layers)return;
    measure();
    // Only a new width counts. Phones also change the height whenever the address bar slides away.
    if(width()!==wide){
      wide=width();
      for(const b of bots){const l=b.hop?b.hop.ledge:b.ledge;hush(b);b.hop=null;b.ledge=l;b.x=Math.max(l.x0,Math.min(b.x,l.x1-size(b)[0]))}
    }
    redraw();
  });
  addEventListener('scroll',()=>{scrolled=performance.now()},{passive:true});

  const start=()=>{
    if(layers)return;
    layers={};
    for(const k of['page','floor']){
      const d=layers[k]=document.createElement('div');d.className='bots '+k;d.setAttribute('aria-hidden','true');document.body.append(d);
    }
    wide=width();measure();
    const home=inView(spots[0],90)?spots[0]:FLOOR;
    bots=KINDS.map((kind,i)=>{
      const el=document.createElement('canvas');layers[home.floor?'floor':'page'].append(el);
      const b={kind,el,ledge:home,floor:home.floor,x:width()*[.06,.42,.22][i],y:home.y,dir:i===1?-1:1,frame:1%kind.frames.length,clock:0,next:3+i*2,hop:null,talk:0,said:0,about:null,quiet:performance.now()+[5,3,1.5][i]*1000,bubble:null};
      draw(b);return b;
    });
    layout.observe(document.body);
    last=performance.now();raf=requestAnimationFrame(tick);
  };
  window.robots={start,move:v=>{moving=v}};
}
