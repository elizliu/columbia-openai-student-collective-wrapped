// Slide decorations and label artwork.

// Original demo ornament replaces the official wordmark artwork.
const cuMark=new Image();
cuMark.src='assets/campus-mark.svg';
const art=(content,cls='')=>'<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const starlet=(x,y,r,c)=>'<path transform="translate('+x+' '+y+') scale('+r+')" fill="'+c+'" d="M0-1 Q.1-.12 1 0 Q.1.12 0 1 Q-.1.12-1 0 Q-.1-.12 0-1"/>';
const ink='#182449',sun='#ffcf46',cream='#fff8e7',coral='#ff566c',aqua='#badeff';
const lionBadge=Array.from({length:12},(_,k)=>circle(50+29*Math.sin(k*Math.PI/6),57+29*Math.cos(k*Math.PI/6),12,ink)).join('')+circle(50,56,28,sun)+circle(39,54,3,ink)+circle(61,54,3,ink)+circle(44,66,8,cream)+circle(56,66,8,cream)+'<path fill="#182449" d="M44 61h12l-6 6z"/><image x="31" y="0" width="38" height="33" href="'+cuMark.src+'"/>';
const food=[
 '<path fill="#ffce44" stroke="#692843" stroke-width="4" d="M10 24Q45 2 90 22L48 93Z"/><path fill="none" stroke="#da6f33" stroke-width="12" stroke-linecap="round" d="M11 23Q46 4 90 22"/>'+circle(34,34,8,'#d1332c')+circle(64,30,7,'#d1332c')+circle(49,56,8,'#d1332c'),
 '<g transform="rotate(32 50 50)"><rect x="22" y="12" width="56" height="80" rx="18" fill="#f4ba69" stroke="#692843" stroke-width="4"/><ellipse cx="50" cy="23" rx="26" ry="13" fill="#fff2ce"/>'+circle(36,21,7,'#23865b')+circle(49,24,7,coral)+circle(61,20,7,'#6b283d')+'<path d="M23 45L77 60V81Q77 91 62 92H38Q23 91 23 79Z" fill="#badeff"/><path d="M24 67l49-10M32 88l37-11" stroke="#6277b1" stroke-width="4"/></g>',
 '<rect x="5" y="20" width="90" height="60" rx="9" fill="#9c2852"/><path d="M35 20v60M5 45h90" stroke="#ffdb65" stroke-width="9"/><path d="M35 43C-2 32 22 10 35 43C60 6 73 42 35 43" fill="none" stroke="#ffdb65" stroke-width="5"/>'+starlet(72,62,11,cream),
 '<rect x="6" y="13" width="88" height="75" rx="12" fill="#3245c6"/><path stroke="#fff6dc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M31 39L16 53L31 67M68 39L83 53L68 67M56 31L44 73"/>'+circle(79,17,5,sun),
 '<rect x="11" y="15" width="78" height="76" rx="9" fill="#fff7e4" stroke="#192149" stroke-width="4"/><path d="M11 34H89" stroke="#f34368" stroke-width="15"/><path d="M30 9v17M70 9v17" stroke="#192149" stroke-width="7" stroke-linecap="round"/>'+'<g fill="#192149"><rect x="24" y="48" width="13" height="11" rx="2"/><rect x="44" y="48" width="13" height="11" rx="2"/><rect x="64" y="48" width="13" height="11" rx="2"/><rect x="24" y="67" width="13" height="11" rx="2"/><rect x="44" y="67" width="13" height="11" rx="2"/></g><circle cx="70" cy="72" r="9" fill="#f34368"/>'
];
const strawberry='<path fill="#fe4565" stroke="#75264c" stroke-width="4" d="M50 23Q3 11 18 58Q50 128 82 58Q97 10 50 23"/><path fill="#166b52" d="M50 15L63 0L64 17L87 17L66 27L73 38L50 28L26 38L35 26L13 14L41 17L36 4Z"/>'+circle(38,49,3,ink)+circle(62,49,3,ink)+'<path d="M44 55q6 8 12 0" fill="none" stroke="#321c35" stroke-width="3"/>'+circle(29,56,4,'#ffa3aa')+circle(71,56,4,'#ffa3aa')+circle(87,84,8,ink)+circle(12,69,6,ink);
const motifs=[
 '<path d="M47 3L60 27L69 18L66 41L89 29L85 44L98 48L63 74L67 82L52 78L53 97H47L47 78L30 82L34 72L2 48L17 42L12 26L37 41L31 17L42 27Z" fill="#ff9259"/><path d="M50 80V23M50 64L24 48M50 64L75 48" stroke="#96224c" stroke-width="3"/>',
 starlet(44,46,39,'#3942bb')+starlet(79,75,15,'#ec4276'), '',food[4],
 '<path d="M14 8L84 58L56 61L74 89L57 97L40 67L21 84Z" stroke="#191931" fill="#e0f880" stroke-width="5" stroke-linejoin="round"/>',
 lionBadge,
 '<path d="M5 75V49L23 46L38 24H64L82 48L96 53V75Z" fill="#ffd35b" stroke="#191931" stroke-width="4"/><path fill="#191931" d="M32 45L41 31H49V45ZM54 31H62L74 45H54Z"/>'+circle(24,76,11,ink)+circle(77,76,11,ink)+circle(24,76,5,cream)+circle(77,76,5,cream)+'<path d="M36 58h30" stroke="#191931" stroke-width="7" stroke-dasharray="6 5"/>',
 circle(50,50,31,'#3041c5')+'<ellipse cx="50" cy="50" rx="47" ry="11" transform="rotate(-27 50 50)" fill="none" stroke="#ff9c58" stroke-width="6"/>'+starlet(17,21,11,'#941f46')+starlet(85,76,8,'#941f46'),
 starlet(40,48,38,sun)+starlet(79,21,16,cream)+starlet(73,83,12,sun),'',strawberry,
 '<path d="M3 34L97 10L59 88L45 56Z" fill="#fff6df" stroke="#183679" stroke-width="3"/><path d="M45 56L97 10L52 63L36 78Z" fill="#3248c3"/>',''
];
const dates={4:'OCT 15',5:'NOV 09',6:'NOV 19',8:'DEC 11',10:'DEC 12'};
const stamp='<div class="mail" aria-hidden="true"><div class="postage"><img src="'+cuMark.src+'" alt=""><span>COLUMBIA</span></div><svg viewBox="0 0 180 100"><defs><path id="arc" d="M21 49A32 32 0 0 1 85 49"/></defs><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="53" cy="49" r="45"/><circle cx="53" cy="49" r="28"/><path d="M87 31q19-10 40 0t44 0M88 43q19-10 40 0t44 0M88 55q19-10 40 0t44 0M87 67q19-10 40 0t44 0"/></g><g fill="currentColor" font-size="12" font-family="monospace" text-anchor="middle"><text><textPath href="#arc" startOffset="50%">NEW YORK, NY</textPath></text><text x="53" y="46">DEC</text><text x="53" y="61">2026</text><text x="53" y="86">✦</text></g></svg></div>';
const trail='<svg class="trail" aria-hidden="true" viewBox="0 0 175 68"><path d="M2 60Q72 58 78 28C87-12 31 54 105 35Q134 29 170 3" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/></svg>';
function decorate(i){return (i===11?trail:'')+(motifs[i]?art(motifs[i],'motif'):'')}
