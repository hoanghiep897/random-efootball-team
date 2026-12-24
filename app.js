function drawTeams(pool, size=5, random=Math.random){if(![1,5].includes(size)||pool.length<size) return [];const a=pool.slice();for(let i=0;i<size;i++){const j=i+Math.floor(random()*(a.length-i));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,size);}

function teamRoute(t){
 return [menus[t.menuRegion],menus[t.menuLeague],{name:t.game,sub:t.spanish||'',icon:logos[t.name]}];
}
function routeText(t){return teamRoute(t).map(p=>p.name).join(' → ');}
function routeSearch(t){return teamRoute(t).map(p=>p.name+' '+p.sub).join(' ');}
function routeView(t,compact=false){
 const root=element('div',compact?'route route-compact':'route');
 
 const steps=element('ol','route-steps');
 teamRoute(t).forEach(step=>{
  const li=element('li','route-step');const img=element('img','route-icon');img.src=step.icon;img.alt='';img.loading='lazy';img.decoding='async';const captions=element('div','route-text');captions.append(element('span','route-main',step.name));if(step.sub)captions.append(element('span','route-sub',step.sub));li.append(img,captions);steps.append(li);
 });
 root.append(steps);
 if(t.alternateMenu){
  const alt=menus[t.alternateMenu];const line=element('div','route-alternate');const img=element('img','route-icon');img.src=alt.icon;img.alt='';img.loading='lazy';line.append(img,element('span','','Cũng có trong '+alt.name));root.append(line);
 }
 return root;
}

