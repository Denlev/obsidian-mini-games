const cols = [['#d2412f','#ffa184','#4e0f07'],['#2a62c9','#9cc0ff','#0a1c48'],['#2f9e57','#a4ecbb','#0b361c'],['#e0aa1f','#fff2a6','#583a02'],['#8e44c4','#e0baff','#2b0c46'],['#e4dcc4','#ffffff','#5f563f']];
const W=680,H=383,cx=340,cy=200;
// spiral path
const pts=[];const turns=1.3,n=900;
for(let i=0;i<=n;i++){const k=i/n;const a=Math.PI+k*turns*2*Math.PI;pts.push([cx+(300-170*k)*Math.cos(a),cy+(175-95*k)*Math.sin(a)]);}
const d='M'+pts.filter((p,i)=>i%6===0||i===n).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L');
// balls along arc length
const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
const R=12.5;let balls='';let j=0;let last=-1,run=0;let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const end=cum[cum.length-1];
for(let s=80;s<end*0.86;s+=R*2){while(cum[j]<s)j++;const [x,y]=pts[j];let c=rnd()<0.45&&last>=0?last:Math.floor(rnd()*5);if(c===last&&run>=2)c=(c+1)%5;run=c===last?run+1:1;last=c;
 if(s>end*0.38&&s<end*0.38+R*5)continue; // a gap
 balls+=`<use href="#tpB${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}"/>`;}
const ex=pts[n][0],ey=pts[n][1];
let defs='';cols.forEach((c,i)=>{defs+=`<radialGradient id="tpG${i}" cx=".32" cy=".28" r=".75"><stop offset="0" stop-color="${c[1]}"/><stop offset=".4" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient><g id="tpB${i}"><circle cx="1.8" cy="2.8" r="${R}" fill="#000" fill-opacity=".35"/><circle r="${R}" fill="url(#tpG${i})" stroke="#000" stroke-opacity=".35" stroke-width=".8"/><ellipse cx="-4.5" cy="-5.6" rx="3.8" ry="2.1" transform="rotate(-34 -4.5 -5.6)" fill="#fff" fill-opacity=".85"/></g>`;});
// flagstones
let stones='';let s2=3;const r2=()=>{s2=(s2*48271)%2147483647;return s2/2147483647;};
for(let y=0;y<H;y+=44){let x=-r2()*60;while(x<W){const w=60+r2()*60;const f=['#c99f62','#bb9156','#d3ab6f','#c4975a'][Math.floor(r2()*4)];stones+=`<rect x="${(x+1).toFixed(1)}" y="${y+1}" width="${(w-2).toFixed(1)}" height="42" fill="${f}"/>`;x+=w;}}
// owl
const owl=`<g transform="translate(${cx} ${cy}) rotate(-25) scale(1.25)">
<ellipse cx="3" cy="8" rx="27" ry="31" fill="#000" fill-opacity=".35"/>
<path d="M-9 26 L9 26 L0 39Z" fill="#6a6352"/>
<ellipse cx="-20" cy="8" rx="9" ry="22" fill="#716a57" transform="rotate(-8 -20 8)"/><ellipse cx="20" cy="8" rx="9" ry="22" fill="#716a57" transform="rotate(8 20 8)"/>
<ellipse cx="0" cy="6" rx="22" ry="26" fill="url(#tpStone)"/>
<path d="M-14 6a3.4 3.4 0 0 0 7 0M-7 12a3.4 3.4 0 0 0 7 0M0 6a3.4 3.4 0 0 0 7 0M7 12a3.4 3.4 0 0 0 7 0M-14 18a3.4 3.4 0 0 0 7 0M0 18a3.4 3.4 0 0 0 7 0M-7 24a3.4 3.4 0 0 0 7 0" fill="none" stroke="#000" stroke-opacity=".22"/>
<path d="M-13 -1 A16 16 0 0 0 13 -1" fill="none" stroke="#d9a940" stroke-width="2"/>
<path d="M-15 -19 L-6 -26 L-18 -35Z M15 -19 L6 -26 L18 -35Z" fill="#7a7360"/>
<circle cx="0" cy="-14" r="16" fill="url(#tpStone)"/>
<circle cx="-7" cy="-17" r="6" fill="#d9a940"/><circle cx="7" cy="-17" r="6" fill="#d9a940"/>
<circle cx="-7" cy="-17" r="4.8" fill="url(#tpEye)"/><circle cx="7" cy="-17" r="4.8" fill="url(#tpEye)"/>
<circle cx="-7" cy="-17.5" r="2.3" fill="#1a0e05"/><circle cx="7" cy="-17.5" r="2.3" fill="#1a0e05"/>
<circle cx="-7" cy="-17" r="9" fill="#ffc850" fill-opacity=".25"/><circle cx="7" cy="-17" r="9" fill="#ffc850" fill-opacity=".25"/>
<path d="M-3.2 -23 L3.2 -23 L0 -32Z" fill="#e2b24a" stroke="#6a4508" stroke-width=".8"/>
<use href="#tpB1" x="0" y="-44" transform="scale(.9)"/>
</g>`;
const svg=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="tpStone" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#c9c3aa"/><stop offset=".55" stop-color="#8a8370"/><stop offset="1" stop-color="#4a4538"/></radialGradient>
    <radialGradient id="tpEye"><stop offset="0" stop-color="#fff3ad"/><stop offset=".5" stop-color="#f5a623"/><stop offset="1" stop-color="#9a4300"/></radialGradient>
    <radialGradient id="tpLight" cx="340" cy="-60" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd68c" stop-opacity=".35"/><stop offset="1" stop-color="#ffd68c" stop-opacity="0"/></radialGradient>
    <radialGradient id="tpVig" cx="340" cy="190" r="440" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
    <radialGradient id="tpPit"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".55" stop-color="#9a2200"/><stop offset="1" stop-color="#0b0604"/></radialGradient>
    ${defs}
  </defs>
  <rect width="${W}" height="${H}" fill="#86623a"/>
  ${stones}
  <rect width="${W}" height="${H}" fill="url(#tpLight)"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${d}" stroke="#000" stroke-opacity=".3" stroke-width="40" transform="translate(2 3)"/>
    <path d="${d}" stroke="#86623a" stroke-width="40"/>
    <path d="${d}" stroke="#e4c992" stroke-width="36"/>
    <path d="${d}" stroke="#4e361d" stroke-width="28"/>
    <path d="${d}" stroke="#654628" stroke-width="17"/>
  </g>
  <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="27" fill="#e4c992" stroke="#c9a24a" stroke-width="2"/>
  <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="19" fill="url(#tpPit)"/>
  <circle cx="${cx}" cy="${cy}" r="50" fill="#d3ab6f" stroke="#c9a24a" stroke-width="2.5"/>
  ${balls}
  ${owl}
  <rect width="${W}" height="${H}" fill="url(#tpVig)"/>
</svg>`;
process.stdout.write('  temple: `'+svg+'`,\n');
