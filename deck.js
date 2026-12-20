// Rendering, playback, navigation, lightbox, and fullscreen.

function arrange(i,names,captions){
 const points=arrangements[i].map(([cx,cy,w,angle],j)=>{
  const h=2+(w-2)*aspects[names[j]]+(captions?5:0),a=Math.abs(angle)*Math.PI/180;
  const dx=(w*Math.cos(a)+h*Math.sin(a))/2,dy=(h*Math.cos(a)+w*Math.sin(a))/2;
  return {cx,cy,w,h,angle,dx,dy};
 });
 const y0=Math.min(...points.map(p=>p.cy-p.dy))-4;
 const height=Math.max(...points.map(p=>p.cy+p.dy))-y0+3;
 return {height,cards:points.map(({cx,cy,w,h,angle})=>'--w:'+w+'%;--x:'+(cx-w/2)+'%;--y:'+((cy-h/2-y0)*100/height)+'%;--angle:'+angle+'deg')};
}

const viewer=document.querySelector('#viewer');
viewer.onclick=()=>viewer.close();
stage.onclick=e=>{
 const b=e.target.closest('button[data-photo]');
 if(!b)return;
 auto(false);
 const image=viewer.querySelector('img');
 image.src=photos[b.dataset.photo];image.alt=b.querySelector('img').alt;
 viewer.showModal();
};
let current=-1;
slides.forEach((s,i)=>{const opt=document.createElement('option');opt.value=String(i);opt.textContent=(i+1)+' · '+s[1].replace('|',' ');steps.append(opt)});
steps.onchange=()=>{auto(false);go(Number(steps.value))};
function go(i){
if(i<0||i>=slides.length||i===current)return;
const from=current;
current=i;
const commit=()=>render(i);
if(from<0)commit();
else window.wrappedTransition(from,i,['#ffbfce','#E0F880','#ffce52','#b5deff'][i%4],commit);
}
function render(i){
stage.className='s'+i+(i===0?' cover':'');
let [tag,title,body,names,captions='',stats=[]]=slides[i], [bg,fg,accent]=colors[i].split(' ');
stage.style.cssText='background:'+bg+';color:'+fg+';--bg:'+bg+';--accent:'+accent;
document.body.style.cssText='--sheet:'+bg+';--ink:'+fg+';--highlight:'+accent;
stage.style.cssText+=';--tape:'+['#ffafbe','#badeff','#f5e570','#bff5bf'][i%4];
if(i===9)body=body.replace(/<b>/g,()=>'<canvas class="projectIcon" width="300" height="300" aria-hidden="true"></canvas><b>');
const layout=arrange(i,names.split(' '),captions);
let cards=names.split(' ').map((n,j)=>{
if(!photos[n])throw Error(n);
let caption=captions.split('|')[j],content='<img alt="'+(caption||n.replaceAll('-',' '))+'" src="'+photos[n]+'">'+(caption?'<figcaption>'+caption+'</figcaption>':'');
if(j===0&&dates[i])content+='<span aria-hidden="true" class="date">'+dates[i]+' ’26</span>';
return '<figure class="'+(j===0&&i!==1&&i!==9?'tape':'')+'" style="--delay:'+(([2,5,6,10].includes(i)?170:110)+j*52)+'ms;'+layout.cards[j]+'">'+(i===9?'<a href="'+links[j]+'">'+content+'</a>':'<button data-photo="'+n+'" aria-label="Enlarge '+(caption||n.replaceAll('-',' '))+'">'+content+'</button>')+'</figure>'}).join('');
stage.innerHTML='<article>'+(i===12?stamp:'')+'<div class="tag">◆ '+tag+'</div><h1>'+title.replace('|','<br><em>')+'</em></h1><p>'+body+'</p><div class="stats">'+stats.map((x,k)=>i===2?'<div><strong class="pair">'+art(food[k],'food')+'<b>'+x.split(' ')[0]+'</b></strong><span>'+x.slice(x.indexOf(' ')+1)+'</span></div>':'<div><b>'+x.split(' ')[0]+'</b><span>'+x.slice(x.indexOf(' ')+1)+'</span></div>').join('')+'</div>'+(i===12?'<div class="signature">With love, Liz</div>':'')+({0:'<button>Start the recap ↗</button>',8:'<button>See the four projects</button>',12:'<button>Replay Wrapped ↺</button>'}[i]||'')+'</article><aside style="--ratio:100 / '+layout.height+';--cap:'+(6900/layout.height)+'svh;--mobile:'+(5000/layout.height)+'svh">'+cards+'</aside>';
const side=stage.querySelector('aside');
side.insertAdjacentHTML('beforeend',decorate(i));
fillIcons(i);
const action=stage.querySelector('article button');if(action)action.onclick=()=>go((i+1)%13);
stage.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});
count.textContent=String(i+1).padStart(2,'0')+' / 13';
steps.value=String(i);
prev.disabled=!i;next.disabled=i===12;runProgress();window.scrollTo(0,0);if(document.body.classList.contains('focusDeck'))document.querySelector('main').scrollTop=0;
try{history.replaceState(null,'','#'+ids[i])}catch{}
if(sounding)playMusic(i);

}
prev.onclick=()=>{auto(false);go(current-1)};next.onclick=()=>{auto(false);go(current+1)};
addEventListener('keydown',e=>{if(viewer.open||e.target===steps)return;if(e.key==='ArrowRight')go(current+1);if(e.key==='ArrowLeft')go(current-1)});
let x,y;stage.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
stage.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>Math.max(50,Math.abs(y-e.changedTouches[0].clientY)*1.5))go(current+Math.sign(d))};