const $=id=>document.getElementById(id);let selection=[];let count=0;const historyKey='random-football-history-v1';let usedTeams=new Set();
try{const saved=JSON.parse(localStorage.getItem(historyKey)||'null');if(saved){const valid=new Set(teams.map(t=>t.name));usedTeams=new Set((Array.isArray(saved.used)?saved.used:[]).filter(n=>valid.has(n)));count=Number.isSafeInteger(saved.count)&&saved.count>=0?saved.count:0;$('noRepeat').checked=!!saved.noRepeat;$('drawSize').value=saved.drawSize===1?'1':'5';}}catch{}
function saveHistory(){try{localStorage.setItem(historyKey,JSON.stringify({used:[...usedTeams],count,noRepeat:$('noRepeat').checked,drawSize:drawSize()}));}catch{}}
$('lead').textContent='Random 1 hoặc 5 đội trong danh sách '+teams.length+' đội từ 4,5 đến 5 sao.';$('dataSource').textContent='video eFootball '+dataInfo.version;$('dataSource').href=dataInfo.sourceUrl;
const ratingText=t=>t.rating===5?'5,0':'4,5';
const pool=()=>teams.filter(t=>($('rating').value==='all'||t.rating===Number($('rating').value))&&($('type').value==='all'||t.type===$('type').value));
const drawSize=()=>Number($("drawSize").value)===1?1:5;
const available=()=>pool().filter(t=>!$('noRepeat').checked||!usedTeams.has(t.name));
function availabilityMessage(){const total=pool().length,left=available().length,n=drawSize();if(total<n)return 'Bộ lọc này có ít hơn '+n+' đội. Hãy mở rộng bộ lọc hoặc chọn ít đội hơn.';if(left<n)return 'Còn '+left+' đội chưa xuất hiện. '+(left>0?'Chọn random 1 đội, ':'')+'Reset, tắt chế độ không lặp hoặc mở rộng bộ lọc để bốc tiếp.';return '';}
function updateAvailability(){const p=pool(),a=available();$('pool').textContent=$('noRepeat').checked?a.length+' / '+p.length:p.length;$('draw').disabled=a.length<drawSize();$('draw').textContent='⤨  Random '+drawSize()+' đội';$('historyCount').textContent='Đã xuất hiện: '+usedTeams.size+'/'+teams.length;$('listTitle').textContent='Xem danh sách '+p.length+' đội';}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function logo(t,cls){const e=element("img",cls);e.src=logos[t.name];e.alt="Logo "+t.name;e.decoding="async";return e;}
function renderResults(){const root=$('results');root.className='results'+(drawSize()===1?' single':'');root.replaceChildren();for(let i=0;i<drawSize();i++){const t=selection[i];const card=element('article','team '+(t?'revealed':'empty'));if(!t){card.textContent='?';card.setAttribute('aria-label','Chưa bốc đội');}else{card.style.animationDelay=(i*45)+'ms';card.append(logo(t,'team-logo'));card.append(element('div','type',t.region+' · '+(t.type==='club'?'CLB':'ĐTQG')));const name=element('div');name.append(element('h2','',t.name));if(t.game!==t.name)name.append(element('div','game',t.game));card.append(name);const r=element('div','rating');const s=element('span','stars','★★★★★');s.setAttribute('aria-hidden','true');const fill=element('span','','★★★★★');fill.style.width=(t.rating/5*100)+'%';s.append(fill);r.append(s,element('span','',ratingText(t)));card.append(r,routeView(t));}root.append(card);} $('copy').disabled=selection.length===0;$('capture').disabled=selection.length===0;}
function renderList(){const query=$('query').value.trim().toLocaleLowerCase('vi');const p=pool().filter(t=>(t.name+' '+t.game+' '+t.region+' '+routeSearch(t)).toLocaleLowerCase('vi').includes(query));$('tbody').replaceChildren(...p.map(t=>{const tr=element('tr');if($('noRepeat').checked&&usedTeams.has(t.name))tr.className='used-team';const nameCell=element('td','name-cell');const nameWrap=element('div','name-wrap');nameWrap.append(logo(t,'list-logo'),element('span','',t.name));if($('noRepeat').checked&&usedTeams.has(t.name))nameWrap.append(element('span','used-label','Đã bốc'));nameCell.append(nameWrap);tr.append(nameCell);tr.append(element('td','',t.game));const pathCell=element('td','path-cell');pathCell.append(routeView(t,true));tr.append(pathCell,element('td','',ratingText(t)+' ★'));return tr;}));$('searchCount').textContent=p.length+' đội';}
function filtersChanged(){selection=[];updateAvailability();renderResults();$('status').textContent=availabilityMessage();renderList();}
$('draw').addEventListener('click',()=>{const draw=drawTeams(available(),drawSize());if(draw.length!==drawSize()){$('status').textContent=availabilityMessage();return;}selection=draw;count++;selection.forEach(t=>usedTeams.add(t.name));saveHistory();renderResults();updateAvailability();renderList();const info=availabilityMessage();$('status').textContent='Lượt '+count+' · '+drawSize()+' đội'+(drawSize()===5?' khác nhau':'')+(info?' · '+info:'');});
$('noRepeat').addEventListener('change',()=>{saveHistory();updateAvailability();renderList();$('status').textContent=availabilityMessage()||($('noRepeat').checked?'Đã bật chế độ không lặp đội.':'Đã tắt chế độ không lặp đội.');});
$('resetHistory').addEventListener('click',()=>{usedTeams.clear();count=0;selection=[];saveHistory();updateAvailability();renderResults();renderList();$('status').textContent=availabilityMessage()||'Đã reset. Tất cả đội lại có thể được random.';});
$('copy').addEventListener('click',async()=>{if(!selection.length)return;const text=selection.map(t=>t.name+' ('+ratingText(t)+' sao)\n'+routeText(t)).join('\n');try{await navigator.clipboard.writeText(text);$('status').textContent='Đã sao chép '+selection.length+' đội.';}catch{$('status').textContent='Không thể sao chép tự động.';}});

