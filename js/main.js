const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const tinh=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- hành lang: mỗi cổng là bản co 0,75 của cổng ngoài nó, cùng một điểm bất động ---- */
const Q=.75,cong=$('#cong'),hl=$('#hanh-lang'),dau=$('#dau');
let lop=[],N=0,S=1,p=0,troi=0,cx=0,cy=0,tx=0,ty=0;
function dung(){
  const w=innerWidth,h=innerHeight;S=Math.max(w/(.33*1536),h*1.09/(.69*1024))*1.04;
  const n=Math.ceil(Math.log(S*1536/90)/Math.log(1/Q));
  if(n!==N){cong.replaceChildren();N=n;lop=Array.from({length:N},()=>{const i=new Image();i.src='assets/img/cong.webp';i.alt='';i._z=-1;return cong.appendChild(i)})}
  ve()}
function ve(){
  lop.forEach((i,j)=>{const k=((j-p)%N+N)%N,s=S*Q**k,z=100-Math.floor(k);
    if(z!==i._z)i.style.zIndex=i._z=z;
    const d=Math.min(1,s)*.6;i.style.opacity=k>N-1?N-k:1;
    i.style.transform=`translate3d(${cx*d}px,${cy*d}px,0) scale(${s})`})}
let truoc=0,ban=0;
function nhip(t){
  const dt=Math.min(50,t-truoc||16);truoc=t;
  const y=scrollY,oDau=y<innerHeight&&!document.hidden&&!$('dialog[open]');
  if(oDau&&!tinh)troi+=dt*.000055;
  const dich=troi+(tinh?0:y/innerHeight*1.15);
  cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;p+=(dich-p)*.14;
  if(Math.abs(dich-p)>1e-5||Math.abs(tx-cx)>.05||Math.abs(ty-cy)>.05)ve();
  if(oDau||Math.abs(dich-p)>.0008)requestAnimationFrame(nhip);else ban=0}
const chay=()=>{if(!ban){ban=1;truoc=0;requestAnimationFrame(nhip)}};
const toi=()=>{hl.style.setProperty('--toi',Math.min(1,Math.max(0,scrollY/innerHeight-.1)*1.3).toFixed(3))};
addEventListener('scroll',()=>{toi();chay();$('#nav').classList.toggle('co-nen',scrollY>innerHeight*.7)},{passive:true});
addEventListener('resize',dung);document.addEventListener('visibilitychange',chay);
dau.addEventListener('pointermove',e=>{if(tinh||e.pointerType==='touch')return;tx=(e.clientX/innerWidth-.5)*-26;ty=(e.clientY/innerHeight-.5)*-14});
dung();toi();chay();

/* ---- bướm bay theo dãy x(n+1) = (x(n) + c)/2 ---- */
const buom=$('#buom'),xoay=$('.xoay',buom),duong=$('#duong');let luot=0,bx=0,by=0;
const datBuom=(x,y,g=0)=>{bx=x;by=y;buom.style.transform=`translate(${x}px,${y}px)`;xoay.style.transform=`rotate(${g}deg)`};
const tam=()=>[dau.clientWidth/2,innerHeight*.46];
function dau_vet(n,x,y,X,Y){
  const i=document.createElement('i');i.style.left=x+'px';i.style.top=y+'px';duong.append(i);
  if(n<4){const s=document.createElement('span');s.innerHTML=`x<sub>${n}</sub>`;s.style.left=x+'px';s.style.top=y+'px';duong.append(s)}
  if(X!==undefined){const b=document.createElement('b');b.style.left=X+'px';b.style.top=Y+'px';b.style.width=Math.hypot(x-X,y-Y)+'px';b.style.transform=`rotate(${Math.atan2(y-Y,x-X)}rad)`;duong.append(b)}}
function bay(x,y,ms){return new Promise(r=>{
  const g=Math.atan2(y-by,x-bx)*57.3+90,a=buom.animate([{transform:`translate(${bx}px,${by}px)`},{transform:`translate(${(bx+x)/2+(y-by)*.14}px,${(by+y)/2-(x-bx)*.14}px)`},{transform:`translate(${x}px,${y}px)`}],{duration:ms,easing:'ease-in-out'});
  xoay.style.transition='transform .3s';datBuom(x,y,g);a.onfinish=a.oncancel=r})}
async function lap(x,y){
  const L=++luot,[a,b]=tam();duong.replaceChildren();buom.classList.remove('dau');
  if(tinh)datBuom(x,y);else await bay(x,y,Math.min(1100,260+Math.hypot(x-bx,y-by)*1.1));
  if(L!==luot)return;dau_vet(0,x,y);
  for(let n=1;n<8;n++){const X=x,Y=y;x=(x+a)/2;y=(y+b)/2;
    if(tinh)datBuom(x,y);else await bay(x,y,640-n*42);
    if(L!==luot)return;dau_vet(n,x,y,X,Y)}
  xoay.style.transform='rotate(0deg)';buom.classList.add('dau')}