const motion=document.querySelector('#motion');
motion.onclick=()=>{
 const on=document.body.classList.toggle('fades');
 motion.setAttribute('aria-pressed',String(on));motion.textContent='Fades only';
 motion.title=on?'Restore illustrated transitions':'Use fades instead of illustrated transitions';
 if(on){window.endMotion?.()}
};

const control=(b,name,icon)=>{b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg>';b.setAttribute('aria-label',name);b.title=name};
const screenBtn=document.querySelector('#full');
function displayFull(){
 const on=!!(document.fullscreenElement||document.webkitFullscreenElement||document.body.classList.contains('focusDeck'));
 control(screenBtn,on?'Exit fullscreen':'Fullscreen',on?'<path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"/>':'<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/>')
}
screenBtn.onclick=async()=>{
 const root=document.documentElement;
 try{
 if(document.body.classList.contains('focusDeck'))document.body.classList.remove('focusDeck');
 else if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
 }catch{document.body.classList.toggle('focusDeck')}
 displayFull()
};
document.addEventListener('fullscreenchange',displayFull);document.addEventListener('webkitfullscreenchange',displayFull);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('focusDeck');displayFull()}});
displayFull();
const soundButton=document.querySelector('#fx');
const soundtrack=document.querySelector('#soundtrack');
const musicTracks=['cold-open', 'on-the-clock', 'pizza-break', 'first-week', 'first-build', 'daily-driver', 'city-mode', 'after-hours', 'showtime', 'demo-day', 'winter-study', 'next-up', 'see-you'];
function playMusic(i){
 const track=musicTracks[i];
 if(!sounding||!track){soundtrack.pause();return}
 const source='music/'+track+'.mp3';
 if(soundtrack.getAttribute('src')!==source) soundtrack.setAttribute('src',source);
 soundtrack.volume=.42;
 soundtrack.play().catch(()=>{});
}
let sounding=false;

function speaker(){control(soundButton,sounding?'Mute sound':'Turn sound on','<path d="M3 9h4l5-5v16l-5-5H3Z"/>'+(sounding?'<path d="M15 8q4 4 0 8M18 5q7 7 0 14"/>':'<path d="M16 9l6 6m0-6-6 6"/>'))}
speaker();
soundButton.onclick=()=>{
 sounding=!sounding;
 soundButton.setAttribute('aria-pressed',String(sounding));
 speaker();
 playMusic(current);
};

function fillIcons(i){
 if(i!==9)return;
 const slots=stage.querySelectorAll('.projectIcon');
 slots.forEach((canvas,k)=>{
  const ctx=canvas.getContext('2d');if(!ctx)return;
  ctx.scale(3,3);ctx.fillStyle=['#ffb6c9','#bbdfff','#ffd35b','#e0f880'][k];ctx.fillRect(0,0,100,100);
  ctx.translate(50,55);ctx.scale(214,214);
  const TA='#191931',navy='#152349',paper='#fff6e3',rose='#ff506b',plum='#66194a',cobalt='#3041c5',sky='#bbdfff',t=.69;
  const ease=()=>1;
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const label=(a,x,y,size,c)=>{ctx.fillStyle=c;ctx.font='bold '+size+'px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a,x,y)};
  const star=(x,y,r,c)=>{rect(x-r,y-r*.2,2*r,.4*r,c);rect(x-r*.2,y-r,.4*r,2*r,c)};
  const line=(x,y,X,Y,n,c)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=c;ctx.lineWidth=n;ctx.stroke()};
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

 })
}

const playback=document.querySelector('#playback');
control(prev,'Previous slide','<path d="M15 5l-7 7 7 7"/>');control(next,'Next slide','<path d="M9 5l7 7-7 7"/>');
let timer=null;
function runProgress(){
 clearTimeout(timer);
 if(document.body.classList.contains('playing'))timer=setTimeout(()=>go((current+1)%slides.length),8500);
}
const initialSlide=Math.max(0,ids.indexOf(location.hash.slice(1)));
go(initialSlide);
if(initialSlide===0)window.wrappedTransition(-1,0,'#E0F880',()=>{});
function auto(on){
 document.body.classList.toggle('playing',on);runProgress();
 control(playback,on?'Pause':'Play',on?'<path d="M8 5v14M16 5v14" stroke-width="4"/>':'<path fill="currentColor" d="M6 4l13 8-13 8Z"/>')
}
playback.onclick=()=>auto(!document.body.classList.contains('playing'));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))auto(false)},true);

stage.addEventListener('click',e=>{if(e.target.closest('article button')&&(current===0||current===1)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)auto(true)});
document.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))auto(false)},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)auto(false)});
auto(!matchMedia('(prefers-reduced-motion: reduce)').matches);
