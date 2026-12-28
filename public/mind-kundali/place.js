/* गाँव के नाम की "ध्वनि कुंजी": हिंदी या English, दोनों से एक ही कुंजी बनती है */
(function(r){
const D={क:'k',ख:'k',ग:'g',घ:'g',ङ:'n',च:'c',छ:'c',ज:'j',झ:'j',ञ:'n',ट:'t',ठ:'t',ड:'d',ढ:'d',ण:'n',त:'t',थ:'t',द:'d',ध:'d',न:'n',प:'p',फ:'f',ब:'b',भ:'b',म:'m',य:'y',र:'r',ल:'l',ळ:'l',व:'v',श:'s',ष:'s',स:'s',ह:'h','ं':'n','ँ':'n'};
const word=w=>{let s=w.normalize('NFD').toLowerCase().replace(/[\u0921\u0922]\u093c/g,'\u0930').replace(/\u093c/g,'').replace(/[\u090b\u0943]/g,'\u0930');
 const v=/^[\u0905-\u0914aeiou]/.test(s);
 s=s.replace(/[\u0900-\u097f]/g,c=>D[c]||'');
 s=s.replace(/chh?/g,'c').replace(/ph/g,'f').replace(/([kgcjtdbs])h/g,'$1').replace(/w/g,'v').replace(/z/g,'j').replace(/q/g,'k').replace(/x/g,'ks').replace(/c(?=k)/g,'').replace(/m(?=[bpf])/g,'n').replace(/[^a-z]/g,'').replace(/[aeiouyh]/g,'').replace(/(.)\1+/g,'$1');
 return (v?'a':'')+s};
const key=n=>n.split(/[\s,()./-]+/).map(word).filter(Boolean);
const bucket=k=>{const s=k.slice(0,2);let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%40;return h};
/* हिंदी को मोटे English रूप में, ताकि मिलते-जुलते नाम ऊपर आएँ */
const C={क:'k',ख:'kh',ग:'g',घ:'gh',च:'ch',छ:'chh',ज:'j',झ:'jh',ट:'t',ठ:'th',ड:'d',ढ:'dh',ण:'n',त:'t',थ:'th',द:'d',ध:'dh',न:'n',प:'p',फ:'f',ब:'b',भ:'bh',म:'m',य:'y',र:'r',ल:'l',ळ:'l',व:'v',श:'sh',ष:'sh',स:'s',ह:'h',ञ:'n',ङ:'n'};
const Vw={'\u093e':'a','\u093f':'i','\u0940':'i','\u0941':'u','\u0942':'u','\u0943':'ri','\u0947':'e','\u0948':'ai','\u094b':'o','\u094c':'au','\u0949':'o'},Iv={'\u0905':'a','\u0906':'a','\u0907':'i','\u0908':'i','\u0909':'u','\u090a':'u','\u090b':'ri','\u090f':'e','\u0910':'ai','\u0913':'o','\u0914':'au'};
const rom=t=>{const a=[...t.normalize('NFD').replace(/[\u0921\u0922]\u093c/g,'\u0930').replace(/\u093c/g,'')];let o='';a.forEach((c,i)=>{const n=a[i+1]||' ';if(C[c]){o+=C[c];if(C[n]||Iv[n]||n==='\u0902'||n==='\u0901')o+='a'}else if(Vw[c])o+=Vw[c];else if(Iv[c])o+=Iv[c];else if(c==='\u0902'||c==='\u0901')o+='n';else if(c!=='\u094d')o+=c.toLowerCase()});return o.replace(/w/g,'v').replace(/ee/g,'i').replace(/oo/g,'u').replace(/aa/g,'a').replace(/y(?=a)/g,'iy')};
const like=(a,b)=>{const m=a.length,n=b.length;if(!m||!n)return 0;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return 1-p[n]/Math.max(m,n)};
const api={key,bucket,rom,like};if(typeof module!=='undefined')module.exports=api;else r.PlaceKey=api;
})(typeof window!=='undefined'?window:globalThis);