dau.addEventListener('click',e=>{if(e.target.closest('button'))return;const r=dau.getBoundingClientRect();lap(e.clientX-r.left,e.clientY-r.top)});
$('#tha').addEventListener('click',()=>{const t=Math.random()<.5;lap(dau.clientWidth*(t?.05+Math.random()*.2:.75+Math.random()*.2),innerHeight*(.14+Math.random()*.36))});
datBuom(-80,innerHeight*.2);setTimeout(()=>{if(!luot&&scrollY<innerHeight*.5)lap(dau.clientWidth*.16,innerHeight*.24)},700);

/* ---- V1 / V2 ---- */
$$('[data-v]').forEach(b=>b.onclick=()=>{$('.khung-so').classList.toggle('xem1',b.dataset.v==='1');$$('[data-v]').forEach(o=>o.setAttribute('aria-pressed',o===b))});

/* ---- video ---- */
const phim=$('#phim'),CH=$$('.chuong button');
CH.forEach(b=>b.onclick=()=>{const t=+b.dataset.t,di=()=>{phim.currentTime=t;phim.play().catch(()=>{})};if(phim.readyState)di();else{phim.addEventListener('loadedmetadata',di,{once:true});phim.preload='metadata';phim.load()}
  if(phim.getBoundingClientRect().top<0)phim.scrollIntoView({block:'center'})});
phim.addEventListener('timeupdate',()=>{let k=-1;CH.forEach((b,i)=>{if(phim.currentTime>=+b.dataset.t-.3)k=i});CH.forEach((b,i)=>b.classList.toggle('dang',i===k))});

/* ---- đọc báo cáo ---- */
const BC=[0,[6,'Bài 1. Thao tác với tệp và thư mục',1981],[11,'Bài 2. Tìm kiếm và đánh giá thông tin học thuật',1812],[25,'Bài 3. Viết prompt hiệu quả trong học tập',1812],[8,'Bài 4. Sử dụng công cụ cộng tác trực tuyến',1980],[14,'Bài 5. Sáng tạo nội dung số với AI',1812],[7,'Bài 6. Sử dụng AI có trách nhiệm',1980]];
const doc=$('#doc'),kh=$('.trang',doc),CO=[.6,.8,1,1.25,1.5,2],zb=$$('[data-co]',doc);let m=2,cho=0;
const dem=()=>{cho=0;const g=kh.getBoundingClientRect(),y=g.top+g.height*.4,T=[...kh.children];let n=1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<=y)n=i+1});$('.thanh b',doc).textContent=kh.scrollTop+kh.clientHeight>=kh.scrollHeight-4?T.length:n};
kh.addEventListener('scroll',()=>{cho||(cho=requestAnimationFrame(dem))},{passive:true});
const phong=c=>{const cu=CO[m];m=Math.max(0,Math.min(CO.length-1,c));const y=kh.scrollTop+kh.clientHeight/2;kh.style.setProperty('--co',CO[m]);kh.scrollTop=y*CO[m]/cu-kh.clientHeight/2;kh.scrollLeft=(kh.scrollWidth-kh.clientWidth)/2;zb[0].disabled=!m;zb[1].disabled=m===CO.length-1};
zb.forEach(b=>b.onclick=()=>phong(m+ +b.dataset.co));
function mo(k){const[n,t,h]=BC[k];$('h2',doc).textContent=t;$('.thanh span',doc).textContent=n;$('.nut-thanh a',doc).href=`assets/pdf/bai-${k}.pdf`;
  kh.replaceChildren(...Array.from({length:n},(_,i)=>{const e=new Image(1400,h);e.loading=i<2?'eager':'lazy';e.alt=`${t}, trang ${i+1}`;e.src=`assets/trang/b${k}-${i+1}.webp`;return e}));
  phim.pause();doc.showModal();document.documentElement.style.overflow='hidden';phong(2);kh.scrollTop=0;kh.focus({preventScroll:true});dem()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');b&&mo(+b.dataset.doc)});
doc.addEventListener('click',e=>{if(e.target===doc||e.target.closest('[data-dong]'))doc.close()});
doc.addEventListener('close',()=>{document.documentElement.style.overflow='';kh.replaceChildren();chay()});

/* ---- mục đang xem ---- */
const NA=$$('#nav nav a'),PH=NA.map(a=>$(a.hash)),oN=()=>{let k=-1;PH.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});NA.forEach((a,i)=>a.classList.toggle('dang',i===k))};
let oc=0;addEventListener('scroll',()=>{oc||(oc=requestAnimationFrame(()=>{oc=0;oN()}))},{passive:true});oN();