let shareBlob=null, shareUrl=null, captureBusy=false;
function loadPicture(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;});}
function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function fillRounded(ctx,x,y,w,h,r,fill,stroke){rounded(ctx,x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
function fitText(ctx,text,x,y,maxWidth,size,weight,color){ctx.fillStyle=color;const font=weight>=650?'bold':'normal';ctx.font=font+' '+size+'px RFShare, Arial, sans-serif';while(ctx.measureText(text).width>maxWidth&&size>16){size-=1;ctx.font=font+' '+size+'px RFShare, Arial, sans-serif';}ctx.fillText(text,x,y);}
function drawImageBox(ctx,img,x,y,w,h,r){fillRounded(ctx,x,y,w,h,r,'#08082b');ctx.save();rounded(ctx,x,y,w,h,r);ctx.clip();const scale=Math.min(w/img.width,h/img.height),iw=img.width*scale,ih=img.height*scale;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);ctx.restore();}
async function createResultImage(selected,round){
 const W=1080, rowH=178, gap=16, top=170, bottom=80,H=top+selected.length*rowH+(selected.length-1)*gap+bottom;
 if(document.fonts){try{await Promise.all([document.fonts.load('400 30px RFShare'),document.fonts.load('700 40px RFShare')]);}catch{}}
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas không khả dụng');
 const pictureMap=new Map();const sources=new Set(selected.flatMap(t=>[logos[t.name],...teamRoute(t).slice(0,2).map(m=>m.icon)]));
 await Promise.all([...sources].map(async src=>pictureMap.set(src,await loadPicture(src))));
 const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#263e30');bg.addColorStop(.45,'#101c17');bg.addColorStop(1,'#0b1513');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 fillRounded(ctx,48,42,74,74,20,'#d6fb57');ctx.fillStyle='#162117';ctx.beginPath();ctx.arc(85,79,19,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#d6fb57';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(66,79);ctx.lineTo(104,79);ctx.moveTo(85,60);ctx.lineTo(85,98);ctx.stroke();
 fitText(ctx,'RANDOM FOOTBALL',145,78,880,52,850,'#f7faee');
 fitText(ctx,selected.length+' đội được chọn  ·  Lượt '+round,145,118,880,30,600,'#b6c8bd');
 selected.forEach((t,i)=>{
  const y=top+i*(rowH+gap);fillRounded(ctx,48,y,984,rowH,22,'#1b2b25','#3b5548');
  drawImageBox(ctx,pictureMap.get(logos[t.name]),70,y+24,130,130,14);
  const rating=t.rating===5?'5,0':'4,5';
  fillRounded(ctx,856,y+23,150,54,12,'#d6fb57');
  fitText(ctx,rating+' ★',878,y+60,120,30,850,'#162117');
  fitText(ctx,t.name,222,y+53,615,39,800,'#f7faee');
  const sub=t.game!==t.name?t.game:t.type==='club'?'Câu lạc bộ':'Đội tuyển quốc gia';
  fitText(ctx,sub,222,y+89,776,26,500,'#b9cbbf');
  const route=teamRoute(t);
  drawImageBox(ctx,pictureMap.get(route[0].icon),222,y+110,35,35,6);
  drawImageBox(ctx,pictureMap.get(route[1].icon),267,y+110,35,35,6);
  fitText(ctx,route[0].name+' → '+route[1].name,314,y+137,680,25,600,'#c7dbcc');
 });
 fitText(ctx,'random-football-six.vercel.app',48,H-27,984,24,600,'#a6bcaa');
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Không tạo được ảnh')),'image/png'));
}
function clearShare(){if(shareUrl)URL.revokeObjectURL(shareUrl);shareUrl=null;shareBlob=null;$('sharePreview').removeAttribute('src');$('downloadImage').removeAttribute('href');$('nativeShare').hidden=true;}
$('capture').addEventListener('click',async()=>{
 if(!selection.length||captureBusy)return;captureBusy=true;$('capture').disabled=true;
 const chosen=selection.slice(),round=count;
 try{
  clearShare();$('shareHint').textContent='Đang tạo ảnh…';
  if(typeof $('shareDialog').showModal==='function')$('shareDialog').showModal();else $('shareDialog').setAttribute('open','');
  shareBlob=await createResultImage(chosen,round);
  shareUrl=URL.createObjectURL(shareBlob);$('sharePreview').src=shareUrl;$('downloadImage').href=shareUrl;$('downloadImage').download='random-football-luot-'+round+'.png';
  let canShare=false;try{canShare=typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files:[new File([shareBlob],'random-football.png',{type:'image/png'})]});}catch{}
  $('nativeShare').hidden=!canShare;
  $('shareHint').textContent=canShare?'Chia sẻ trực tiếp vào nhóm hoặc tải ảnh PNG.':'Tải ảnh PNG hoặc nhấn giữ ảnh để lưu trên điện thoại.';
 }catch(e){$('shareHint').textContent='Không thể tạo ảnh. Hãy thử lại.';}
 finally{captureBusy=false;$('capture').disabled=!selection.length;}
});
$('nativeShare').addEventListener('click',async()=>{
 if(!shareBlob)return;
 try{await navigator.share({files:[new File([shareBlob],$('downloadImage').download,{type:'image/png'})],title:'Random Football'});}
 catch(e){if(e.name!=='AbortError')$('shareHint').textContent='Không chia sẻ được. Bạn có thể tải ảnh PNG rồi gửi lên nhóm.';}
});
$('closeShare').addEventListener('click',()=>{if(typeof $('shareDialog').close==='function')$('shareDialog').close();else $('shareDialog').removeAttribute('open');});
$('shareDialog').addEventListener('click',e=>{if(e.target===$('shareDialog')&&typeof $('shareDialog').close==='function')$('shareDialog').close();});

$('drawSize').addEventListener('change',()=>{saveHistory();filtersChanged();});$('rating').addEventListener('change',filtersChanged);$('type').addEventListener('change',filtersChanged);$('query').addEventListener('input',renderList);filtersChanged();
