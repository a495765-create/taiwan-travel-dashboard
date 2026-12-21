const SPOTS=[
{id:'taipei101',name:'台北101',city:'台北市',region:'北部',category:'城市地標',seasons:['全年','秋','冬'],rating:4.8,popularity:98,cost:600,stay:3,hook:'登上世界級地標，把台北天際線一次收藏。',desc:'觀景台、精品購物與信義商圈串成最具代表性的台北一日遊。',tags:['夜景','購物','地標'],img:'https://i.pinimg.com/originals/7f/4e/06/7f4e062030e45fbf68388771fd42e7e9.png',source:'https://www.pinterest.com/'},
{id:'jiufen',name:'九份老街',city:'新北市瑞芳區',region:'北部',category:'老街文化',seasons:['秋','冬','全年'],rating:4.7,popularity:95,cost:500,stay:4,hook:'紅燈籠、石階與山海景，台灣最迷人的懷舊小鎮。',desc:'芋圓、茶樓與蜿蜒巷弄，傍晚燈火亮起時最有電影感。',tags:['美食','茶樓','夜景'],img:'https://outoftownblog.com/wp-content/uploads/2017/01/Jiufen-Old-Street-700x520.jpg',source:'https://outoftownblog.com/ultimate-list-of-the-best-hotels-in-taipei-taiwan/'},
{id:'yangmingshan',name:'陽明山擎天崗',city:'台北市士林區',region:'北部',category:'自然生態',seasons:['春','秋'],rating:4.6,popularity:82,cost:100,stay:3,hook:'不用遠行，就能走進雲霧草原與火山地景。',desc:'平緩步道、芒草與開闊草原，適合親子與輕健行。',tags:['健行','草原','親子'],img:'https://www.taiwanobsessed.com/wp-content/uploads/2023/11/qingtiangang-grassland-trail.jpg',source:'https://www.taiwanobsessed.com/qingtiangang-grassland-taipei/'},
{id:'sunmoon',name:'日月潭',city:'南投縣魚池鄉',region:'中部',category:'湖光山色',seasons:['全年','秋'],rating:4.9,popularity:97,cost:800,stay:6,hook:'環湖騎行、搭船與纜車，台灣湖景的經典代表。',desc:'清晨薄霧、向山遊客中心與伊達邵商圈，一天也玩不完。',tags:['環湖','纜車','單車'],img:'https://www.taiwantourism.org/th/wp-content/uploads/2021/01/Sun-Moon-Lake-National-Scenic-Area-Xiangshang-Visitor-Center-5.jpeg',source:'https://www.taiwantourism.org/th/tag/sunmoonlake'},
{id:'gaomei',name:'高美濕地',city:'台中市清水區',region:'中部',category:'自然生態',seasons:['春','夏','秋'],rating:4.6,popularity:86,cost:100,stay:2.5,hook:'木棧道走進夕陽與潮間帶，拍下台中最浪漫的一刻。',desc:'招潮蟹、水鳥與風車同框，傍晚是最佳造訪時間。',tags:['夕陽','生態','攝影'],img:'https://www.taipeitravelgeek.com/media/2026/11/Gaomei-Wetlands-Sunset-1024x745.jpg',source:'https://www.taipeitravelgeek.com/taipei-to-taichung'},
{id:'alishan',name:'阿里山',city:'嘉義縣阿里山鄉',region:'中部',category:'湖光山色',seasons:['春','秋','冬'],rating:4.8,popularity:93,cost:1200,stay:8,hook:'小火車、日出、雲海與神木，一生必訪的高山之旅。',desc:'森林鐵路與祝山日出是經典組合，櫻花季更是一位難求。',tags:['日出','小火車','森林'],img:'https://cdn.getyourguide.com/img/tour/44f355d07d38b837695c6c562a66bfff9c2052029f5c8d62ac773c56ab397310.jpg/148.jpg',source:'https://www.getyourguide.com/'},
{id:'anping',name:'安平古堡',city:'台南市安平區',region:'南部',category:'老街文化',seasons:['全年','冬'],rating:4.5,popularity:84,cost:200,stay:3,hook:'走進台灣歷史起點，再用安平小吃完成府城之旅。',desc:'古堡、老街、樹屋與蝦捲，歷史與美食一次滿足。',tags:['歷史','美食','老街'],img:'https://cdn.realisticasia.com/photos/Taiwan/tainan/Anping.jpg',source:'https://realisticasia.com/cities/330-taiwan'},
{id:'pier2',name:'高雄駁二藝術特區',city:'高雄市鹽埕區',region:'南部',category:'城市地標',seasons:['全年','冬'],rating:4.6,popularity:88,cost:300,stay:4,hook:'港邊倉庫變身藝術聚落，輕軌沿線最好拍。',desc:'展覽、市集、大港橋與哈瑪星，展現港都的新面貌。',tags:['藝術','港灣','市集'],img:'https://www.laughtraveleat.com/wp-content/uploads/2025/12/The-pier-2-yanchengpu-Kaoshiung-Taiwan-_-laugh-travel-eat-1.jpg',source:'https://www.laughtraveleat.com/yancheng-kaoshiung-taiwan/'},
{id:'kenting',name:'墾丁國家公園',city:'屏東縣恆春鎮',region:'南部',category:'海島海岸',seasons:['春','夏','秋'],rating:4.7,popularity:94,cost:1000,stay:8,hook:'台灣最南端的藍天、白沙與熱帶海岸。',desc:'南灣、白沙灣、鵝鑾鼻燈塔與恆春古城，適合三天兩夜。',tags:['海灘','浮潛','燈塔'],img:'https://www.bestemmingonbekend.nl/wp-content/uploads/2026/06/taiwan-kenting-uitgelicht-585x390.jpg',source:'https://www.bestemmingonbekend.nl/taroko-national-park/'},
{id:'taroko',name:'太魯閣峽谷',city:'花蓮縣秀林鄉',region:'東部',category:'自然生態',seasons:['春','秋','冬'],rating:4.9,popularity:96,cost:600,stay:6,hook:'大理石峽谷與碧綠溪流，世界級的自然奇景。',desc:'砂卡礑、燕子口與長春祠，出發前務必確認步道開放狀況。',tags:['峽谷','步道','地質'],img:'https://www.bestemmingonbekend.nl/wp-content/uploads/2026/06/taiwan-taroko-uitgelicht-1170x728.jpg.webp',source:'https://www.bestemmingonbekend.nl/taroko-national-park/'},
{id:'qixingtan',name:'七星潭',city:'花蓮縣新城鄉',region:'東部',category:'海島海岸',seasons:['春','夏','秋'],rating:4.6,popularity:85,cost:100,stay:2,hook:'聽太平洋的浪聲，看清水斷崖方向的海岸線。',desc:'礫石海灣、日出與單車道，是花蓮最療癒的停留點。',tags:['海灣','日出','單車'],img:'https://www.taipeitravelgeek.com/sized/media/2026/12/Qixingtan-Beach-Hualien-800w.webp',source:'https://www.taipeitravelgeek.com/taipei-to-taroko-gorge'},
{id:'penghu',name:'澎湖雙心石滬',city:'澎湖縣七美鄉',region:'離島',category:'海島海岸',seasons:['春','夏'],rating:4.8,popularity:90,cost:1800,stay:5,hook:'從高處看見雙心落在碧海裡，離島浪漫的象徵。',desc:'結合七美環島、浮潛與花火季，建議安排三天兩夜。',tags:['離島','浮潛','地標'],img:'https://image.kkday.com/v2/image/get/w_1200%2Ch_630%2Cc_fit/s1.kkday.com/product_123966/20211109031731_p5Zt3/jpg',source:'https://www.kkday.com/'}
];
const REGIONS=['北部','中部','南部','東部','離島'];
const CATEGORIES=[...new Set(SPOTS.map(s=>s.category))];
const $=id=>document.getElementById(id);
const money=n=>'NT$ '+Math.round(n).toLocaleString('zh-TW');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._timer);t._timer=setTimeout(()=>t.classList.remove('show'),2800)}
async function hashPassword(pw){if(crypto?.subtle){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('formosa-go:'+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}let h=0;for(const c of pw)h=(h*31+c.charCodeAt(0))>>>0;return 'fallback-'+h}

/* ---------- Filters & dashboard ---------- */
function fillSelect(id,values){const el=$(id);values.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;el.appendChild(o)})}
fillSelect('fRegion',REGIONS);fillSelect('fCategory',CATEGORIES);fillSelect('uRegion',[...REGIONS,'海外']);
function filteredSpots(){
  const kw=$('fKeyword').value.trim().toLowerCase(),region=$('fRegion').value,cat=$('fCategory').value,season=$('fSeason').value,budget=+$('fBudget').value;
  let list=SPOTS.filter(s=>(!region||s.region===region)&&(!cat||s.category===cat)&&(!season||s.seasons.includes(season)||s.seasons.includes('全年'))&&s.cost<=budget&&(!kw||(s.name+s.city+s.region+s.category+s.tags.join('')).toLowerCase().includes(kw)));
  const sort=$('fSort').value;
  list.sort((a,b)=>sort==='rating'?b.rating-a.rating:sort==='costAsc'?a.cost-b.cost:sort==='costDesc'?b.cost-a.cost:sort==='stay'?b.stay-a.stay:b.popularity-a.popularity);
  return list;
}
function avg(list,key){return list.length?list.reduce((a,s)=>a+s[key],0)/list.length:0}
function drawBars(canvas,labels,values,color='#087f6f',format=v=>v){
  const dpr=devicePixelRatio||1,w=canvas.clientWidth||560,h=240;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.height=h+'px';
  const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);
  const max=Math.max(...values,1),pad=42,bw=(w-pad*2)/Math.max(labels.length,1);
  ctx.strokeStyle='#dfe7e2';ctx.fillStyle='#657a76';ctx.font='12px sans-serif';
  for(let i=0;i<=4;i++){const y=24+(h-70)*i/4;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-14,y);ctx.stroke();ctx.fillText(format(max*(1-i/4)),4,y+4)}
  labels.forEach((label,i)=>{const bh=(h-70)*values[i]/max,x=pad+i*bw+bw*.18,y=h-46-bh;ctx.fillStyle=i%2?'#ffb703':color;ctx.beginPath();ctx.roundRect(x,y,bw*.64,bh,7);ctx.fill();ctx.fillStyle='#12312e';ctx.textAlign='center';ctx.font='bold 13px sans-serif';ctx.fillText(format(values[i]),x+bw*.32,y-7);ctx.font='13px sans-serif';ctx.fillText(label,x+bw*.32,h-20);ctx.textAlign='left'});
}
function drawScatter(list){
  const canvas=$('scatterChart'),dpr=devicePixelRatio||1,w=canvas.clientWidth||560,h=240;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.height=h+'px';
  const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);
  const padL=46,padB=38,padT=18,padR=18,maxCost=Math.max(2000,...list.map(s=>s.cost));
  ctx.strokeStyle='#dfe7e2';ctx.fillStyle='#657a76';ctx.font='12px sans-serif';
  for(let i=0;i<=4;i++){const y=padT+(h-padT-padB)*i/4;ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(w-padR,y);ctx.stroke();ctx.fillText((5-i*.25).toFixed(2),8,y+4)}
  for(let i=0;i<=4;i++){const x=padL+(w-padL-padR)*i/4;ctx.fillText(Math.round(maxCost*i/4),x-12,h-14)}
  ctx.fillText('預算 NT$',w-76,h-14);
  list.forEach(s=>{const x=padL+(w-padL-padR)*s.cost/maxCost,y=padT+(h-padT-padB)*(5-s.rating)/1,r=6+s.popularity/14;ctx.fillStyle='rgba(255,107,74,.72)';ctx.strokeStyle='#c74324';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#12312e';ctx.font='11px sans-serif';ctx.fillText(s.name,x+r+3,y+4)});
  $('scatterNote').textContent=list.length?`目前顯示 ${list.length} 個景點；泡泡越大代表熱門度越高。`:'目前篩選下沒有景點。';
}
function barList(el,rows){
  const max=Math.max(...rows.map(r=>r.value),1);
  el.innerHTML=rows.map(r=>`<div class="bar-row"><span>${esc(r.label)}</span><div class="bar-track"><div class="bar-fill" style="width:${r.value/max*100}%"></div></div><strong>${esc(r.display??r.value)}</strong></div>`).join('')||'<p class="hint">無資料</p>';
}
function renderDashboard(){
  const list=filteredSpots();
  $('budgetOut').textContent=money(+$('fBudget').value);
  $('kCount').textContent=list.length;$('kCountSub').textContent=`共 ${SPOTS.length} 個精選景點`;
  $('kRating').textContent=list.length?avg(list,'rating').toFixed(2):'–';
  $('kCost').textContent=list.length?money(avg(list,'cost')):'–';
  $('kStay').textContent=list.length?list.reduce((a,s)=>a+s.stay,0).toFixed(1)+' 小時':'–';
  const metric=$('metricSelect').value;
  const values=REGIONS.map(r=>{const rows=list.filter(s=>s.region===r);return metric==='count'?rows.length:+avg(rows,metric).toFixed(metric==='cost'?0:1)});
  drawBars($('regionChart'),REGIONS,values,'#087f6f',v=>metric==='cost'?Math.round(v):(+v).toFixed(metric==='count'?0:1));
  drawScatter(list);
  $('matrix').innerHTML=`<table class="matrix"><thead><tr><th>地區＼類型</th>${CATEGORIES.map(c=>`<th>${c}</th>`).join('')}<th>合計</th></tr></thead><tbody>${REGIONS.map(r=>{const cells=CATEGORIES.map(c=>SPOTS.filter(s=>s.region===r&&s.category===c).length);return `<tr><th>${r}</th>${cells.map((n,i)=>n?`<td><button data-region="${r}" data-category="${CATEGORIES[i]}" title="篩選 ${r} × ${CATEGORIES[i]}">${n}</button></td>`:'<td class="zero">0</td>').join('')}<td><strong>${cells.reduce((a,b)=>a+b,0)}</strong></td></tr>`}).join('')}</tbody></table>`;
  document.querySelectorAll('#matrix button').forEach(b=>b.onclick=()=>{$('fRegion').value=b.dataset.region;$('fCategory').value=b.dataset.category;renderAll();document.querySelector('#spots').scrollIntoView({behavior:'smooth'})});
  barList($('categoryBars'),CATEGORIES.map(c=>({label:c,value:list.filter(s=>s.category===c).length,display:list.filter(s=>s.category===c).length+' 個'})));
  barList($('seasonBars'),['春','夏','秋','冬','全年'].map(season=>({label:season,value:list.filter(s=>s.seasons.includes(season)).length,display:list.filter(s=>s.seasons.includes(season)).length+' 個'})));
  $('spotsSummary').textContent=`目前交叉篩選出 ${list.length} 個景點，可直接加入行程。`;
  $('spotGrid').innerHTML=list.length?list.map(s=>`<article class="spot"><img loading="lazy" src="${s.img}" alt="${esc(s.name)}真實照片"><div class="spot-body"><div class="meta"><span class="badge">${s.region}</span><span class="badge">${s.category}</span><span class="badge">${s.seasons.join('／')}</span></div><h3>${esc(s.name)}</h3><strong>${esc(s.hook)}</strong><p>${esc(s.desc)}</p><p>${esc(s.city)} · ${s.tags.map(t=>'#'+esc(t)).join(' ')}</p><div class="spot-facts"><div><strong>★ ${s.rating}</strong><span>評分</span></div><div><strong>${s.popularity}</strong><span>熱門度</span></div><div><strong>${money(s.cost)}</strong><span>預估預算</span></div><div><strong>${s.stay}h</strong><span>建議停留</span></div></div><div class="spot-actions"><button class="btn primary" data-add="${s.id}">${plan.items.some(i=>i.id===s.id)?'已在行程中':'＋ 加入行程'}</button><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(s.name+' '+s.city)}">地圖</a></div><a class="source" target="_blank" rel="noopener" href="${s.source}">真實照片來源頁面</a></div></article>`).join(''):'<div class="empty">沒有符合條件的景點，請放寬篩選。</div>';
  document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addSpot(b.dataset.add));
}

