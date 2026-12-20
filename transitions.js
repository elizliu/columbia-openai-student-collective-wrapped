// Canvas artwork and transition orchestration.

const filmOrder='early-crowd early-laptop pizza early-room adi-room swe-present swe-room studio-poster showcase-presentation showcase-group-dec11 study-hall-setup swe-leads'.split(' ');
const film={};
for(const name of filmOrder){const im=new Image();im.src=photos[name];film[name]=im}
let landing=[],hot=[],tap=null;
document.addEventListener('pointerdown',e=>{
 const match=hot.find(p=>Math.hypot(e.clientX-p.x,e.clientY-p.y)<p.r);
 if(match){tap={id:match.id,time:performance.now()};e.stopImmediatePropagation();e.preventDefault()}
},true);
document.addEventListener('click',e=>{if(tap&&performance.now()-tap.time<300&&stage.contains(e.target)){e.preventDefault();e.stopImmediatePropagation()}},true);

// All artwork is drawn in viewport coordinates so the wipe reaches every edge.
function chapter(ctx,w,h,i,t,d){
 const drawCrown=(x,y,width)=>{if(cuMark.complete&&cuMark.naturalWidth)ctx.drawImage(cuMark,x-width/2,y-width*143/328,width,width*143/164)};
 hot=[];
 const kick=k=>tap?.id===k?Math.sin(Math.min(1,(performance.now()-tap.time)/380)*Math.PI):0;
 const pi=Math.PI, tau=2*pi, u=Math.min(w,h), cx=w/2, cy=h/2;
 const ease=(a,b)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)};
 const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,b)};
 const dot=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()};
 const poly=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();p.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 const star=(x,y,r,c)=>poly(Array.from({length:8},(_,k)=>[x+Math.cos(k*pi/4)*r*(k%2?.25:1),y+Math.sin(k*pi/4)*r*(k%2?.25:1)]),c);
 const navy='#152349',cobalt='#3041C5',sky='#BBDFFF',paper='#FFF6E3',yellow='#FFD35B',pink='#FFB6C9',lime='#E0F880';
 const TA='#191931',rose='#ff506b',plum='#66194a';
 const place=(x,y,a,s,fn)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);fn();ctx.restore()};
 const label=(str,x,y,size,color,font='Arial',style='900')=>{
   ctx.font=style+' '+size+'px '+font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(str,x,y)
 };
 const line=(x,y,X,Y,width,color)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.lineCap='round';ctx.stroke()};
 const mix=(a,b,k)=>a+(b-a)*k, diag=Math.hypot(cx,cy);
 const progress=(a,b)=>ease(a,b),enter=ease(0,.26),leave=ease(.74,1);
 const disk=c=>dot(cx,cy,diag*1.03*enter*(1-leave),c);
 const lion=(x,y,r)=>place(x,y,Math.sin(t*tau)*.15,r,()=>{
   for(let j=0;j<12;j++)dot(.72*Math.sin(j*pi/6),.72*Math.cos(j*pi/6),.33,navy);
   for(const k of [-1,1]){dot(k*.52,-.45,.24,yellow);dot(k*.52,-.45,.14,pink)}
   dot(0,0,.65,yellow);
   for(const k of [-1,1]){dot(k*.26,-.09,.07,navy);dot(k*.14,.24,.19,paper)}
   poly([[-.14,.11],[.14,.11],[0,.25]],navy);
   drawCrown(0,-1.24,.91);
 });
 const sparkles=(n,color)=>{for(let j=0;j<n;j++){
   const x=w*((j*.618+.05)%1),y=h*((.31+j*.379)%1);
   star(x,y,u*.029*(.5+.5*Math.sin(j*2.7+t*5))*enter*(1-leave),color)
 }};
 const card=(key,x,y,size,a)=>{
   const img=film[key];if(!img?.naturalWidth||!img.complete)return;
   if(size<=0)return;const v=size*img.naturalHeight/img.naturalWidth;
   place(x,y,a,1,()=>{rect(-.53*size,-v/2-.03*size,1.06*size,v+.14*size,'#FFFAED');ctx.drawImage(img,-size/2,-v/2,size,v)})
 };
 const leaf=(x,y,s,a,c)=>place(x,y,a,s,()=>{
   poly([[0,-1],[.22,-.45],[.43,-.62],[.36,-.12],[.8,-.33],[.72,-.03],[1,.09],[.32,.57],[.42,.7],[0,.62],[-.42,.7],[-.32,.57],[-1,.09],[-.72,-.03],[-.8,-.33],[-.36,-.12],[-.43,-.62],[-.22,-.45]],c);
   line(0,1,0,-.58,.049,plum);line(0,.38,.57,.04,.035,plum);line(0,.38,-.57,.04,.035,plum)
 });
 if(i===0){
   if(d<0){
     const alpha=enter*(1-leave);
     rect(0,0,w,h,'rgba(23,19,57,'+alpha+')');
     for(let k=0;k<3;k++){
       const p=ease(.04+k*.115,.39+k*.115);
       ctx.save();ctx.globalAlpha=alpha*p;
       card(filmOrder[[11,5,0][k]],cx+(k-1)*u*.235,cy+u*(.08*(1-p)-.03*k),u*.425,(k-1)*.19+.032*Math.sin(t*4+k));
       ctx.restore()
     }
   }
   // Seeded variation keeps the same breeze on replay without flicker.
   const seed=n=>{const v=Math.sin(n*71.317+9)*41712.8;return v-Math.floor(v)};
   for(let j=0;j<32;j++){
     const n=j*13,far=j<15,hero=j>=28;
     const start=seed(n)*.69-.23,life=.72+.48*seed(n+1);
     const v=(t-start)/life;if(v<=0||v>=1)continue;
     const a=seed(n+2)*tau,b=seed(n+3);
     const lane=hero?[.1,.83,.34,.68][j-28]:[.16,.22,.57,.85,.78][j%5]+(b-.5)*.29;
     const x=w*lane+u*((.045+.098*seed(n+5))*Math.sin(v*(3+seed(n+4)*3)+a)+.075*Math.sin(t*4.1));
     const y=h*(-.12+v*1.24)+u*.042*Math.sin(a+v*7);
     const r=u*(hero?.056+.027*b:far?.013+.014*b:.026+.022*b);
     ctx.save();ctx.globalAlpha=(far?.62+.21*b:.99)*ease(0,.095)*(1-ease(.77+.13*seed(n+6),1));
     place(x,y,a+.76*Math.sin(v*(3+3*b)+a)+v*(seed(n+7)-.5)*2.5,r,()=>{
       ctx.scale(.73+.27*Math.cos(v*5+a),1);
       const c=[yellow,'#ff7548',pink,'#ffad38','#ed5c66',lime][Math.floor(seed(n+8)*6)];
       if(j%5===1){
        poly([[0,.55],[-.92,-.25],[-.83,-.57],[-.52,-.76],[-.14,-.88],[0,-.6],[.16,-.84],[.59,-.76],[.94,-.34],[.88,-.16]],c);
        for(const k of [-1,0,1])line(0,.56,k*.56,-.42,.045,plum);
        line(0,.55,.1,1,.062,plum)
       }else if(j%5===3){
        poly([[0,-1],[-.38,-.58],[-.54,-.07],[-.41,.32],[0,.72],[.4,.36],[.54,-.18],[.29,-.72]],c);
        line(0,.99,0,-.66,.055,plum);line(0,.22,.32,-.14,.038,plum)
       }else leaf(0,0,1,0,c)
     });ctx.restore()
   }
   lion(w*.82,h*.35-.08*u*Math.sin(t*pi),.074*u*enter*(1-leave));return
 }
 if(i===1){
   disk('#392679');sparkles(10,pink);
   const settle=ease(.728,.99);
   for(let j=0;j<3;j++){
     const k=ease(.08+j*.035,.31+j*.035),spin=ease(.06,.435+.060*j);
     const target=landing[j],x=mix(cx+(j-1)*u*.292,target?.x??cx,settle),y=mix(cy,target?.y??cy,settle);
     place(x,y,(1-k)*.2,k*(1-.96*settle)*u,()=>{
       rect(-.134,-.193,.268,.404,TA);rect(-.134,-.209,.268,.405,[pink,lime,sky][j]);
       rect(-.114,-.16,.228,.27,paper);
       ctx.save();ctx.beginPath();ctx.rect(-.114,-.16,.228,.27);ctx.clip();
       const reel=[4,5,1][j]+(1-spin)*4;
       for(let q=Math.floor(reel)-1;q<=Math.ceil(reel)+1;q++)label(String(q%10),0,-.014+(q-reel)*.27,.219,TA);
       ctx.restore();label(['WORKSHOPS','STUDIO HOURS','SHOWCASE'][j],0,.154,.026,TA,'monospace');
       star(.103,-.172,.061*Math.sin(pi*ease(.41+j*.058,.72+j*.058)),yellow);
     })
   }
   lion(cx,cy-u*.275,u*.083*enter*(1-leave));return
 }
 if(i===3){
   disk('#ff8666');sparkles(9,paper);
   place(cx,cy,-.08+.16*t,u*enter*(1-leave),()=>{
    rect(-.345,-.26,.69,.58,navy);
    for(let j=3;j>=0;j--){
     const p=ease(.2+j*.142,.47+j*.142);
     if(p>=1)continue;
     place(p*.35,-p*.92,p*.67,1,()=>{
       rect(-.34,-.285,.68,.56,paper);rect(-.34,-.285,.68,.118,[cobalt,plum,'#087558',rose][j]);
       label('MONTH  '+(j+1)+'  /  4',0,-.223,.048,paper,'monospace');
       label(String(j+1),0,.074,.386,navy);
       for(const side of [-1,1]){star(side*.213,.099,.05,[rose,cobalt,'#087558',plum][j]);star(side*.24,-.019,.023,yellow)}
     })
    }
    for(let j=-2;j<=2;j++)line(j*.122,-.322,j*.122,-.256,.028,TA)
   });return
 }
 if(i===4){
   const q=ease(.5,.79);
   rect(0,(1-enter)*h,w,h*(1-leave),sky);
   for(let j=3;j>=0;j--){
    let p=j?ease(.44+j*.024,.57+j*.024):enter;
    if(!p)continue;
    const a=j*2.4;
    place(cx+Math.cos(a)*q*j*w*.049,cy+Math.sin(a)*q*j*h*.052-h*leave,j?Math.cos(a)*.1:0,u*p*(j?.68:1),()=>{
      rect(-.446,-.219,.91,.47,TA);rect(-.454,-.23,.9,.46,paper);rect(-.454,-.23,.9,.09,[cobalt,plum,'#06705b'][j%3]);
      for(let k=0;k<3;k++)dot(-.405+k*.047,-.186,.015,[pink,yellow,lime][k]);
      const str='Build me a job application agent';
      label(str.slice(0,Math.ceil(str.length*ease(.12,.485))),0,-.036,.039,TA,'monospace');
      rect(.14,.074,.25,.101,t>.51?lime:TA);label('ENTER',.265,.127,.042,t>.51?TA:paper,'monospace');
    })
   }
   place(cx+u*(.29+.21*(1-ease(.25,.51))),cy+u*(.129+.22*(1-ease(.25,.51)))-leave*h,-.18,u*enter,()=>{
    poly([[0,0],[.034,.155],[.061,.108],[.103,.174],[.14,.151],[.095,.088],[.157,.079]],TA);
    poly([[.014,.018],[.041,.13],[.062,.09],[.107,.158],[.125,.148],[.077,.08],[.127,.073]],lime)
   });return
 }
 if(i===7){
   const rise=ease(0,.29),bloom=ease(.12,.57),drift=ease(.13,.94);
   const haze=(x,y,r,rgb,alpha)=>{
     for(let k=16;k>0;k--)dot(x,y,r*k/16,'rgba('+rgb+','+alpha*(1-k/18)+')')
   };
   ctx.save();ctx.beginPath();ctx.rect(0,h*(1-rise),w,h);ctx.clip();
   rect(0,0,w,h,'#0d1037');
   haze(cx,cy,.86*u,'79,52,175',.105);
   haze(cx-.28*u,cy+.12*u,.42*u,'71,100,242',.104);
   haze(cx+.29*u,cy-.13*u,.39*u,'188,64,191',.085);
   const rand=n=>{let s=Math.sin(n*78.23+5)*43758.54;return s-Math.floor(s)};
   for(let j=0;j<135;j++){
     const x=w*rand(j)+u*.009*Math.sin(j+t*4),y=h*rand(j+262);
     if(j%11===0)star(x,y,u*(.008+.009*(.5+.5*Math.sin(j+5*t))),j%2?paper:sky);
     else dot(x,y,u*(.0009+.0016*rand(j+641)),['#9baff6','#eedfff','#a891f8','#7476dd'][j%4])
   }
   // Dust lanes and individual stars share a tilted orbital plane.
   place(cx,cy,-.39,1,()=>{
     const size=u*(.18+.29*bloom+.02*drift);
     for(let arm=0;arm<3;arm++){
       for(let j=0;j<160;j++){
         const v=(j+1)/160,a=arm*tau/3+v*5.7+.85*drift;
         const r=size*v;
         const x=Math.cos(a)*r,y=Math.sin(a)*r*.49;
         const band=(.013+.028*(1-v))*u*bloom;
         dot(x,y,band,'rgba(' + ['156,129,255','255,128,206','87,194,255'][arm]+','+(.135*(1-v))+')');
         for(let n=0;n<2;n++){
          const id=arm*370+j*2+n;
          const dx=(rand(id)-.5)*band*2.4,dy=(rand(id+341)-.5)*band*2;
          const radius=(.001+rand(id+657)**3*.005)*u*bloom*(1.12-.45*v);
          dot(x+dx,y+dy,radius,[['#b7a5ff','#9981ff'],['#ff98cc','#fecac7'],['#72d9ff','#b9ecff']][arm][n]);
          if(j%32===9&&n===1)star(x+dx,y+dy,radius*3.3,paper)
         }
       }
     }
     haze(0,0,.152*u*bloom,'253,159,225',.22);
     haze(0,0,.087*u*bloom,'255,243,198',.38);
     star(0,0,.083*u*bloom,paper);
     dot(0,0,.022*u*bloom,'#fffdf5')
   });
   // Two little shooting stars with tapered tails.
   for(let j=0;j<2;j++){
     const p=(t-.17-j*.245)/.48;
     if(p<=0||p>=1)continue;
     const x=w*(j?.91:.51)-u*.45*p,y=h*(j?.59:.055)+u*.21*p;
     for(let n=0;n<22;n++){
       const f=n/22;
       dot(x+u*.16*f,y-u*.074*f,u*.0055*(1-f)*Math.sin(pi*p),j?pink:sky)
     }
     star(x,y,u*.028*Math.sin(pi*p),paper)
   }
   // A striped planet with the front half of the ring passing over it.
   const radius=Math.min(w*.37,u*.57);
   place(cx-radius+.031*u*Math.sin(t*4),cy-u*(.24+.046*drift),-.34,u*.081*ease(.12,.39),()=>{
     const ring=offset=>{for(let j=0;j<48;j++){
       const a=offset+j*pi/48,b=a+pi/48;
       line(1.66*Math.cos(a),.32*Math.sin(a),1.66*Math.cos(b),.32*Math.sin(b),.10,paper)
     }};
     ring(pi);dot(0,0,1,'#ff9556');
     for(const [y,dy,c] of [[-.72,.19,yellow],[-.25,.26,'#ffce67'],[.38,.27,'#f76668'],[.7,.13,'#ffb14f']]){
       const p=[];for(let k=0;k<=10;k++){let z=y+dy*k/10,x=Math.sqrt(1-z*z);p.push([x,z]);p.unshift([-x,z])}poly(p,c)
     }
     ring(0);star(.77,-.79,.22,paper)
   });
   place(cx+radius-.04*u*drift,cy+u*(.246+.037*Math.sin(t*4)),.2,u*.056*ease(.22,.49),()=>{
     dot(0,0,1,'#69e0df');dot(.17,-.14,.82,'#a2f4d5');dot(.44,-.38,.18,'#65cacd');dot(-.12,.35,.27,'#72d8cf');dot(-.35,-.29,.1,'#69e0df');dot(1.16,-1.13,.24,pink)
   });
   for(let j=0;j<24;j++){
     const bh=h*(.12+.15*Math.sin(j*2.43)**2),yy=h*(2-rise+ease(.19,.46))-bh;
     rect(j*w/24,yy,w/24+1,bh,'#302773');
     for(let k=0;k<4;k++)rect((j+.4)*w/24,yy+k*.035*h+.02*h,.009*w,.015*h,yellow)
   }
   ctx.restore();return
 }
 if(i===8){
   const close=ease(0,.31)*(1-ease(.63,1));
   for(let side of [-1,1]){
    ctx.save();ctx.translate(side<0?0:w,0);ctx.scale(side,1);
    const edge=(cx+2)*close;
    for(let j=0;j<20;j++){
     const x=-edge+j*w/36;
     rect(x,0,w/36+1,h,['#831339','#941F46','#BF2850','#D53B54','#941F46'][j%5]);
     rect(x,h*.924,w/36+1,u*.014,yellow)
    }
    rect(-edge,0,5,h,'#63102e');ctx.restore()
   }
   const lit=ease(.24,.405)*(1-ease(.60,.76));
   if(lit){
    for(const side of [-1,1]){
     const x=cx+side*w*.19*(1-ease(.24,.52));
     poly([[cx+side*w*.37,0],[x-u*.17,h*.65],[x+u*.17,h*.65]],'rgba(255,236,146,'+(.24*lit)+')');
     dot(x,h*.65,u*.17,'rgba(255,242,181,'+.23*lit+')')
    }
    for(let j=0;j<10;j++){
     const x=w*(.08+.84*(j*.618%1)),y=h*(j%2?.27:.73)+u*.035*Math.sin(t*5+j);
     star(x,y,u*.031*lit*(.72+.25*Math.sin(j*2.1+t*7)),paper)
    }
    ctx.save();ctx.globalAlpha=lit;
    label('Showcase',cx,cy,.134*u,yellow,'Georgia','italic bold');ctx.restore()
   }
   return
 }
 if(i===9){
   const settle=ease(.74,.995);
   disk(TA);
   for(let k=0;k<4;k++){
     const target=landing[k],pop=ease(.055+k*.095,.265+k*.095);
     const x=mix(cx+(k%2-.5)*.456*u,target?.x??cx,settle),y=mix(cy+(Math.floor(k/2)-.5)*.435*u,target?.y??cy,settle);
     place(x,y,(1-pop)*.22,u*pop*(1-settle*.94),()=>{
       rect(-.211,-.197,.422,.394,[pink,sky,yellow,lime][k]);
       const pixel=(rows,colors,step)=>rows.forEach((row,j)=>[...row].forEach((c,l)=>{if(colors[c])rect((l-row.length/2)*step,(j-rows.length/2)*step-.024,step+.0004,step+.0004,colors[c])}));
       if(k===0){
        for(let j=0;j<4;j++){
         const yy=-.03-.059*Math.abs(Math.sin(t*10+j))*(1-ease(.32,.6));
         rect(-.181+j*.093,yy-.052,.085,.104,TA);label((t>.39?'ZARF':'RFZA')[j],-.139+j*.093,yy,.063,paper,'monospace')
        }
       }else if(k===1){
         pixel(['.Y...........','YY...........','.G....G......','.G..G.G.G....','.G...GGG.....','.GG.GGGGG....','..GG.PPP.....','...GGGGG.....','....GGGGG....','....GGGGGG...','....GGGGG....','...GGGGGG....','..BBBBBBBB...'],{G:'#0c7b69',Y:'#f86b14',P:paper,B:navy},.021);
         for(const side of [-1,1])star(side*.12,-.092,.034*(1+Math.sin(t*10)*.45),paper)
       }else if(k===2){
         pixel(['...BBBBB...','..BB...BB..','..B.....B..','PPPPPPPPPPP','PRRRRRRRRRP','PRRWRRRWRRP','PRWWWRWWWRP','PRRWWWWWRRP','PRRRWWWRRRP','PRRRRWRRRRP','PPPPPPPPPPP'],{B:TA,P:plum,R:rose,W:paper},.022)
       }else{
         rect(-.137,-.14,.274,.23,paper);rect(-.137,-.14,.274,.057,cobalt);
         for(let j=0;j<3;j++){rect(-.09,-.17+j*.077,.018,.055,j?sky:TA);rect(.066,-.17+j*.077,.018,.055,j?sky:TA)}
         line(-.058,-.009,-.012,.035,.02,'#187743');line(-.012,.035,.077,-.053,.02,'#187743')
       }
       label(['SOUNDS LEGIT','LIBERTY DASH','LION THRIFT','LION DAILY'][k],0,.147,.031,TA,'monospace')
     })
   }return
 }
 if(i===11){
   disk('#3041C5');sparkles(10,lime);
   place(cx,cy,0,u*.305*enter*(1-leave),()=>{
    dot(0,0,1,sky);ctx.save();ctx.beginPath();ctx.arc(0,0,1,0,tau);ctx.clip();
    for(let j=-1;j<2;j++){
     const dx=j*2.3+1.1-t*2.5;
     poly([[-1,-.77],[-.33,-.8],[-.04,-.55],[-.45,-.07],[-.69,.03],[-.4,.23],[-.55,.86],[-.86,.33],[-.8,-.22]].map(([x,y])=>[x+dx,y]),'#138163');
     poly([[.12,-.56],[.57,-.88],[1.08,-.54],[.93,-.13],[.66,-.06],[.37,.62],[.27,.19],[.04,.03],[.22,-.34]].map(([x,y])=>[x+dx,y]),'#138163')
    }
    for(let j=-2;j<=2;j++)line(-1,j*.35,1,j*.35,.009,paper);
    for(let j=-2;j<=2;j++){const a=j*.4;for(let n=0;n<30;n++){const v=pi*n/30,v2=v+pi/30;line(a*Math.sin(v),Math.cos(v),a*Math.sin(v2),Math.cos(v2),.009,paper)}}
    ctx.restore();
    for(let j=0;j<56;j++){const a=j*tau/56+t*3;dot(1.35*Math.cos(a),.45*Math.sin(a)-.46*Math.cos(a),.019,paper)}
    for(let j=0;j<3;j++){
     const a=t*2.25+j*tau/3;place(1.35*Math.cos(a),.45*Math.sin(a)-.46*Math.cos(a),Math.sin(a)*.45,1,()=>{
      rect(-.17,-.11,.34,.22,pink);poly([[-.17,-.11],[0,.036],[.17,-.11]],paper)
     })
    }
   });
   const fly=ease(.48,.99);
   place(cx+u*(fly-.5)*.91,cy+u*(.5-fly)*.58-.08*u*Math.sin(fly*pi),-.19,u*.24*enter*(1+fly*.48)*(1-leave),()=>{
    poly([[-.72,-.39],[.92,0],[-.66,.46],[-.38,.061]],paper);poly([[-.38,.061],[.92,0],[-.21,.3]],sky)
   });return
 }
 if(i===12){
   const night=enter*(1-leave);
   rect(0,0,w,h,'rgba(20,17,48,'+night+')');
   ctx.save();ctx.globalAlpha=night;
   for(let j=0;j<4;j++){
     const v=ease(.02+j*.054,.38+j*.054),side=j%2?1:-1;
     ctx.save();ctx.globalAlpha=night*v*.84;
     card(filmOrder[[0,4,6,9][j]],cx+side*u*(.286+.048*v),cy+u*((j<2?-.22:.125)+.10*(1-v)),u*.252,side*(.15+.055*Math.sin(t*4+j)));
     ctx.restore()
   }
   const lock=ease(.27,.55);
   if(lock>.001){
     ctx.save();ctx.globalAlpha=night*lock;
     card('swe-leads',cx,cy-.055*u+.075*u*(1-lock),.58*u,-.068+.025*Math.sin(t*pi));
     lion(cx+.275*u,cy-.25*u,.071*u*lock);
     ctx.beginPath();ctx.rect(cx-.49*u,cy+.21*u,.98*u*ease(.41,.705),.22*u);ctx.clip();
     label('See you in ’27!',cx,cy+.32*u,u*.117,lime,'Georgia','italic bold');ctx.restore()
   }
   ctx.restore();return
 }
 if(i===10){
   const front=h*(1.56-2.09*ease(.01,.475)),tail=h*(1.53-2.03*ease(.51,1));
   const wave=(x,k)=>u*(.066*Math.sin(x/w*tau*1.08-t*4.5*d+k)+.026*Math.sin(x/w*tau*2.15+t*4+k*.5));
   const crestX=w*(.31+.37*t),s=u*.93;
   // A folded crest doubles back on itself, with a concave pocket below the lip.
   const crest=(y,offset,phase)=>{
     const path=[[0,y+offset+.12*s]],p=(x,z)=>[crestX+x*s,y+offset+z*s];
     function curve(B,C,D){
       const A=path[path.length-1];
       for(let m=1;m<=24;m++){
         const v=m/24,b=1-v;
         path.push([0,1].map(k=>b**3*A[k]+3*b*b*v*B[k]+3*b*v*v*C[k]+v**3*D[k]))
       }
     }
     curve([crestX*.54,y+offset+.14*s],p(-.30,-.36),p(.022,-.36));
     curve(p(.164,-.36),p(.25,-.285),p(.254,-.168));
     curve(p(.183,-.249),p(.052,-.20),p(.069,-.076));
     curve(p(.079,.018),p(.18,.13),p(.32,.137));
     curve(p(.43,.15),[w*.88,y+offset-.034*s],[w,y+offset+wave(w,phase)]);
     return path
   };
   const band=(a,b,k,c)=>{
     const path=crest(a,0,k);
     for(let j=100;j>=0;j--){const x=w*j/100;path.push([x,b+wave(x,k+1)])}
     poly(path,c)
   };
   band(front,tail+.092*u,0,plum);
   band(front+.011*u,tail+.084*u,.08,paper);
   band(front+.043*u,tail+.05*u,.35,pink);
   band(front+.077*u,tail+.016*u,.56,rose);
   band(front+.114*u,tail-.017*u,.78,'#FFA062');
   const flow=[];
   for(let j=0;j<=90;j++){
     const x=w*j/90;flow.push([x,front+.38*h+wave(x,1.6)])
   }
   for(let j=90;j>=0;j--){const x=w*j/90;flow.push([x,tail-.30*h+wave(x,1.9)])}
   if(t>.22&&t<.8){ctx.save();ctx.globalAlpha=ease(.22,.43)*(1-ease(.56,.80));poly(flow,'#ffbd50');ctx.restore()}
   for(let j=0;j<7;j++){
    const a=.26+j*.24;
    const x=crestX+s*(.12+.19*Math.cos(a)+.05*Math.sin(t*6+j)),y=front-s*(.29+.158*Math.sin(a)+.04*Math.sin(t*7+j));
    if(j%3===0)star(x,y,s*.026,paper);else dot(x,y,s*(j%2?.015:.01),j%2?pink:paper)
   }
   const smile=(kind,j)=>{
     const y=kind===1?-.065:.015;
     for(const side of [-1,1]){
       const x=side*.286;
       if(side===1&&j===3&&t>.46&&t<.55){
         line(x-.075,y+.02,x,y-.04,.054,TA);line(x,y-.04,x+.075,y+.02,.054,TA)
       }else dot(x,y,.064,TA);
       dot(side*.428,y+.146,.069,kind===1?'#ff9a9d':'#ff8799');
     }
     for(let k=0;k<10;k++){
       const a=k*pi/10,b=a+pi/10;
       line(.109*Math.cos(a),y+.106+.086*Math.sin(a),.109*Math.cos(b),y+.106+.086*Math.sin(b),.043,TA)
     }
   };
   const citrus=(green)=>{
     dot(0,0,1,plum);dot(0,0,.944,green?lime:yellow);dot(0,0,.81,paper);ctx.save();
     for(let k=0;k<7;k++){
       ctx.rotate(tau/7);
       poly([[.12,0],[.65,-.27],[.714,-.14],[.74,0],[.714,.14],[.65,.27]],green?'#64b756':'#ff7140')
     }ctx.restore();dot(0,0,.55,green?lime:yellow)
   };
   const berry=()=>{
     const p=[[-.87,-.35],[-.72,-.71],[-.35,-.8],[0,-.66],[.35,-.8],[.72,-.71],[.87,-.35],[.69,.28],[.19,.96],[-.19,.96],[-.69,.28]];
     poly(p,plum);poly(p.map(([x,y])=>[x*.91,y*.905]),'#f83956');
     for(const k of [-1,0,1])star(k*.245,.41-.06*Math.abs(k),.064,paper);
     poly([[-.07,-.63],[-.68,-.94],[-.18,-.94],[.09,-1.29],[.21,-.91],[.73,-.88],[.26,-.6],[.38,-.38],[.02,-.51],[-.39,-.38]],'#186640')
   };
   const items=[[.16,.23,.097,0],[.61,.18,.085,1],[.84,.41,.081,2],[.36,.46,.106,1],[.64,.66,.106,0],[.13,.72,.073,2],[.86,.84,.075,1]];
   const occupied=[];
   items.forEach(([fx,z,size,kind],j)=>{
     const x=w*fx+u*.036*Math.sin(t*4+j*3.7),y=front+.34*h+(tail-front-.50*h)*z+.044*u*Math.sin(j*2.35+t*5);
     const r=u*size;
     if(y < -r*1.6||y>h+r*1.6)return;
     occupied.push([x,y,r]);place(x,y,(j%2?1:-1)*(t-.5)*.70+.26*Math.sin(j*7+t*3),r,()=>{kind===1?berry():citrus(kind===2);smile(kind,j)})
   });
   const pearls=[[.07,.38],[.33,.15],[.48,.28],[.78,.13],[.93,.28],[.56,.42],[.22,.51],[.72,.49],[.06,.59],[.93,.61],[.44,.65],[.25,.77],[.52,.86],[.71,.81],[.36,.92],[.17,.9]];
   pearls.forEach(([a,z],k)=>{
     const x=w*a+u*.032*Math.sin(t*4+k),y=front+.34*h+(tail-front-.50*h)*z+u*.042*Math.sin(k*2+t*6)-u*.15*kick(k);
     const radius=u*(.023+.014*(.5+.5*Math.sin(k*7)));
     let r=radius;
     for(const [X,Y,R] of occupied)r=Math.min(r,Math.max(0,Math.hypot(X-x,Y-y)-R*1.08));
     if(!r||y< -r||y>h+r)return;
     hot.push({id:k,x,y,r:Math.max(18,r*1.3)});
     dot(x,y,r,TA);dot(x-r*.26,y-r*.32,r*.185,pink)
   });
   for(const [x,z] of [[.18,.385],[.48,.55],[.73,.32],[.34,.68],[.58,.77],[.87,.54]]){
     star(x*w,front+z*(tail-front),u*(.021+.006*Math.sin(x*32+t*5)),paper)
   }
   return
 }
 if(i===5||i===6){
   const entered=ease(0,.255);
   if(entered===0)return;
   ctx.save();
   ctx.translate(0,(1-entered)*h*1.25);
   t=Math.max(0,(t-.18)/.82);
 }
 if(i===2){
   const enter=ease(0,.33);
   if(!enter)return;
   const r=u*(.369+.026*Math.sin(pi*ease(.21,.43)));
   const out=ease(.52,.91);
   dot(cx,cy,Math.hypot(cx,cy)*1.03*enter*(1-out),pink);
   for(let k=0;k<10;k++){const a=k*tau/10;star(cx+Math.cos(a)*r*1.25,cy+Math.sin(a)*r*1.25,u*.035*enter*(1-ease(.41,.6)),k%2?paper:'#a22052')}
   for(let k=0;k<8;k++){
     const arrive=ease(.025+k*.021,.255+k*.021);
     if(!arrive)continue;
     const a=tau*k/8+d*((enter-1)*.52+.21*ease(.35,.86));
     const fly=ease(.47+k*.022,.83+k*.022);
     ctx.save();ctx.translate(cx,cy);ctx.rotate(a);ctx.scale(arrive,arrive);ctx.translate((1-arrive)*u*.22+.009*u+fly*1.05*Math.hypot(cx,cy),0);ctx.rotate(d*fly*.28+kick(k)*tau);
     const mid=.009*u+fly*1.05*Math.hypot(cx,cy)+r*.59;
     if(arrive>.8)hot.push({id:k,x:cx+mid*Math.cos(a),y:cy+mid*Math.sin(a),r:r*.295});
     const wedge=(rad,c)=>poly([[0,0],...Array.from({length:17},(_,j)=>[rad*Math.cos((j-8)*pi/64),rad*Math.sin((j-8)*pi/64)])],c);
     wedge(r,'#7a2920');wedge(r*.975,'#e6893e');wedge(r*.858,'#c73525');wedge(r*.816,yellow);
     for(let [x,y,s] of [[.41,0,.084],[.665,-.118,.104],[.67,.13,.067]]){
       dot(r*x,r*y,r*s,'#d63321');dot(r*(x-.02),r*(y-.024),r*s*.25,'#ff8050')
     }
     for(let [x,y] of [[.52,.095],[.56,-.12],[.76,.026]])dot(x*r,y*r,.024*r,'#328044');
     ctx.restore()
   }
 }else if(i===5){
   rect(0,0,w,h,'#BBDFFF');
   const pop=ease(.035,.36),hop=Math.sin(pi*ease(.23,.49)),sit=ease(.25,.56);
   const headY=cy+u*(.27-.31*pop-.037*hop);
   const R=u*.222,angle=-.10+.17*ease(.32,.75);
   for(let j=0;j<9;j++){
     const a=j*2.4,r=u*(.34+.063*Math.cos(4*j));
     const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
     if(y>cy+.12*u||Math.abs(x-cx)<.18*u)continue;
     star(x,y,u*(.017+.018*Math.sin(j+2*t)**2)*pop,j%2?cobalt:paper)
   }
   ctx.save();ctx.beginPath();ctx.rect(0,0,w,cy+.149*u);ctx.clip();
   place(cx,headY,angle,R,()=>{
     for(let j=0;j<12;j++)dot(.755*Math.sin(j*pi/6),.755*Math.cos(j*pi/6),.30,navy);
     for(const side of [-1,1]){
       dot(.58*side,-.47,.25,yellow);dot(.58*side,-.47,.143,pink)
     }
     dot(0,.015,.682,yellow);
     for(const side of [-1,1]){
       const wink=side===1?Math.sin(pi*ease(.57,.745)):0;
       if(wink>.75){line(.176,-.054,.274,-.114,.042,navy);line(.274,-.114,.348,-.061,.042,navy)}
       else {dot(.262*side,-.084,.067,navy);dot(.262*side-.014,-.107,.016,paper)}
       dot(.43*side,.107,.077,'#ff917c');
       dot(.137*side,.23,.182,paper)
     }
     dot(0,.356,.08,plum);dot(0,.395,.044,pink);
     poly([[-.118,.124],[.118,.124],[0,.238]],navy)
   });ctx.restore();
   const crownY=headY-R*.92-u*.52*(1-sit)-.028*u*Math.sin(pi*ease(.55,.71));
   place(cx+R*.92*angle,crownY,angle-.16*(1-sit),1,()=>{
     drawCrown(0,-.102*u,.235*u)
   });
   // Butler Library, looking south from the lawn.
   place(cx,cy+u*.157,0,u,()=>{
     const ivory='#fff3da',stone='#e7cfae',brick='#ba6353',glass='#28446d',trim='#cb9d82';
     // Setback upper story and red brick wings.
     rect(-.394,-.043,.788,.247,brick);
     rect(-.404,-.051,.808,.011,ivory);
     rect(-.401,-.040,.802,.007,trim);
     for(let j=-10;j<=10;j++){
       const x=j*.037;
       rect(x-.007,-.029,.014,.022,glass);
       rect(x-.009,-.008,.018,.003,stone)
     }
     for(const side of [-1,1]){
       const left=side<0?-.46:.314;
       rect(left,.003,.146,.2,brick);
       rect(left-.004,-.006,.154,.012,ivory);
       rect(left,.007,.146,.005,trim);
       for(let j=0;j<3;j++){
         const x=left+.026+j*.046;
         for(let k=0;k<3;k++){
           const y=.025+.044*k;
           rect(x-.012,y,.024,.033,ivory);rect(x-.009,y+.003,.018,.027,glass);
           rect(x-.009,y+.015,.018,.002,stone);rect(x-.001,y+.003,.002,.027,stone)
         }
       }
     }
     rect(-.46,.154,.92,.059,stone);rect(-.466,.151,.932,.007,ivory);
     rect(-.317,.012,.634,.146,trim);
     for(let j=0;j<13;j++){
       const x=(j-6)*.045;
       rect(x-.014,.057,.028,.092,glass);
       rect(x-.011,.063,.022,.013,'#7798bb');
       rect(x-.001,.059,.002,.088,stone);
       for(let k=0;k<3;k++)rect(x-.014,.079+k*.023,.028,.003,stone)
     }
     for(let j=0;j<14;j++){
       const x=(j-6.5)*.045;
       rect(x-.009,.052,.018,.097,ivory);rect(x+.004,.052,.005,.097,stone);
       rect(x-.013,.146,.026,.007,ivory);rect(x-.013,.047,.026,.008,ivory);
       for(const side of [-1,1])dot(x+side*.009,.055,.0048,stone)
     }
     rect(-.326,.007,.652,.04,ivory);
     rect(-.334,.001,.668,.008,stone);rect(-.338,-.004,.676,.007,ivory);
     rect(-.326,.043,.652,.004,stone);
     ctx.save();ctx.scale(.84,1);label('HOMER · HERODOTUS · SOPHOCLES · PLATO · ARISTOTLE · DEMOSTHENES · CICERO · VERGIL',0,.029,.013,navy,'Georgia','bold');ctx.restore();
     rect(-.329,.154,.658,.008,ivory);
     for(let j=-9;j<=9;j++){
       const x=j*.047;
       rect(x-.013,.18,.026,.03,glass);
       if(Math.abs(j)<=1){
         dot(x,.171,.006,trim);rect(x-.013,.182,.026,.031,navy);rect(x-.001,.182,.002,.031,'#ffd58e')
       }else rect(x-.001,.18,.002,.03,stone)
     }
     rect(-.47,.21,.94,.008,ivory);
     for(let k=0;k<3;k++)rect(-.10-k*.014,.212+k*.007,.2+k*.028,.007,k%2?ivory:trim);
     for(const side of [-1,1]){
       const x=.168*side,y=-.015-.029*ease(.22,.43)-.017*Math.sin(pi*ease(.48,.68))*Number(side>0);
       dot(x,y,.047,navy);dot(x,y,.041,yellow);
       for(const k of [-1,1])line(x+k*.014,y+.013,x+k*.014,y+.036,.004,navy)
     }
   });
   for(const side of [-1,1]){
     const p=Math.sin(pi*ease(.49,.85));
     star(cx+side*.163*u,headY-.277*u,.029*u*p,paper)
   }
   ctx.restore();return
 }else{
   const off=ease(.44,.81);
   rect(0,0,w,h*(1-off),'#482363');
   dot(cx+.18*u,cy-.17*u-off*h,.155*u,pink);
   for(let k=0;k<19;k++)star(w*(k*.618%1),h*(.12+.32*(k*.376%1))-off*h,k%3===0?7:3,paper);
   const road=h*.76+h*ease(.52,.98);
   for(let layer=0;layer<2;layer++){
    const unit=u*(layer?.098:.076),n=Math.ceil(cx/unit)+1;
    for(let k=-n;k<=n;k++){
      const x=cx+(k-.5)*unit,bh=u*(.13+.22*(.5+.5*Math.sin(k*77+4*layer))+(layer?0:.09));
      const top=road-bh*(.48+.52*ease(.01,.22+Math.abs(k%4)*.05));
      const c=layer?navy:'#8e58ad';
      rect(x,top,unit+1,road-top,c);
      for(let a=0;a<3;a++)for(let b=0;top+(b+1)*unit*.28<road;b++)if((a+b+k)%3)rect(x+(.14+a*.29)*unit,top+(.12+b*.28)*unit,unit*.11,unit*.13,layer?yellow:pink)
    }
   }
   for(let k=0;k<4;k++)rect(cx-u*(.07-.016*k),road-u*(.42+.044*k),u*(.14-.032*k),u*(.42+.044*k),navy);
   rect(cx-u*.004,road-u*.66,u*.008,u*.13,paper);star(cx,road-u*.66,u*.026,lime);
   for(let k=-2;k<=2;k++)rect(cx+u*(.021*k-.004),road-.41*u,.008*u,.38*u,sky);
   rect(0,road,w,h,navy);rect(0,road,w,3,paper);
   ctx.save();ctx.translate(cx+d*(w*.5+u*.36)*(2*ease(.04,.81)-1),road-3);ctx.scale(d*u/430,u/430);
   poly([[-103,-10],[-103,-45],[-65,-48],[-41,-80],[36,-80],[65,-48],[104,-38],[104,-10]],yellow);
   rect(-13,-91,30,11,paper);poly([[-54,-47],[-36,-73],[-7,-73],[-7,-47]],navy);poly([[1,-47],[1,-73],[30,-73],[53,-47]],navy);
   for(let k=0;k<16;k++)rect(-49+6*k,-36+(k%2)*6,6,6,navy);
   for(let x of [-65,66]){dot(x,-12,19,'#101022');dot(x,-12,9,paper)}rect(88,-35,16,9,paper);ctx.restore()
 }
 if(i===5||i===6)ctx.restore();
}
// Call synchronously when switching slides, before the browser's next paint.
(() => {
  'use strict';
  const ink = '#2738d4', blue = '#E0F880', cream = '#ffafc7';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dispose = () => {};
  window.endMotion=()=>dispose();

  function burst(points, inner) {
    const vertices = Array.from({length: points * 2}, (_, i) => {
      const angle = i * Math.PI / points;
      const r = i % 2 ? inner : 50;
      return (50 + r * Math.sin(angle)) + '% ' + (50 - r * Math.cos(angle)) + '%';
    });
    return 'polygon(' + vertices.join(',') + ')';
  }

  window.wrappedTransition = function (fromIndex, toIndex, accent, commit) {
    dispose();
    const delta = Number(toIndex) - Number(fromIndex);
    if (!delta || !Number.isFinite(delta) || reduced.matches ||
        !document.body || !Element.prototype.animate) return commit();
    if(document.body.classList.contains('fades')){
      let done=false;
      const anim=stage.animate([{opacity:1},{opacity:.08}],{duration:280,fill:'forwards',easing:'ease-in'});
      const finish=()=>{if(done)return;done=true;anim.cancel();if(current===toIndex){commit();const a=stage.animate([{opacity:.08},{opacity:1}],{duration:400,easing:'ease-out'});dispose=()=>a.cancel()}};
      dispose=finish;anim.finished.then(finish,()=>{});return;
    }
    let swapped=false;
    const reveal=()=>{if(!swapped){swapped=true;commit();
     if(toIndex===1||toIndex===9){
       landing=Array.from(stage.querySelectorAll(toIndex===1?'.stats b':'figure'),item=>{
        const box=item.getBoundingClientRect();return {x:box.left+box.width/2,y:box.top+box.height/2}
       })
     }
   }};
   landing=[];hot=[];tap=null;

    const dir = Math.sign(delta);
    const mode = Math.abs(Math.trunc(Math.min(fromIndex, toIndex))) % 3;
    const host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'all:initial;display:block;position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483647;contain:strict';
    const root = host.attachShadow({mode: 'closed'});
    const el = (parent, style) => {
      const node = document.createElement('div');
      node.style.cssText = 'position:absolute;inset:0;' + style;
      parent.appendChild(node);
      return node;
    };
    // Only apply the optional tint to the trailing sheet, keeping the cover opaque.
    const tint = typeof accent === 'string' && CSS.supports('color', accent) ? accent : blue;
    const colors = [tint, cream, ['#2738d4','#16151c','#9e235c'][mode]];
    const animations = [];
    const sweep = (node, end, delay, duration) => {
      animations.push(node.animate([{transform:'none'}, {transform:end}], {
        delay:delay+255, duration, easing:'cubic-bezier(.65,0,.24,1)', fill:'both'
      }));
    };
    let timer;
    function cleanup() {
      clearTimeout(timer);hot=[];if(current===toIndex)reveal();
      reduced.removeEventListener('change', cleanup);
      host.remove();
      animations.forEach(a => a.cancel());
      if (dispose === cleanup) dispose = () => {};
    }
    dispose = cleanup;
    reduced.addEventListener('change', cleanup);
    document.body.appendChild(host);
    timer = setTimeout(cleanup, 4000);
    if(toIndex>=0){
      const canvas=document.createElement('canvas');
      canvas.style.cssText='display:block;width:100%;height:100%';
      const w=innerWidth,h=innerHeight,ratio=Math.min(devicePixelRatio||1,2,2200/Math.max(w,h));
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      const ctx=canvas.getContext('2d');
      if(ctx){
        root.appendChild(canvas);
        ctx.scale(ratio,ratio);
        const start=performance.now();
        function draw(now){
          if(dispose!==cleanup)return;
          const t=Math.max(0,(now-start)/([2900,2130,2050,2060,2240,2600,1840,3300,2460,2720,2650,2160,3060][toIndex]));
          if(t>=([.43,.42,.34,.4,.4,.27,.27,.43,.43,.46,.48,.43,.386][toIndex]))reveal();
          if(t>=1){cleanup();return}
          ctx.clearRect(0,0,w,h);
          ctx.save();
          if(toIndex===7||toIndex===5){const fade=Math.min(1,(1-t)/.27);canvas.style.opacity=fade*fade*(3-2*fade)}
          chapter(ctx,w,h,toIndex,t,dir);ctx.restore();
          requestAnimationFrame(draw);
        }
        draw(start);return;
      }
    }

    const entry=host.animate([{clipPath:mode===1?'circle(0% at 50% 50%)':dir>0?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},
      {clipPath:mode===1?'circle(76% at 50% 50%)':'inset(0 0 0 0)'}],{duration:248,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'});
    animations.push(entry);
    entry.finished.then(()=>{if(dispose===cleanup)reveal()},()=>{});
    // Stagger the exits from front to back. Reverse along the same seam on back.
    colors.forEach((color, i) => {
      const delay = (2 - i) * 73;
      if (mode === 0) {
        const sheet = el(root, 'left:-15vh;right:-15vh;transform:skewX(-12deg)');
        el(sheet, 'background:' + color);
        sweep(sheet, 'translateX(' + (-dir * 102) + '%) skewX(-12deg)', delay, 440);
      } else if (mode === 1) {
        const disc = el(root, 'inset:auto;top:50%;left:' + (dir > 0 ? 25 : 75) +
          '%;width:184vmax;height:184vmax;margin:-92vmax;border-radius:50%;background:' + color);
        sweep(disc, 'scale(0)', delay, 490);
      } else {
        for (let j = 0; j < 6; j++) {
          const strip = el(root, 'left:' + (j * 100 / 6) +
            '%;width:calc(100% / 6 + 1px);background:' + color);
          const order = dir > 0 ? j : 5 - j;
          sweep(strip, 'translateY(' + (dir * (j % 2 ? 101 : -101)) + '%)',
            delay * .8 + order * 29, 355);
        }
      }
    });

    const mark = el(root, 'margin:auto;width:clamp(86px,22vmin,250px);aspect-ratio:1;height:clamp(86px,22vmin,250px);top:50%;bottom:auto;translate:0 -50%');
    el(mark, 'background:' + blue + ';clip-path:' + burst(14, 28));
    el(mark, 'inset:26%;background:' + ink + ';clip-path:' + burst(4, 11));
    el(mark, 'inset:40%;background:' + cream + ';border-radius:50%');
    animations.push(mark.animate([
      {transform:'scale(0) rotate(-55deg)'},
      {transform:'scale(1) rotate(' + dir * 32 + 'deg)', offset:.34},
      {transform:'scale(0) rotate(' + dir * 132 + 'deg)'}
    ], {duration:500, delay:80, easing:'ease-in-out', fill:'both'}));
    Promise.all(animations.map(a => a.finished)).then(cleanup, () => {});
  };
})();
