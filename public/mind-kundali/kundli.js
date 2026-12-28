/* वैदिक गणना: निरयन (लाहिरी), whole-sign भाव, mean राहु, विंशोत्तरी दशा. ग्रह स्थिति astronomy-engine (MIT) से. */
(function(root){
const A=root.Astronomy||(typeof require!=='undefined'&&require('astronomy-engine'));
const m360=x=>((x%360)+360)%360, R=Math.PI/180;
const P=['su','mo','ma','me','ju','ve','sa','ra','ke'], B={su:'Sun',mo:'Moon',ma:'Mars',me:'Mercury',ju:'Jupiter',ve:'Venus',sa:'Saturn'};
const DO=['ke','ve','su','mo','ma','ra','ju','sa','me'], DY={ke:7,ve:20,su:6,mo:10,ma:7,ra:18,ju:16,sa:19,me:17};
const LORD=['ma','ve','me','mo','su','me','ve','ma','ju','sa','sa','ju'];
const EX={su:0,mo:1,ma:9,me:5,ju:3,ve:11,sa:6};
const ayan=T=>23.857092+1.3969713*T+0.0003086*T*T;
function lon(p,d){const t=A.MakeTime(d),T=t.tt/36525;
 if(p==='ra'||p==='ke'){const n=125.0445479-1934.1362891*T+0.0020754*T*T+T*T*T/467441;return m360(n-ayan(T)+(p==='ke'?180:0))}
 const v=A.RotateVector(A.Rotation_EQJ_ECT(t),A.GeoVector(A.Body[B[p]],t,true));
 return m360(Math.atan2(v.y,v.x)/R-A.e_tilt(t).dpsi/3600-ayan(T))}
function asc(d,lat,lo){const t=A.MakeTime(d),e=A.e_tilt(t),o=e.tobl*R,r=m360(A.SiderealTime(t)*15+lo)*R;
 return m360(Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(o)+Math.tan(lat*R)*Math.sin(o)))/R-e.dpsi/3600-ayan(t.tt/36525))}
/* स्थानीय समय से UTC, उस साल के असली time zone नियम से */
function utc(y,mo,d,h,mi,tz){const w=Date.UTC(y,mo-1,d,h,mi);let u=w;
 for(let i=0;i<3;i++){const q={};new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(u)).forEach(x=>q[x.type]=+x.value);u+=w-Date.UTC(q.year,q.month-1,q.day,q.hour,q.minute,q.second)}
 return new Date(u)}
const nak=l=>Math.floor(l/(40/3)), sg=l=>Math.floor(l/30);
function dasha(moon,birth,now){const Y=365.25*864e5,x=moon/(40/3),i0=Math.floor(x)%9;let s=birth.getTime()-(x%1)*DY[DO[i0]]*Y;const all=[];
 for(let k=0;k<9;k++){const p=DO[(i0+k)%9],e=s+DY[p]*Y;let a=s;const sub=[];for(let j=0;j<9;j++){const q=DO[(i0+k+j)%9],z=a+DY[p]*DY[q]/120*Y;sub.push({p:q,s:a,e:z});a=z}all.push({p,s,e,sub});s=e}
 const mi=all.findIndex(z=>now>=z.s&&now<z.e),M=all[mi]||all[8];return{all,maha:M,antar:M.sub.find(z=>now>=z.s&&now<z.e)||M.sub[8],next:all[mi+1]}}
/* f:{y,m,d,h,mi,known,lat,lon,tz} */
function make(f,now=new Date()){
 const u=utc(f.y,f.m,f.d,f.known?f.h:12,f.known?f.mi:0,f.tz),pos={};
 P.forEach(p=>{const l=lon(p,u),n=lon(p,new Date(+u+864e5));pos[p]={lon:l,sign:sg(l),deg:l%30,nak:nak(l),pada:Math.floor(l%(40/3)/(10/3))+1,retro:p!=='ra'&&p!=='ke'&&m360(n-l)>180}});
 const L=f.known?asc(u,f.lat,f.lon):null, base=f.known?sg(L):pos.mo.sign, H=s=>(s-base+12)%12+1;
 P.forEach(p=>{const q=pos[p];q.house=H(q.sign);q.dig=p in EX?(q.sign===EX[p]?'उच्च':q.sign===(EX[p]+6)%12?'नीच':LORD[q.sign]===p?'स्वराशि':''):''});
 const g=(a,b)=>(pos[a].sign-pos[b].sign+12)%12+1, tr={sa:sg(lon('sa',now)),ju:sg(lon('ju',now))};
 const unsure=!f.known&&(()=>{const a=lon('mo',utc(f.y,f.m,f.d,0,0,f.tz)),b=lon('mo',utc(f.y,f.m,f.d,23,59,f.tz));return{nak:nak(a)!==nak(b),sign:sg(a)!==sg(b)}})();
 const mh=pos.ma.house,ss=(tr.sa-pos.mo.sign+12)%12+1;
 const arc=['su','mo','ma','me','ju','ve','sa'].map(p=>m360(pos[p].lon-pos.ra.lon)<180);
 const around=['ma','me','ju','ve','sa'].some(p=>[2,12].includes(g(p,'mo')));
 return{utc:u,asc:L,lag:f.known?base:null,pos,tr,unsure,base,
  tithi:Math.floor(m360(pos.mo.lon-pos.su.lon)/12)+1,
  dasha:dasha(pos.mo.lon,u,+now),
  dosh:{mangal:[1,4,7,8,12].includes(mh)?(pos.ma.dig==='उच्च'||pos.ma.dig==='स्वराशि'?'mild':'yes'):'no',
   sade:ss===12?1:ss===1?2:ss===2?3:0,dhaiya:ss===4||ss===8,
   kaal:arc.every(x=>x)||arc.every(x=>!x),
   grahan:['mo','su'].filter(p=>pos[p].sign===pos.ra.sign||pos[p].sign===pos.ke.sign),kem:!around},
  yog:{gaj:[1,4,7,10].includes(g('ju','mo')),budh:pos.su.sign===pos.me.sign,lak:[1,7].includes(g('ma','mo'))}}}
/* किसी जगह से दिखने वाला आसमान: az/alt अंश में */
function lst(d,lo){return m360(A.SiderealTime(A.MakeTime(d))*15+lo)}
function altaz(ra,dec,th,lat){const h=(th-ra)*R,e=dec*R,p=lat*R,sa=Math.sin(e)*Math.sin(p)+Math.cos(e)*Math.cos(p)*Math.cos(h);return[Math.asin(sa)/R,m360(Math.atan2(-Math.cos(e)*Math.sin(h),Math.sin(e)*Math.cos(p)-Math.cos(e)*Math.sin(p)*Math.cos(h))/R)]}
function radec(d){const t=A.MakeTime(d),o={};for(const p in B){const v=A.GeoVector(A.Body[B[p]],t,true);o[p]=[m360(Math.atan2(v.y,v.x)/R),Math.asin(v.z/Math.hypot(v.x,v.y,v.z))/R]}return o}
const api={lst,altaz,radec,make,lon,asc,utc,LORD,P,ayan};
if(typeof module!=='undefined')module.exports=api;else root.Kundli=api;
})(typeof window!=='undefined'?window:globalThis);