/* ---------- Planner & online sharing ---------- */
let plan={title:'我的台灣小旅行',date:'',days:2,people:2,items:[]};
try{plan={...plan,...JSON.parse(localStorage.getItem('formosa_current_plan')||'{}')}}catch{}
function syncPlanInputs(){$('planTitle').value=plan.title;$('planDate').value=plan.date||'';$('planDays').value=String(plan.days);$('planPeople').value=plan.people}
function readPlanInputs(){plan.title=$('planTitle').value.trim()||'我的台灣小旅行';plan.date=$('planDate').value;plan.days=+$('planDays').value;plan.people=Math.max(1,+$('planPeople').value||1);plan.items.forEach(i=>i.day=Math.min(i.day,plan.days));localStorage.setItem('formosa_current_plan',JSON.stringify(plan))}
function addSpot(id){if(plan.items.some(i=>i.id===id)){toast('這個景點已經在行程中');document.querySelector('#planner').scrollIntoView({behavior:'smooth'});return}const counts=Array.from({length:plan.days},(_,d)=>plan.items.filter(i=>i.day===d+1).length);const day=counts.indexOf(Math.min(...counts))+1;plan.items.push({id,day});readPlanInputs();renderAll();toast('已加入行程，可在下方調整天數與順序')}
function spotById(id){return SPOTS.find(s=>s.id===id)}
function renderPlanner(){
  syncPlanInputs();
  const chosen=plan.items.map(i=>spotById(i.id)).filter(Boolean);
  const totalCost=chosen.reduce((a,s)=>a+s.cost,0)*plan.people,totalStay=chosen.reduce((a,s)=>a+s.stay,0);
  $('kPlan').textContent=chosen.length;$('kPlanSub').textContent=chosen.length?`${plan.days} 天 · ${plan.people} 人 · ${money(totalCost)}`:'尚未加入景點';
  $('planSummary').innerHTML=`<strong>${esc(plan.title)}</strong><br>${plan.date?esc(plan.date)+' 出發 · ':''}${plan.days} 天 · ${plan.people} 人<br>景點 ${chosen.length} 個 · 停留約 ${totalStay.toFixed(1)} 小時<br>門票／體驗預估總計 <strong>${money(totalCost)}</strong><br><small>不含交通、住宿與餐飲。</small>`;
  $('itinerary').innerHTML=Array.from({length:plan.days},(_,idx)=>{
    const day=idx+1,items=plan.items.map((item,index)=>({...item,index})).filter(i=>i.day===day);
    const dateText=plan.date?new Date(plan.date+'T00:00:00').toLocaleDateString('zh-TW',{month:'long',day:'numeric',weekday:'short'}):'';
    const dayDate=plan.date?new Date(new Date(plan.date+'T00:00:00').getTime()+idx*864e5).toLocaleDateString('zh-TW',{month:'long',day:'numeric',weekday:'short'}):'';
    return `<article class="day"><div class="day-head"><h3>Day ${day}</h3><span>${dayDate||dateText} ${items.length?`· ${items.reduce((a,i)=>a+spotById(i.id).stay,0).toFixed(1)} 小時`:''}</span></div><div class="timeline">${items.length?items.map((item,pos)=>{const s=spotById(item.id);return `<div class="stop"><img src="${s.img}" alt="${esc(s.name)}"><div><h4>${String(9+pos*3).padStart(2,'0')}:00　${esc(s.name)}</h4><p>${esc(s.city)} · ${s.region} · ${s.category} · 停留 ${s.stay} 小時 · ${money(s.cost)}/人</p><p>${esc(s.hook)}</p></div><div class="stop-actions"><button class="icon-btn" data-move="${item.index}|-1">↑</button><button class="icon-btn" data-move="${item.index}|1">↓</button><select data-day="${item.index}" aria-label="移到第幾天">${Array.from({length:plan.days},(_,d)=>`<option value="${d+1}" ${d+1===day?'selected':''}>Day ${d+1}</option>`).join('')}</select><button class="icon-btn" data-remove="${item.index}">移除</button></div></div>`}).join(''):'<div class="empty">這一天還沒有景點，從上方景點卡按「加入行程」。</div>'}</div></article>`;
  }).join('');
  document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{plan.items.splice(+b.dataset.remove,1);readPlanInputs();renderAll()});
  document.querySelectorAll('[data-day]').forEach(sel=>sel.onchange=()=>{plan.items[+sel.dataset.day].day=+sel.value;readPlanInputs();renderAll()});
  document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{const [i,dir]=b.dataset.move.split('|').map(Number);const sameDay=plan.items.map((x,idx)=>({...x,idx})).filter(x=>x.day===plan.items[i].day);const pos=sameDay.findIndex(x=>x.idx===i),target=sameDay[pos+dir];if(!target)return;[plan.items[i],plan.items[target.idx]]=[plan.items[target.idx],plan.items[i]];readPlanInputs();renderAll()});
  renderSavedPlans();
}
function encodePlan(){const payload={t:plan.title,d:plan.date,n:plan.days,p:plan.people,i:plan.items.map(x=>[x.id,x.day])};return btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
function decodePlan(code){const json=decodeURIComponent(escape(atob(code.replaceAll('-','+').replaceAll('_','/'))));const p=JSON.parse(json);return{title:p.t||'分享行程',date:p.d||'',days:Math.min(5,Math.max(1,p.n||1)),people:p.p||1,items:(p.i||[]).filter(x=>spotById(x[0])).map(x=>({id:x[0],day:Math.min(p.n||1,Math.max(1,x[1]||1))}))}}
function loadSharedFromUrl(){
  const code=new URLSearchParams(location.search).get('plan')||new URLSearchParams(location.hash.replace(/^#\??/,'')).get('plan');
  if(!code)return;
  try{plan=decodePlan(code);localStorage.setItem('formosa_current_plan',JSON.stringify(plan));$('sharedBanner').hidden=false;setTimeout(()=>document.querySelector('#planner').scrollIntoView(),100)}catch{toast('分享連結格式無法讀取')}
}
$('shareBtn').onclick=async()=>{readPlanInputs();if(!plan.items.length){toast('請先加入至少一個景點');return}const url=`${location.origin}${location.pathname}?plan=${encodePlan()}#planner`;$('shareUrl').value=url;$('openShare').href=url;$('shareBox').hidden=false;history.replaceState(null,'',url);try{await navigator.clipboard.writeText(url);toast('分享連結已複製，朋友打開即可在線上查看行程')}catch{toast('分享連結已產生，請手動複製')}};
function savedPlans(){try{return JSON.parse(localStorage.getItem('formosa_saved_plans')||'[]')}catch{return[]}}
function renderSavedPlans(){const list=savedPlans();$('savedPlans').innerHTML=list.length?list.map((p,i)=>`<div class="saved-item"><span><strong>${esc(p.title)}</strong><br><small>${p.days} 天 · ${p.items.length} 個景點</small></span><span><button class="icon-btn" data-load-plan="${i}">載入</button> <button class="icon-btn" data-delete-plan="${i}">刪除</button></span></div>`).join(''):'<p class="hint">尚無已儲存行程。</p>';
document.querySelectorAll('[data-load-plan]').forEach(b=>b.onclick=()=>{plan=structuredClone(savedPlans()[+b.dataset.loadPlan]);readPlanInputs();renderAll()});
document.querySelectorAll('[data-delete-plan]').forEach(b=>b.onclick=()=>{const list=savedPlans();list.splice(+b.dataset.deletePlan,1);localStorage.setItem('formosa_saved_plans',JSON.stringify(list));renderAll();toast('已刪除儲存行程')});}
$('savePlanBtn').onclick=()=>{readPlanInputs();if(!plan.items.length){toast('請先加入景點');return}const list=savedPlans();list.unshift(structuredClone(plan));localStorage.setItem('formosa_saved_plans',JSON.stringify(list.slice(0,20)));renderAll();toast('行程已儲存')};
$('demoPlanBtn').onclick=()=>{plan={title:'北台灣經典二日遊',date:'',days:2,people:2,items:[{id:'taipei101',day:1},{id:'yangmingshan',day:1},{id:'jiufen',day:2}]};readPlanInputs();renderAll();toast('示範行程已載入')};
$('clearPlanBtn').onclick=()=>{plan.items=[];readPlanInputs();renderAll()};
['planTitle','planDate','planDays','planPeople'].forEach(id=>$(id).addEventListener('change',()=>{readPlanInputs();renderAll()}));

/* ---------- Users, auth & admin dashboard ---------- */
const USER_KEY='formosa_users_v1',SESSION_KEY='formosa_session_v1';
async function seedUsers(){
  if(localStorage.getItem(USER_KEY))return;
  const now=new Date(),iso=d=>d.toISOString().slice(0,10);
  const seeds=[
    ['系統管理員','admin@formosago.tw','04f574914c5bef2e9b262cc000b75a4ad50103d3ebc7d23ca2f423e9bea413bb','北部','admin','active',-90],
    ['王小旅','traveler@formosago.tw','66caed0326f193d03414acc3551a72a5c373f44c80e35f0cd027780ed21cefc2','中部','user','active',-12],
    ['林小美','mei@example.com','66caed0326f193d03414acc3551a72a5c373f44c80e35f0cd027780ed21cefc2','南部','user','active',-5],
    ['陳志豪','hao@example.com','66caed0326f193d03414acc3551a72a5c373f44c80e35f0cd027780ed21cefc2','北部','user','active',-2],
    ['高山青','mountain@example.com','66caed0326f193d03414acc3551a72a5c373f44c80e35f0cd027780ed21cefc2','東部','user','suspended',-35],
    ['海島客','island@example.com','66caed0326f193d03414acc3551a72a5c373f44c80e35f0cd027780ed21cefc2','離島','user','active',0]
  ];
  const users=[];
  for(const [name,email,passwordHash,region,role,status,daysAgo] of seeds)users.push({id:crypto.randomUUID?.()||String(Date.now()+Math.random()),name,email,passwordHash,region,role,status,createdAt:iso(new Date(now.getTime()+daysAgo*864e5)),lastLogin:status==='active'?iso(now):''});
  localStorage.setItem(USER_KEY,JSON.stringify(users));
}
function users(){try{return JSON.parse(localStorage.getItem(USER_KEY)||'[]')}catch{return[]}}
function saveUsers(list){localStorage.setItem(USER_KEY,JSON.stringify(list))}
function currentUser(){const id=localStorage.getItem(SESSION_KEY);return users().find(u=>u.id===id&&u.status==='active')||null}
function renderSession(){
  const u=currentUser();
  $('sessionLabel').textContent=u?`${u.name}（${u.role==='admin'?'管理員':'一般用戶'}）`:'訪客模式';
  $('topAuthBtn').textContent=u?'登出':'登入';
  $('loginView').hidden=!!u;$('adminView').hidden=!u;
  if(u){$('welcomeText').textContent=`歡迎回來，${u.name}`;$('roleText').textContent=u.role==='admin'?'管理員':'一般用戶';renderAdmin()}
}
function logout(){localStorage.removeItem(SESSION_KEY);renderSession();toast('已登出');document.querySelector('#admin').scrollIntoView({behavior:'smooth'})}
$('logoutBtn').onclick=logout;
$('topAuthBtn').onclick=()=>currentUser()?logout():document.querySelector('#admin').scrollIntoView({behavior:'smooth'});
function requireReLogin(){localStorage.removeItem(SESSION_KEY);const f=$('loginForm');if(f)f.reset();renderSession()}
document.querySelectorAll('[data-admin-entry]').forEach(a=>a.addEventListener('click',requireReLogin));
$('loginForm').onsubmit=async e=>{e.preventDefault();await seedUsers();const email=$('loginEmail').value.trim().toLowerCase(),hash=await hashPassword($('loginPassword').value);const list=users(),u=list.find(x=>x.email.toLowerCase()===email&&x.passwordHash===hash);
  if(!u){$('loginError').textContent='帳號或密碼不正確，請重新輸入。';$('loginPassword').value='';return}
  if(u.status!=='active'){$('loginError').textContent='此帳號已被停用，請聯絡管理員。';$('loginPassword').value='';return}
  u.lastLogin=new Date().toISOString().slice(0,10);saveUsers(list);localStorage.setItem(SESSION_KEY,u.id);$('loginForm').reset();$('loginError').textContent='';renderSession();toast(`登入成功，歡迎 ${u.name}`)};
$('registerForm').onsubmit=async e=>{e.preventDefault();const list=users(),email=$('regEmail').value.trim().toLowerCase();
  if(list.some(u=>u.email.toLowerCase()===email)){$('registerMsg').textContent='這個 Email 已註冊，請直接登入。';return}
  const u={id:crypto.randomUUID?.()||String(Date.now()),name:$('regName').value.trim(),email,passwordHash:await hashPassword($('regPassword').value),region:$('regRegion').value,role:'user',status:'active',createdAt:new Date().toISOString().slice(0,10),lastLogin:new Date().toISOString().slice(0,10)};
  list.push(u);saveUsers(list);localStorage.setItem(SESSION_KEY,u.id);renderSession();toast('註冊成功，已自動登入')};

function renderAdmin(){
  const list=users(),me=currentUser();if(!me)return;
  $('aUsers').textContent=list.length;
  const active=list.filter(u=>u.status==='active').length;$('aActive').textContent=active;$('aActiveRate').textContent=list.length?`啟用率 ${Math.round(active/list.length*100)}%`:'';
  $('aAdmins').textContent=list.filter(u=>u.role==='admin').length;
  const month=new Date().toISOString().slice(0,7);$('aNew').textContent=list.filter(u=>u.createdAt?.startsWith(month)).length;
  $('aPlans').textContent=savedPlans().length;
  const userRegions=[...REGIONS,'海外'];
  drawBars($('userRegionChart'),userRegions,userRegions.map(r=>list.filter(u=>u.region===r).length),'#0aa58d',v=>Math.round(v));
  barList($('roleStatusBars'),[
    {label:'管理員·啟用',value:list.filter(u=>u.role==='admin'&&u.status==='active').length},
    {label:'管理員·停用',value:list.filter(u=>u.role==='admin'&&u.status==='suspended').length},
    {label:'用戶·啟用',value:list.filter(u=>u.role==='user'&&u.status==='active').length},
    {label:'用戶·停用',value:list.filter(u=>u.role==='user'&&u.status==='suspended').length}
  ]);
  $('userMatrix').innerHTML=`<table class="matrix"><thead><tr><th>地區＼角色</th><th>管理員</th><th>一般用戶</th><th>合計</th></tr></thead><tbody>${userRegions.map(r=>{const a=list.filter(u=>u.region===r&&u.role==='admin').length,b=list.filter(u=>u.region===r&&u.role==='user').length;return `<tr><th>${r}</th><td>${a?`<button data-uregion="${r}" data-urole="admin">${a}</button>`:'0'}</td><td>${b?`<button data-uregion="${r}" data-urole="user">${b}</button>`:'0'}</td><td><strong>${a+b}</strong></td></tr>`}).join('')}</tbody></table>`;
  document.querySelectorAll('#userMatrix button').forEach(b=>b.onclick=()=>{$('uRegion').value=b.dataset.uregion;$('uRole').value=b.dataset.urole;renderAdmin()});
  const kw=$('uKeyword').value.trim().toLowerCase(),region=$('uRegion').value,role=$('uRole').value,status=$('uStatus').value;
  const rows=list.filter(u=>(!kw||(u.name+u.email).toLowerCase().includes(kw))&&(!region||u.region===region)&&(!role||u.role===role)&&(!status||u.status===status));
  const canManage=me.role==='admin';
  $('userTable').innerHTML=rows.length?rows.map(u=>`<tr><td><strong>${esc(u.name)}</strong><br><small>${esc(u.email)}</small></td><td>${esc(u.region)}</td><td>${u.role==='admin'?'管理員':'一般用戶'}</td><td class="status-${u.status}">${u.status==='active'?'啟用':'停用'}</td><td>${esc(u.createdAt)}</td><td>${esc(u.lastLogin||'—')}</td><td><div class="row-actions">${canManage||u.id===me.id?`<button class="icon-btn" data-edit-user="${u.id}">編輯</button>`:''}${canManage&&u.id!==me.id?`<button class="icon-btn" data-toggle-user="${u.id}">${u.status==='active'?'停用':'啟用'}</button><button class="icon-btn" data-delete-user="${u.id}">刪除</button>`:''}</div></td></tr>`).join(''):'<tr><td colspan="7">沒有符合條件的用戶。</td></tr>';
  $('addUserBtn').style.display=canManage?'':'none';
  document.querySelectorAll('[data-edit-user]').forEach(b=>b.onclick=()=>openUserDialog(users().find(u=>u.id===b.dataset.editUser)));
  document.querySelectorAll('[data-toggle-user]').forEach(b=>b.onclick=()=>{const all=users(),u=all.find(x=>x.id===b.dataset.toggleUser);u.status=u.status==='active'?'suspended':'active';saveUsers(all);renderAdmin();toast('用戶狀態已更新')});
  document.querySelectorAll('[data-delete-user]').forEach(b=>b.onclick=()=>{const all=users(),u=all.find(x=>x.id===b.dataset.deleteUser);if(!confirm(`確定刪除用戶「${u.name}」？`))return;saveUsers(all.filter(x=>x.id!==u.id));renderAdmin();toast('用戶已刪除')});
}
['uKeyword','uRegion','uRole','uStatus'].forEach(id=>$(id).addEventListener('input',renderAdmin));
function openUserDialog(u=null){
  $('userDialogTitle').textContent=u?'編輯用戶':'新增用戶';$('editId').value=u?.id||'';$('editName').value=u?.name||'';$('editEmail').value=u?.email||'';
  $('editRegion').value=u?.region||'北部';$('editRole').value=u?.role||'user';$('editStatus').value=u?.status||'active';$('editPassword').value='';$('userFormError').textContent='';
  const me=currentUser();$('editRole').disabled=me?.role!=='admin';$('editStatus').disabled=me?.role!=='admin';
  $('userDialog').showModal();
}
$('addUserBtn').onclick=()=>openUserDialog();
$('cancelUser').onclick=()=>$('userDialog').close();
$('userForm').onsubmit=async e=>{e.preventDefault();const list=users(),id=$('editId').value,email=$('editEmail').value.trim().toLowerCase();
  if(list.some(u=>u.email.toLowerCase()===email&&u.id!==id)){$('userFormError').textContent='這個 Email 已被使用。';return}
  if(!id&&$('editPassword').value.length<6){$('userFormError').textContent='新增用戶需設定至少 6 碼密碼。';return}
  if(id){const u=list.find(x=>x.id===id);Object.assign(u,{name:$('editName').value.trim(),email,region:$('editRegion').value,role:$('editRole').value,status:$('editStatus').value});if($('editPassword').value)u.passwordHash=await hashPassword($('editPassword').value)}
  else list.push({id:crypto.randomUUID?.()||String(Date.now()),name:$('editName').value.trim(),email,passwordHash:await hashPassword($('editPassword').value),region:$('editRegion').value,role:$('editRole').value,status:$('editStatus').value,createdAt:new Date().toISOString().slice(0,10),lastLogin:''});
  saveUsers(list);$('userDialog').close();renderSession();toast('用戶資料已儲存')};

/* ---------- Init ---------- */
function renderAll(){renderDashboard();renderPlanner();if(currentUser())renderAdmin()}
['fKeyword','fRegion','fCategory','fSeason','fBudget','fSort','metricSelect'].forEach(id=>$(id).addEventListener('input',renderDashboard));
$('resetFilters').onclick=()=>{$('fKeyword').value='';$('fRegion').value='';$('fCategory').value='';$('fSeason').value='';$('fBudget').value=2000;$('fSort').value='popularity';renderDashboard()};
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(renderAll,180)});
(async()=>{localStorage.removeItem(SESSION_KEY);await seedUsers();loadSharedFromUrl();syncPlanInputs();renderAll();renderSession()})();
