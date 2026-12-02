import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},U={e:'#NUM!'},D={e:'#DIV/0!'},H={e:'#N/A'},R={e:'#REF!'},C={e:'#CIRC!'},M={e:'#NAME?'};
const e=v=>v?.e;
const f=x=>isFinite(x)?x:U;
const dc=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5+25569;
const cd=z=>new Date((z-25569)*864e5).toJSON().slice(0,10).split('-').map(Number);
let m;
const tn=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?(v?1:0):(m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v))?m[2]?m[1]/100:+m[1]:V;
const tt=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tb=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,w)=>v===null?rk(w)===1?'':rk(w)===0||w===null?0:false:v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const t=(s.match(TR)||[]).map(x=>x.trim());let i=0;
const op=v=>t[i]===v;
const pr=()=>{const x=t[i++];if(+x===+x)return['l',+x];if(x[0]==='"')return['l',x.slice(1,-1).replaceAll('""','"')];const p=x.replaceAll('$','').split(':');if(p.length<3&&p.every(y=>/^[A-Z][1-9]\d{0,2}$/.test(y))&&t[i]!=='('){const q=p.map(cr);if(q.length===1)return['r',...q[0]];return['R',...q[0],...q[1]]}if(x==='('){const y=ex(4);i++;return y}const w=x.toUpperCase();if(op('(')){i++;const a=[];if(!op(')'))do{a.push(ex(4))}while(op(',')&&i++);i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w]};
const un=()=>op('-')||op('+')?['u',t[i++],un()]:pr();
const pc=()=>{let a=un();while(op('%'))i++,a=['p',a];return a};
const LV=['^','*/','+-','&','<=><>='];
const ex=d=>{let a=d?ex(d-1):pc();while(LV[d].includes(t[i]))a=['b',t[i++],a,d?ex(d-1):pc()];return a};
return ex(4)}
function wb(s){const A=new Map(),od=[];for(const l of s.split('\n')){if(!l)continue;const[r,v]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),x={c,r:n};if(v[0]==='='){x.a=parse(v.slice(1));od.push(r)}else x.v=v[0]==="'"?v.slice(1):v==='TRUE'||v==='FALSE'?v==='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v;A.set(n*32+c,x)}
const F=[...A.values()].filter(x=>x.a);
const rc=n=>n[0]==='R'?[Math.min(n[1],n[3]),Math.min(n[2],n[4]),Math.max(n[1],n[3]),Math.max(n[2],n[4])]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const wk=(n,o)=>{if(!n.pop)return;const q=rc(n);if(q){for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])o.add(g);return}n.forEach(y=>wk(y,o))};
for(const x of F){const s=new Set([x]),q=[x];let g;while(g=q.pop()){const d=new Set;wk(g.a,d);for(const h of d){if(h===x)x.y=1;else if(!s.has(h)){s.add(h);q.push(h)}}}}
const vl=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return C;if(x.v===undefined)x.v=ev(x.a);return x.v};
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o};
const Z=a=>{const v=tn(ev(a));return e(v)?v:Math.trunc(v)};
const ns=a=>{const o=[];for(const x of a){if(rc(x))for(const v of co(rc(x))){if(e(v))return v;if(typeof v==='number')o.push(v)}else{const v=tn(ev(x));if(e(v))return v;o.push(v)}}return o};
const ag=(a,m)=>{const x=ns(a);if(e(x))return x;if(m<2){const s=x.reduce((p,y)=>p+y,0);return m?x.length?f(s/x.length):D:f(s)}return x.length?Math[m===2?'min':'max'](...x):0};
const ck=(a,l,h)=>a.length<l||a.length>h?V:0;
const lk=(v,l,t)=>{let y=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)y=k;else break}return y};
const sd=(a,l)=>{if(ck(a,1,2))return V;const t=tt(ev(a[0]));if(e(t))return t;const n=a[1]?Z(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pa=(a,k)=>{if(ck(a,1,1))return V;let n=tn(ev(a[0]));if(e(n))return n;if((n=Math.floor(n))<61||n>2958465)return U;return cd(n)[k]};
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0,q;for(const v of a.flatMap(x=>(q=rc(x),q?co(q):ns([x])))){if(typeof v==='number')n++}return n},
IF:a=>{if(ck(a,2,3))return V;const c=tb(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return H;const q=rc(a[1]);if(!q)return V;const c=Z(a[2]);if(e(c))return c;const p=a[3]?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return H;return vl(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(e(r))return r;let c=1;if(a[2]){c=Z(a[2]);if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return vl(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return H;const q=rc(a[1]);if(!q)return V;const t=a[2]?Z(a[2]):1;if(e(t))return t;if(q[1]!==q[3]&&q[0]!==q[2])return H;const k=lk(v,co(q),Math.sign(t));return k<0?H:k+1},
CONCAT:a=>{let s='',q;for(const v of a.flatMap(x=>(q=rc(x),q?co(q):[ev(x)]))){const t=tt(v);if(e(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tt(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;const p=a.map(Z);const z=p.find(e);if(z)return z;if(p[0]<1900||p[0]>9999)return U;const y=p[0]*12+p[1]-1,w=Math.floor(y/12),s=dc(w,y-w*12+1,1)+p[2]-1;if(!(s>=61&&s<=2958465))return U;return s},
YEAR:a=>pa(a,0),MONTH:a=>pa(a,1),DAY:a=>pa(a,2)};
const bn=(o,a,b)=>{if(o==='&'){const s=tt(a);if(e(s))return s;const t=tt(b);return e(t)?t:s+t}if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const p=ord(a,b);return[p===0,p!==0,p<0,p>0,p<=0,p>=0][['=','<>','<','>','<=','>='].indexOf(o)]}const x=tn(a);if(e(x))return x;const y=tn(b);if(e(y))return y;if(o==='^'){if(x===0)return y===0?U:y<0?D:0;return f(x**y)}if(o==='/')return y===0?D:f(x/y);return f(o==='+'?x+y:o==='-'?x-y:x*y)};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return vl(n[1],n[2]);if(k==='R')return V;if(k==='n')return M;if(k==='u'){const v=ev(n[2]),x=tn(v);return n[1]==='+'?v:e(x)?x:-x}if(k==='p'){const x=tn(ev(n[1]));return e(x)?x:x/100}if(k==='f'){const g=G[n[1]];return g?g(n[2]):M}return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>e(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+v;
return od.map(r=>r+'\t'+fm(vl(r.charCodeAt(0)-64,+r.slice(1)))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
