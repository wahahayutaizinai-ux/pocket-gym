let visibleMuscles={}
function focusParts(title,items){
 const all=partsOf(items)
 const main=title.trim().match(/^(肩部|胸部|背部|腿部|臀部|核心|二头|三头)(?:训练|日|训练日)?$/)
 return main&&all.includes(main[1])?[main[1]]:all
}
function projected(p,r,n,i){
 if(!r)return {item:weekPlan(p).days[i]}
 const offset=n-Math.max(civil(),r.due)
 if(offset<0)return {}
 const index=r.pos+offset,len=p.days.length,pos=index%len
 return {item:p.days[index<len?slot(r,pos):pos],pos,round:r.round+Math.floor(index/len)}
}
function planHero(title,ids,label,note,cta,status=null){
 const n=ids.length
 const sets=sum(ids,m=>m.sets),mins=Math.ceil(sum(ids,m=>{
  const match=m.reps.match(/(\d+)\s*(分钟|秒)/)
  return m.sets*(match?+match[1]*(match[2]==='分钟'?60:1):45)+(m.sets-1)*m.rest
 })/60)
 const parts=focusParts(title,ids)
 const stat=(path,value)=>'<span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'+value+'</span>'
 const facts=n?'<div class="facts">'+stat('M12 3a9 9 0 1 0 .01 0M12 7v5l3 2','约 '+mins+' 分钟')+stat('M2 10v4m3-8v12m3-10v8m0-4h8m0-4v8m3-10v12m3-8v4',n+' 个动作')+stat('M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',sets+' 组')+'</div>':''
 const body=n?physique(Object.fromEntries(parts.map(x=>[x,1])),parts.includes('背部')||parts.includes('臀部')||parts.includes('三头')&&!parts.includes('胸部')):''
 const today=status!==null
 const art=today?buddy.hero(n,status):''
 if(art&&!n&&!home.waiting)note=''
 const progress=today&&n&&!home.waiting?'<div class="dayMeter"><span>完成 '+status.count+' / '+n+' 项</span><progress aria-label="动作完成进度" value="'+status.count+'" max="'+n+'"></progress><b>'+status.percent+'%</b></div>':''
 const bubble=art?'<button class="palLine" aria-live="polite" onclick="this.closest(&quot;section&quot;).querySelector(&quot;.palHero&quot;).click()">'+esc(buddy.message())+'</button>':''
 const meta=label+(today&&n&&!home.waiting?'<small>'+status.label+'</small>':'')
 return '<section class="sessionCard"><div class="sessionTop"><div class="sessionInfo">'+
 (meta?'<div class="sessionMeta">'+meta+'</div>':'')+
 '<div class="sessionTitle">'+body+'<h1>'+esc(title)+'</h1>'+bubble+'</div>'+facts+(note?'<div class="sessionNote">'+note+'</div>':'')+'</div>'+art+'</div>'+
 progress+cta+'</section>'
}
function previewDate(n,i,p,r){
 const {item,pos,round}=projected(p,r,n,i)
 const ids=item?.items||[]
 const label=stamp(n)+(item&&r?' · 第 '+round+' 轮 · Day '+(pos+1)+' / '+p.days.length:' · 周'+labels[i])
 const note=p.flow==='task'?'按每天推进一天预估，实际安排随完成进度变化。':'仅预览，不影响训练进度。'
 const title=item?.title||'顺延休息'
 const detail=ids.length?'':'<span>'+esc(item?'当天没有训练安排':'下次开始 '+stamp(r.due))+'</span>'
 $('hero').innerHTML=planHero(title,ids,'<small>'+label+'</small>',detail,mainBtn('返回今天','current();show(0)'))+'<p class="muted">'+note+'</p>'
 $('list').innerHTML=ids.length?'<h2>训练预览</h2>'+ids.map(m=>card([m.name,m.part,dose(m),m.tip,m.rest],null)).join(''):''
 $('later').innerHTML=''
 document.querySelectorAll('#days button').forEach((b,j)=>{b.classList.toggle('picked',j===i);b.setAttribute('aria-pressed',String(j===i))})
}
function physique(counts,back,heat=false){
 if(!heat)visibleMuscles=counts
 const regions=back?{
 背部:'M402 59L380 78L347 97Q375 100 346 132L349 175L363 214L402 224Z',
 肩部:'M344 130L318 147Q319 95 355 98L368 106Z',
 三头:'M344 129Q315 140 311 197Q351 186 344 129',
 臀部:'M402 232Q348 223 344 275Q360 296 402 282Z',
 腿部:'M339 303L400 310L378 390L380 440L359 507L345 507L331 434L349 382Z'
 }:{
 胸部:'M158 109L126 101Q113 109 104 132Q110 164 145 156Q159 153 158 137Z',
 核心:'M158 151Q136 164 111 151L118 184L111 228Q132 240 158 239Z',
 肩部:'M126 102Q71 84 75 152L105 132Q109 116 126 102',
 二头:'M102 135Q73 138 69 194Q101 207 102 135',
 腿部:'M95 300L156 309L135 387L135 430L115 509L97 509L86 430L102 378Z'
 }
 const mid=back?402:158
 const lower=counts['腿部']||counts['臀部']
 const crop=lower&&Object.keys(counts).some(k=>!['腿部','臀部','有氧'].includes(k))?'50 242 470':lower?'218 242 300':counts['核心']?'90 242 262':'50 242 205'
 const mask=Object.entries(regions).filter(([k])=>counts[k]).map(([,d])=>'<path d="'+d+'"/>').join('')
 const img='<image href="muscles.webp" width="560" height="560"/>'
 if(heat){
  const layers=[1,3].map(level=>{
   const zone='heat'+mid+'x'+level
   const paths=Object.entries(regions).filter(([k])=>counts[k]>=level).map(([,d])=>'<path d="'+d+'"/><path transform="translate('+(mid*2)+' 0) scale(-1 1)" d="'+d+'"/>').join('')
   const color=level===3?'.98 .18 .01':'1 .61 .31'
   const [red,green,blue]=color.split(' ')
   return '<defs><clipPath id="'+zone+'">'+paths+'</clipPath><filter id="tint'+zone+'" color-interpolation-filters="sRGB"><feColorMatrix values="'+red+' 0 0 0 .26 0 '+green+' 0 0 .05 0 0 '+blue+' 0 0 0 0 0 1 0"/></filter></defs><g clip-path="url(#'+zone+')"><g filter="url(#tint'+zone+')">'+img+'</g></g>'
  }).join('')
  return '<svg class="bodymap" viewBox="'+(mid-121)+' 0 242 560" aria-label="'+(back?'背面':'正面')+'"><defs></defs>'+img+layers+'</svg>'
 }
 return '<button class="physique" title="'+esc(Object.keys(counts).join('、'))+'" aria-label="查看'+(back?'正面':'背面')+'肌群" onclick="this.outerHTML=physique(visibleMuscles,'+!back+')"><svg viewBox="'+(mid-121)+' '+crop+'" overflow="hidden"><defs><clipPath id="focusZones">'+mask+mask.replaceAll('<path ','<path transform="translate('+(mid*2)+' 0) scale(-1 1)" ')+'</clipPath><filter id="warmMuscle" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.12" intercept=".21"/><feFuncG type="linear" slope=".65" intercept=".055"/><feFuncB type="linear" slope=".33" intercept=".015"/></feComponentTransfer></filter></defs>'+img+'<g clip-path="url(#focusZones)"><g filter="url(#warmMuscle)">'+img+'</g></g></svg></button>'
}
let page=0,home,shiftWeek=0,favOnly=false,selectedReport,scope='week',metric='',slideX
const preferences=JSON.parse(localStorage.getItem('pg-prefs')||'{}'),favorites=preferences.favorites??=[]
const reports=book.reports??=[]
const putPrefs=()=>save('pg-prefs',JSON.stringify(preferences))
const icon=i=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+[
'M2 10v4m3-8v12m3-10v8m0-4h8m0-4v8m3-10v12m3-8v4',
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M4 20v-6m8 6V4m8 16V9',
'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m5 5 2-2m-9 5v4l3 1',
'M12 21 3.8 12.7C-1.5 7 6 0 12 6.5 18 0 25.5 7 20.2 12.7Z',
'M5 12h.1M12 12h.1M19 12h.1',
'M6 4h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M8 2v4m8-4v4M4 10h16M9 15l2 2 4-4'
][i]+'"/></svg>'
function tabIcon(i){
 const rect=(x,y,w,h,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'"/>'
 const glyphs=[
  rect(2,10.25,20,3.5,0)+rect(0,7.3,3.7,9.4,1.6)+rect(3,6,4.4,12,1.8)+rect(16.6,6,4.4,12,1.8)+rect(20.3,7.3,3.7,9.4,1.6),
  rect(2,3,9.2,8.25)+rect(12.8,3,9.2,8.25)+rect(2,12.75,9.2,8.25)+rect(12.8,12.75,9.2,8.25),
  rect(.5,10,6,11)+rect(9,3,6,18)+rect(17.5,8.5,6,12.5),
  '<circle cx="12" cy="6.8" r="4.9"/><path d="M3.2 22C2 22 1.2 21.3 1.6 19.9C2.7 15.1 7 12.6 12 12.6S21.3 15.1 22.4 19.9Q22.9 22 20.8 22Z"/>'
 ]
 return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+glyphs[i]+'</svg>'
}
function bootSport(){
 document.querySelectorAll('nav button').forEach((b,i)=>b.innerHTML=tabIcon(i)+b.textContent)
 $('quick').innerHTML=icon(4)
 $('fav').innerHTML=icon(5)+'收藏'
 $('tools').lastElementChild.innerHTML=icon(6)
 document.addEventListener('error',e=>{
  if(e.target.matches?.('.tileInfo img')){
   const fallback=document.createElement('span')
   fallback.className='placeholder'
   fallback.innerHTML=icon(0)
   e.target.replaceWith(fallback)
  }
 },true)
 $('days').ontouchstart=e=>slideX=e.touches[0].clientX
 $('days').ontouchend=e=>{const dx=e.changedTouches[0].clientX-slideX;if(Math.abs(dx)>46){shiftWeek+=Math.sign(-dx);render()}}
 if(book.live&&!book.live.paused)track()
}
const padTime=ms=>[Math.floor(ms/60000),Math.floor(ms/1000)%60].map(x=>String(x).padStart(2,'0')).join(':')
const muscle=m=>catalog.get(m.name)?.[1]||m.part
const partsOf=items=>[...new Set(items.map(muscle))]
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0)
const line=(a,b)=>'<div class="line">'+a+b+'</div>'
const button=(name,fn,cls='soft')=>'<button class="'+cls+'" onclick="'+fn+'">'+name+'</button>'
const mainBtn=(n,f)=>button(n,f,'primary block big')
function weekPlan(p){
 if(!rotation||!shiftWeek||p.flow||rotation.ids[weekIndex()]!==(active||mode))return p
 const id=rotation.ids[((weekIndex()+shiftWeek)%rotation.ids.length+rotation.ids.length)%rotation.ids.length]
 return saved.find(x=>x.id===id)||basePlan(id)
}
function calendarUI(p,r,dates){
 const rows=historyRows()
 $('days').innerHTML=dates.map((d,i)=>{
 const n=civil(d)+7*shiftWeek,t=civil(),delta=n-t
 const planned=projected(p,r,n,i).item
 const logged=rows.filter(x=>x.when===n)
 const complete=reports.some(a=>a.when===n&&a.complete)||logged.some(x=>{
  const e=book.log[x.session]
  const plan=saved.find(v=>v.id===x.id)||(['g','h'].includes(x.id)?basePlan(x.id):null)
  if(!plan)return false
  const item=plan.flow?plan.days.find((v,j)=>x.session===plan.id+':'+x.round+':'+(v.token||j)):plan.days[i]
  if(!item?.items.length)return false
  if(!e)return !plan.flow&&item.items.every(m=>logged.some(y=>y.session===x.session&&y.name===m.name))
  const keys=item.items.map((m,j)=>x.session+'-'+m.name+(plan.id?'-'+item.items.slice(0,j).filter(a=>a.name===m.name).length:''))
  return keys.every(k=>e.done[k]||checks[k])&&Math.max(...Object.values(e.done).map(a=>a.when))===n
 })
 const partial=logged.length||reports.some(a=>a.when===n)||(!delta&&book.live)
 const off=(planned&&!planned.items.length)||(r&&delta>=0&&n<r.due)
 const state=complete?'hit':partial?'partial':off?'off':delta<=0?'miss':'future'
 const status={hit:'已完成',partial:'部分训练',off:'休息',miss:'未完成',future:'待训练'}[state]
 const selected=delta===0
 return '<button class="'+state+(selected?' today picked':'')+'" aria-pressed="'+selected+'" '+(selected?'aria-current="date" ':'')+'onclick="selectDate('+n+','+i+')" aria-label="'+stamp(n)+' 周'+labels[i]+' '+status+'"><span>'+(selected?'今':labels[i])+'</span><b>'+Number(stamp(n).slice(-2))+'</b><i aria-hidden="true"></i></button>'
 }).join('')
}
function selectDate(n,i){
 const {p,r}=home
 if(n>civil()){previewDate(n,i,p,r);return}
 if(n===civil()){current();show(0);return}
 historyPreview(n,i,p,r)
}
function historyPreview(n,i,p,r){
 const rows=historyRows().filter(x=>x.when===n)
 const sessions=reports.filter(x=>x.when===n)
 const has=rows.length||sessions.length
 const titles=Array.from(new Set([...sessions.map(x=>x.title),...rows.filter(x=>!sessions.some(a=>a.key===x.session)).map(x=>x.title)].filter(Boolean)))
 const base=r?null:weekPlan(p).days[i]
 const title=has?(titles.length===1?titles[0]:'当日训练'):base?.title||'暂无训练记录'
 const note=has?'实际记录 · '+rows.length+' 项打卡'+(sessions.length?' · '+sessions.length+' 份报告':''):base?.items.length?'当天未打卡':'当天没有打卡记录'
 $('hero').innerHTML=planHero(title,[],'<small>'+stamp(n)+' · 周'+labels[i]+' · 历史回看</small>','<span>'+note+'</span>',mainBtn('返回今天','current();show(0)'))
 const titlesByKey=new Map()
 for(const a of rows){
  if(!titlesByKey.has(a.session))titlesByKey.set(a.session,[])
  titlesByKey.get(a.session).push(a)
 }
 let content=sessions.map(a=>button('查看报告 · '+esc(a.title),'openReport('+reports.indexOf(a)+')','soft block')).join('')
 for(const [k,list] of titlesByKey){
  const a=list[0],report=sessions.find(x=>x.key===k)
  const heading=report?.plan?report.plan+' · '+report.title:a.title||'当日打卡'
  content+='<h2>'+esc(heading===title?'打卡明细':heading)+'</h2>'
  content+=list.map(x=>{
   const m=report?.moves.find(m=>m.name===x.name)||p.days.flatMap(d=>d.items).find(m=>m.name===x.name)
   const lib=[...gym,...moves].find(y=>y[0]===x.name)
   return card([x.name,m?.part||lib?.[1]||'训练',x.dose||'已打卡',m?.tip||lib?.[3]||''], '<svg role="img" aria-label="已打卡" width="24" height="24" style="flex:none;margin:0 8px" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="var(--success-fill)"/><path d="M6.9 12.3l3.3 3.4 6.9-7.5" fill="none" stroke="var(--white)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>')
  }).join('')
 }
 if(!has&&base?.items.length)content+='<h2>计划参考</h2><p class="muted">按当前周计划显示，不计入训练记录。</p>'+base.items.map(m=>card([m.name,m.part,dose(m),m.tip,m.rest],null)).join('')
 if(!has&&r)content+='<p class="muted">这一天没有保存训练记录。循环计划可能调整或顺延，无法确定当时的安排。</p>'
 $('list').innerHTML=content
 $('later').innerHTML=''
 document.querySelectorAll('#days button').forEach((b,j)=>{b.classList.toggle('picked',j===i);b.setAttribute('aria-pressed',String(j===i))})
}
function heroUI(){
 const {p,r,ids,keys,done,title,totalDays,finished,waiting,key}=home
 const n=ids.length,count=keys.filter(done).length
 const live=book.live?.key===key?book.live:null
 const finishedKeys=new Set(live?.moves.filter(m=>m.rows.length&&m.rows.every(x=>x.ok)).map(m=>m.key))
 const actual=keys.filter(k=>done(k)||finishedKeys.has(k)).length
 const phase=live?.paused?'已暂停':live?'训练中':count===n?'已完成':count?'训练中':'未开始'
 const liveSets=live?sum(live.moves,m=>completed(m).length):0
 const status={count:actual,percent:n?Math.round(100*actual/n):0,label:phase+(liveSets?' · 本次 '+liveSets+' 组':''),live}
 const cycleLabel=r?'<small>第 '+r.round+' 轮 · Day '+(r.pos+1)+' / '+p.days.length+'</small>':''
 const dayNote=waiting?'<span>'+stamp(r.due)+' 开始</span>':n?'':'<span>今天好好休息</span>'
 const last=reports.findLast(a=>a.key===key&&a.complete)
 const cta=book.live?mainBtn(live?(live.paused?'恢复训练':actual===n?'返回训练确认完成':'继续训练'):'返回未结束的训练','resumeSession()'):waiting?mainBtn('提前训练','act(3)'):!n?r?mainBtn('结束休息日','act(5)'):mainBtn('浏览动作库','show(1)'):count===n?mainBtn('查看训练报告',last?'openReport('+reports.indexOf(last)+')':'quickReport()'):mainBtn(count?'继续训练':'开始训练','beginWorkout()')
 const weekly=r?0:p.days.filter((x,i)=>x.items.length&&x.items.every((m,j)=>{
 const base=(active||mode)+new Date(date.getFullYear(),date.getMonth(),date.getDate()+i-today).toDateString()
 const k=base+'-'+m.name+(active?'-'+x.items.slice(0,j).filter(y=>y.name===m.name).length:'')
 return checks[k]||book.log[base]?.done[k]})).length
 const number=r?finished:weekly
 home.finished=number
 const latest=reports.findLast(x=>x.when===civil()&&x.id===(active||mode))
 home.planSummary='<div class="panel cycle"><strong>'+(r?'第 '+r.round+' 轮':'本周')+' · 已训练 '+number+' / '+totalDays+' 天</strong>'+
 '<progress aria-label="训练天数" value="'+number+'" max="'+(totalDays||1)+'"></progress><p>'+upcoming(p,day,r,waiting)+'</p></div>'+
 (r&&n&&count===n?button('进入下一天','box.close();act(5)','soft block'):'')+
 (r&&undoStep?.id===active&&undoStep.when===civil()?button('撤销上次完成','box.close();undoLast()','soft block'):'')+
 (latest&&latest!==last?button('今日训练报告','box.close();openReport('+reports.indexOf(latest)+')','soft block'):'')
 const adjust=r?button('调整训练','actionMenu()','sessionAdjust'):button('计划设置','manage()','sessionAdjust')
 const controls='<div class="sessionActions">'+adjust+cta+'</div>'
 $('hero').innerHTML=(shiftWeek?button('回到本周 · '+stamp(civil()+shiftWeek*7),'shiftWeek=0;render()','block soft'):'')+
 planHero(title,ids,cycleLabel,dayNote,controls,status)
}
function star(b){
 const name=b.dataset.name,i=favorites.indexOf(name)
 if(i<0)favorites.push(name);else favorites.splice(i,1)
 putPrefs();b.setAttribute('aria-pressed',String(i<0))
 if(favOnly&&i>=0)search()
}
function card([name,part,reps,tip,rest],action=''){
 const demo=media(name),src=demo.match(/src="([^"]+)"/)?.[1]
 const error=/蹲|腿举/.test(name)?'膝盖内扣、脚跟抬起':/推|卧撑/.test(name)?'耸肩、下放过快':/弯举|划船|下拉/.test(name)?'躯干摆动借力、回程失控':/卷腹|支撑/.test(name)?'屏息或用颈部代偿':'借惯性甩动、忽略还原过程'
 return '<article class="exercise tile"><header><button class="tileInfo" aria-expanded="false" onclick="expandMove(this)">'+(src?'<img loading="lazy" src="'+src+'" alt="">':'<span class="placeholder">'+icon(0)+'</span>')+'<span><b>'+esc(name)+'</b><small>'+esc(part)+' · '+esc(gear(name))+'</small><small>'+esc(reps)+(rest?' · 休 '+rest+' 秒':'')+'</small></span></button>'+ (action===null?'':action||'<button aria-label="收藏动作" data-name="'+esc(name)+'" aria-pressed="'+favorites.includes(name)+'" onclick="star(this)"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 21C10.9 21 2 14.1 2 8.6C2 5.3 4.4 3 7.4 3C9.5 3 11 4.1 12 5.8C13 4.1 14.5 3 16.6 3C19.6 3 22 5.3 22 8.6C22 14.1 13.1 21 12 21Z"/></svg></button>')+'</header><div hidden class="teach"><template>'+demo+'</template><p>'+esc(tip||'按个人计划执行')+'</p><p>常见错误 · '+error+'</p>'+(rest?button('休息 '+rest+' 秒','restFor('+rest+')','rest'):'')+'</div></article>'
}
function expandMove(b){
 const el=b.closest('article').querySelector('.teach')
 el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden))
 const t=el.querySelector('template');if(t)t.replaceWith(t.content)
}

const completed=m=>m.rows.filter(x=>x.ok)
const volume=m=>sum(completed(m),x=>/^\d{1,5}(?:\s*次)?$/.test(x.reps)?Number(x.kg)*parseInt(x.reps,10):0)
const volumeAll=a=>Math.round(sum(a,volume)*100)/100
const minutes=a=>a.ms==null?'—':padTime(a.ms)
const workouts=a=>a.moves.filter(m=>completed(m).length)
const previous=name=>reports.flatMap(x=>x.moves).filter(m=>m.name===name&&completed(m).length)
const best=m=>Math.max(0,...completed(m).map(x=>Number(x.kg)))
const record=name=>Math.max(0,...previous(name).map(best))
function rowsFor(m){
 return Array.from({length:m.sets},()=>({kg:m.kg,reps:m.reps.replace(/^(\d+)\s*次$/,'$1'),ok:false}))
}
function resumeSession(){
 if(!book.live)return show(0)
 if(book.live.paused)pauseSession()
 show(5)
}
function beginWorkout(){
 if(book.live)return show(5)
 const {ids,p,key,keys,title,r,finished,totalDays}=home
 const list=ids.map((m,i)=>({...m,key:keys[i],rows:rowsFor(m)})).filter(m=>!home.done(m.key))
 if(!list.length)return quickReport()
 book.live={key,keys,id:active||mode,plan:p.name,title,round:r?.round,pos:r?.pos,finished,totalDays,moves:list,index:0,t:Date.now(),ms:0}
 writeBook();show(5);buddy.start(book.live)
}
function track(){
 const s=book.live
 if(s&&!s.paused){s.ms+=Math.max(0,Date.now()-s.t);s.t=Date.now()}
}
function pulse(){
 const s=book.live
 if(!s||page!==5)return
 if($('elapsed'))$('elapsed').textContent=padTime(s.ms+(s.paused?0:Date.now()-s.t))
 if($('restTime')){
  const n=Math.ceil((s.until-Date.now())/1000)
  if(n<=0){s.until=0;$('restBar').remove();writeBook()}
  else $('restTime').textContent=padTime(n*1000)
 }
}
document.addEventListener('visibilitychange',()=>{if(book.live){track();writeBook();pulse()}})
window.addEventListener('pagehide',()=>{if(book.live){track();writeBook()}})
function saveLive(redraw=true){track();writeBook();if(redraw)paintWorkout()}
function updateRow(i,k,b){
 const v=b.value.trim()
 if((k==='kg'&&v!==''&&!/^\d{1,4}(\.\d{1,2})?$/.test(v))||(k==='reps'&&!v)){
  b.value=book.live.moves[book.live.index].rows[i][k];flash('请填写有效的重量与次数');return
 }
 book.live.moves[book.live.index].rows[i][k]=v;saveLive(false)
}
function toggleSet(i){
 const s=book.live,m=s.moves[s.index],x=m.rows[i]
 if(!x.ok&&Number(x.kg)>0&&/\d+\s*[–—~至-]\s*\d+/.test(x.reps)){flash('请输入这一组实际完成的次数');const input=document.querySelectorAll('.setRow input')[2*i+1];input.focus();input.select();return}
 x.ok=!x.ok
 s.until=x.ok&&preferences.rest!==false&&m.rest&&completed(m).length<m.rows.length?Date.now()+1000*m.rest:0
 saveLive()
}
function restChange(n){
 const s=book.live
 s.until=n?Math.max(Date.now(),s.until+1000*n):0
 if(!n||s.until<=Date.now())$('restBar')?.remove()
 saveLive(false);pulse()
}
function editSets(delta){
 const s=book.live,m=s.moves[s.index]
 if(delta>0&&m.rows.length<99)m.rows.push({...m.rows.at(-1),ok:false})
 if(delta<0&&m.rows.length>1&&(!m.rows.at(-1).ok||confirm('移除已记录的最后一组？')))m.rows.pop()
 saveLive()
}
function pauseSession(){
 const s=book.live
 track()
 if(!s.paused){s.remaining=Math.max(0,(s.until||0)-Date.now());s.until=0}
 else{s.until=s.remaining?Date.now()+s.remaining:0;s.t=Date.now()}
 s.paused=!s.paused;saveLive()
}
function replaceMove(){
 const s=book.live,m=s.moves[s.index]
 if(completed(m).length)return flash('请先取消这个动作已完成的组')
 pool=[...gym,...moves].map(exercise)
 for(const p of saved)for(const d of p.days)for(const a of d.items)if(!pool.some(x=>x.name===a.name))pool.push(a)
 modal('替换本次动作','<input placeholder="搜索动作" oninput="filterSwap(this.value)"><div id="swapList"></div>')
 filterSwap('')
}
function filterSwap(q){
 $('swapList').innerHTML=pool.map((m,i)=>m.name.includes(q)?button(esc(m.name),'swapMove('+i+')','soft block'):'').join('')
}
function swapMove(i){
 const s=book.live,m=s.moves[s.index],a=clone(pool[i])
 s.moves[s.index]={...a,key:m.key,rows:rowsFor(a)}
 box.close();saveLive()
}
function jump(i){book.live.until=0;book.live.index=i;saveLive();scrollTo(0,0)}
function paintWorkout(){
 const s=book.live,i=s.index,m=s.moves[i],old=previous(m.name).at(-1),scroll=window.scrollY
 $('workout').innerHTML=line(button('首页','current();show(0)','soft')+button(s.paused?'继续':'暂停','pauseSession()'),'<strong id="elapsed">'+minutes(s)+'</strong>'+button('结束','endSession()','danger soft'))+
 (s.paused?'<section class="hold"><h1>训练已暂停</h1>'+mainBtn('继续训练','pauseSession()')+'</section>':
 line('<div><small>动作 '+(i+1)+' / '+s.moves.length+'　·　'+esc(m.part)+'</small><h1>'+esc(m.name)+'</h1></div>',button('替换','replaceMove()'))+
 '<div class="palDemo">'+(media(m.name)||'<div class="panel placeholderWide">'+icon(0)+' 自定义动作</div>')+'</div>'+buddy.coach(m)+'<div class="panel"><small>上次 · '+(old?esc(completed(old).map(x=>(x.kg?x.kg+' kg × ':'')+x.reps).join(' / ')):'暂无逐组记录')+'</small>'+
 '<p class="muted">目标 '+esc(m.reps)+' · 填实际次数可计算容量</p><div class="setRow"><b>组</b><b>重量 kg</b><b>次数 / 时长</b><b>完成</b></div>'+
 m.rows.map((x,j)=>'<div class="setRow '+(x.ok?'ok':'')+'"><b>'+(j+1)+'</b>'+['kg','reps'].map(k=>'<input aria-label="第'+(j+1)+'组'+k+'" '+(k==='kg'?'inputmode="decimal"':'')+' maxlength="32" placeholder="自重" value="'+esc(x[k])+'" onchange="updateRow('+j+',\''+k+'\',this)">').join('')+button(x.ok?'✓':'○','toggleSet('+j+')',x.ok?'primary':'soft')+'</div>').join('')+
 line(button('− 一组','editSets(-1)'),'<small>休息 '+m.rest+' 秒</small>'+button('＋ 一组','editSets(1)'))+(completed(m).length<m.rows.length?button('本动作剩余组已完成','buddy.completeMove()','soft block'):'')+'</div>'+
 '<div class="dock">'+(s.until>Date.now()?'<div id="restBar" class="line">'+buddy.rest()+'<b id="restTime"></b>'+button('−15','restChange(-15)')+button('+15','restChange(15)')+button('跳过','restChange(0)')+'</div>':'')+
 '<div class="fields">'+(i?button('上一项','jump('+(i-1)+')'):'')+(i<s.moves.length-1?mainBtn('下一项 →','jump('+(i+1)+')'):mainBtn('结束训练','endSession()'))+'</div></div>')
 pulse();window.scrollTo(0,scroll)
}
function endSession(){
 const s=book.live
 if(!confirm(workouts(s).length?'结束训练？仅完整完成的动作计入计划打卡，已练组数都会保存。':'还没有完成任何组，退出本次训练？'))return
 track();delete book.live
 if(!workouts(s).length){writeBook();current();show(0);return}
 s.when=civil()
 s.pr=workouts(s).filter(m=>record(m.name)>0&&best(m)>record(m.name)).map(m=>m.name+' '+best(m)+' kg')
 const e=book.log[s.key]??={id:s.id,round:s.round,title:s.plan+' · '+s.title,done:{}}
 for(const m of workouts(s))if(m.rows.every(x=>x.ok)){
  e.done[m.key]={when:s.when,name:m.name,dose:completed(m).length+' 组 · '+completed(m).map(x=>(x.kg?x.kg+' kg × ':'')+x.reps).join(' / ')}
 }
 const r=book.runs[s.id],p=saved.find(a=>a.id===s.id)
 const complete=s.keys.every(k=>checks[k]||e.done[k])
 s.complete=complete
 if(complete&&!s.round)s.finished++
 if(complete&&s.round&&r&&p&&loopKey(p,r)===s.key){
  s.finished++;goNext(p,r);s.cycleDone=r.pos===0&&s.finished>=s.totalDays
 }
 undoStep=null;reports.push(s);writeBook();current();openReport(reports.length-1);if(complete||s.pr.length)buddy.finish(s,s.cycleDone)
}
function openReport(i){selectedReport=reports[i];show(6)}
function quickReport(){
 selectedReport={title:home.title,when:book.log[home.key]?Math.max(...Object.values(book.log[home.key].done).map(x=>x.when),0)||civil():civil(home.d),moves:home.ids.map(m=>({...m,rows:[]})),quick:true}
 show(6)
}
function values(a){
 const list=a.quick?a.moves:workouts(a)
 return [['训练时长',minutes(a)],['完成动作',a.quick?list.length:list.filter(m=>m.rows.every(x=>x.ok)).length],['完成组数',a.quick?'—':sum(list,m=>completed(m).length)],['容量 kg',a.quick?'—':volumeAll(list)]]
}
const metrics=arr=>'<div class="metrics">'+arr.map(([name,v])=>'<div><strong>'+v+'</strong><small>'+name+'</small></div>').join('')+'</div>'
function reportUI(){
 const a=selectedReport,list=a.quick?a.moves:workouts(a)
 $('summary').innerHTML='<section><small>'+stamp(a.when)+' · 训练报告</small><h1>'+esc(a.title)+'</h1>'+metrics(values(a))+'<p>'+esc(partsOf(list).join(' · '))+'</p>'+(a.totalDays?(a.round?'第 '+a.round+' 轮':'本周')+' · '+a.finished+' / '+a.totalDays+' 天':'')+(a.pr?.length?'<p>新纪录 · '+esc(a.pr.join('、'))+'</p>':'')+'</section>'+
 (a.quick?'<p>快捷打卡没有记录实际组数、重量和时长。</p>':'')+
 list.map(m=>'<div class="panel"><b>'+esc(m.name)+'</b><p>'+esc(a.quick?'已打卡':completed(m).map(x=>(x.kg?x.kg+' kg × ':'')+x.reps).join(' / '))+'</p></div>').join('')+
 mainBtn('生成分享海报','poster()')+button('返回训练','current();show(0)','soft block')
}
function poster(){
 const colorToken=name=>getComputedStyle(document.documentElement).getPropertyValue('--'+name).trim()
 const fontFamily=colorToken('app-font')
 const a=selectedReport,c=document.createElement('canvas');c.width=1080;c.height=1440
 const g=c.getContext('2d')
 function label(str,x,y,size,color=colorToken('on-hero')){g.fillStyle=color;g.font='bold '+size+'px '+fontFamily;g.fillText(str,x,y,930)}
 g.fillStyle=colorToken('hero');g.fillRect(0,0,1080,1440)
 label('随身练   /   POCKET GYM',76,130,44,colorToken('hero-accent'));label(stamp(a.when),76,310,46)
 label(a.title,76,450,96)
 values(a).forEach(([n,v],i)=>{let x=76+i%2*475,y=680+Math.floor(i/2)*240;label(n,x,y,40);g.save();g.translate(x,y+105);g.scale(Math.min(1,420/(String(v).length*59)),1);label(String(v),0,0,90,colorToken('hero-accent'));g.restore()})
 label(partsOf(a.quick?a.moves:workouts(a)).join(' · '),76,1190,48)
 label(a.pr?.length?'PR  '+a.pr.join(' / '):'训练记录   /   '+stamp(a.when),76,1330,38,colorToken('hero-accent'))
 const url=c.toDataURL()
 modal('分享海报','<img style="width:100%" src="'+url+'"><a class="block" download="PocketGym.png" href="'+url+'">下载 PNG · 也可长按图片保存</a>')
}

function analytics(){
 const now=civil(),start=scope==='week'?now-today:civil(new Date(date.getFullYear(),date.getMonth(),1))
 const range=reports.filter(a=>a.when>=start&&a.when<=now),list=range.flatMap(workouts)
 const rows=historyRows().filter(x=>x.when>=start&&x.when<=now)
 
 const extra=rows.filter(x=>!range.some(a=>a.key===x.session&&a.when===x.when))
 const freq={},names=[...new Set(reports.flatMap(workouts).map(x=>x.name))]
 for(const a of range)for(const part of partsOf(workouts(a)))freq[part]=(freq[part]||0)+1
 for(const key of new Set(extra.map(x=>x.session)))for(const part of new Set(extra.filter(x=>x.session===key).map(x=>groupOf(x.name))))freq[part]=(freq[part]||0)+1
 const days=Array.from({length:now-start+1},(_,i)=>start+i)
 const bars=days.map(n=>range.filter(a=>a.when===n).length+new Set(extra.filter(x=>x.when===n).map(x=>x.session)).size)
 if(!names.includes(metric))metric=names[0]
 const points=reports.filter(a=>a.moves.some(m=>m.name===metric&&completed(m).length)).map(a=>Math.max(...a.moves.filter(m=>m.name===metric).map(best))).slice(-12)
 const dots=points.map((v,i)=>[10+270*i/Math.max(1,points.length-1),90-76*v/Math.max(1,...points)])
 $('analysisPage').innerHTML=line('<h1>训练统计</h1>',button('打卡日历 ›','stats()'))+buddy.stats(sum(bars,x=>x),sum(list,m=>completed(m).length))+
 '<div class="fields">'+['本周','本月'].map((x,i)=>button(x,"scope='"+(i?'month':'week')+"';analytics()",scope===(i?'month':'week')?'on':'soft')).join('')+'</div>'+
 '<div class="panel">'+metrics([['训练次数',sum(bars,x=>x)],['累计时长',padTime(sum(range,a=>a.ms))],['完成组数',sum(list,m=>completed(m).length)],['容量 kg',volumeAll(list)]])+
 '<div class="bars">'+bars.map((n,i)=>'<i title="'+stamp(days[i])+' · '+n+' 次" style="height:'+Math.max(4,n*100/Math.max(1,...bars))+'%"></i>').join('')+'</div>'+line('<small>'+stamp(start)+'</small>','<small>今天</small>')+
 '<small>时长、组数、容量仅统计逐组训练。容量按 kg × 数字次数计算，时长和文字次数不计。</small></div>'+
 '<div class="panel"><h2>肌群频率</h2>'+line(physique(freq,false,true)+physique(freq,true,true),'<div>'+ (Object.entries(freq).sort((a,b)=>b[1]-a[1]).map(([x,y])=>'<p>'+esc(x)+'　'+y+' 次</p>').join('')||'暂无训练')+'</div>')+'<small>正面 / 背面　·　浅橙 1–2 次，深橙 3 次以上</small></div>'+
 '<div class="panel"><h2>单项重量 · 历史 PR</h2>'+(names.length?'<select onchange="metric=this.value;analytics()">'+names.map(n=>'<option '+(n===metric?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select><strong>'+record(metric)+' kg</strong>　最近 '+points.length+' 次训练<svg viewBox="0 0 290 103" width="100%"><polyline fill="none" stroke="var(--accent)" stroke-width="3" points="'+dots.join(' ')+'"/>'+dots.map(([x,y],i)=>'<circle r="4" cx="'+x+'" cy="'+y+'" fill="var(--text-primary)"/><text x="'+x+'" y="'+(y-6)+'" font-size="10" text-anchor="middle">'+points[i]+'</text>').join('')+'</svg>':'完成逐组训练后显示重量曲线。')+'</div>'+
 '<h2>历史训练</h2>'+range.slice().reverse().map(a=>button(stamp(a.when)+' · '+esc(a.title)+'　'+minutes(a),'openReport('+reports.indexOf(a)+')','soft block')).join('')+button('查看打卡与循环记录','stats()','soft block')
}
function profileUI(){
 $('profile').innerHTML='<h1>我的</h1>'+buddy.settings()+'<div class="panel"><label>昵称<input maxlength="24" onchange="preferences.name=this.value;putPrefs()" value="'+esc(preferences.name||'')+'"></label><label>训练目标<input maxlength="32" onchange="preferences.goal=this.value;putPrefs()" value="'+esc(preferences.goal||'')+'"></label>'+
 line('自动组间休息','<input type="checkbox" aria-label="自动组间休息" '+(preferences.rest!==false?'checked':'')+' onchange="preferences.rest=this.checked;putPrefs()">')+
 '<small>全部逐组训练 · '+reports.length+' 次　'+padTime(sum(reports,a=>a.ms))+'</small></div>'+
 button(icon(7)+'管理训练计划','show(0);manage()','soft block')+button(icon(5)+'我的收藏 · '+favorites.length,'favOnly=true;show(1)','soft block')+button(icon(4)+'独立计时器','show(2)','soft block')+appearance.entry()
}

// All character artwork is keyed by original sheet position, row-major from zero.
const buddy=(()=>{
 const cast={
  Poko:[[8,0,6],[4,5,6],[11,0,8],'别急，咱们先动一动','一起慢慢练，今天也很棒'],
  Max:[[8,4,3],[5,9,4],[11,10,3],'准备好了，来组漂亮的','稳住动作，力量在积累'],
  Vina:[[4,1,9],[5,6,8],[11,2,9],'计划写好了，轮到你啦','认真练完，今天算你赢'],
  Mia:[[8,3,0],[5,7,10],[6,4,11],'跟上节奏，一起动起来','你看，第一步没那么难'],
  Leo:[[8,7,4],[6,10,5],[9,10,11],'看清动作，再开始第一组','动作质量比速度更重要'],
  Bobo:[[0,4,8],[9,10,5],[8,11,2],'慢一点也算在前进','先喝口水，再慢慢来']
 }
 const names=Object.keys(cast),goals=[1,3,7,10,20,30],badges=['初次启程','力量萌芽','七次坚持','十次同行','训练观察家','稳步成长']
 const mode=()=>preferences.company||'simple'
 const active=()=>mode()==='active'
 const tips=()=>preferences.coach!==false
 const chosen=()=>names.includes(preferences.buddy)?preferences.buddy:'Poko'
 function img(name,i){return '<img alt="'+name+'" width="100" height="100" src="ip/'+name+'-'+i+'.webp?v=90" draggable="false">'}
 function sessions(){
  const ids=new Set(reports.map(a=>a.key))
  return reports.filter(a=>workouts(a).length).map(a=>a.when).concat([...new Map(historyRows().filter(x=>!ids.has(x.session)).map(x=>[x.session,x.when])).values()]).sort((a,b)=>a-b)
 }
 function hint(name,index,msg){return '<div class="palHint">'+img(name,index)+'<div><b>'+name+'</b><div>'+esc(msg)+'</div></div></div>'}
 let pool=[],pick=0
 function homeArt(n,status){
  if(mode()==='focus')return ''
  const logs=sessions(),last=logs.at(-1),dayPart=new Date().getHours()
  const pct=status.percent,rest=!n||home.waiting,finish=n&&pct===100&&!status.live,again=last!=null&&civil()-last>=7
  const name=chosen()
  const greeting=dayPart<11?'早安，一起唤醒身体吧':dayPart<18?'下午好，来活动一下吧':'晚上好，按自己的节奏练'
  let lines=rest?['我先眯一会儿，你也放松下','喝口水，给身体充充电','伸个懒腰，恢复也算训练']:finish?['今天的训练顺利完成','认真练完，值得庆祝','收工啦，辛苦你了']:pct?[name==='Vina'?'都练到这了，再来一组？':'已经开始了，稳稳往前','下一项也按自己的节奏','每次坚持都算数，继续吧']:again?['欢迎回来，慢慢找回节奏','从熟悉的动作重新开始','好久不见，一起热热身']: [name==='Poko'?greeting:cast[name][3],cast[name][4],home.r?'今天的计划，咱们一起练':'准备好了就从第一项开始']
  // Only matching exercises or neutral poses, including on repeated taps.
  const [neutral,legs,upper,cardio,breaks,win]={
   Poko:[[8,0,1],5,4,6,[7,10,8],[11,0,8]],
   Max:[[8,9,10],7,5,8,[9,8,0],[11,10,3]],
   Leo:[[7,4,10],6,7,5,[5,4,7],[11,10,8]],
   Mia:[[8,4,0],7,8,5,[9,8,0],[11,4,0]],
   Vina:[[9,4,8],6,5,9,[10,7,4],[11,9,2]],
   Bobo:[[11,8,0],10,9,10,[7,5,8],[11,8,0]]
  }[name]
  const parts=focusParts(home.title,home.ids)
  const motion=parts.includes('胸部')&&name==='Max'?6:
   parts.every(p=>['腿部','臀部','有氧'].includes(p))&&parts.some(p=>p!=='有氧')?legs:
   parts.length===1&&parts[0]==='有氧'?cardio:
   parts.some(p=>['二头','手臂','肩部'].includes(p))?upper:neutral[0]
  const poses=rest||status.live?.paused?breaks:finish?win:[...new Set([motion,...neutral])].slice(0,3)
  if(rest)lines=['放松一下，给身体充充电','休息也是训练的一部分','今天好好恢复']
  else if(status.live?.paused)lines=['已保留进度，准备好再继续','喝口水，放松一下','按自己的节奏来']
  else if(status.live)lines=status.percent===100?['全部完成，记得结束训练','干得漂亮','收工前核对一下记录']:['稳住节奏，一组一组来','动作质量比速度更重要','保持呼吸，继续加油']
  pool=poses.map((pose,i)=>({pose,name,msg:lines[i]}))
  pick=0
  return '<button class="palHero" aria-label="和'+name+'互动" onclick="buddy.tap(this)">'+poseHTML()+'</button>'
 }
 function poseHTML(){const a=pool[pick];return '<span class="palPose '+(a.name==='Bobo'&&a.pose===7?'sleep':a.pose===9?'tired':'')+'">'+img(a.name,a.pose)+'</span>'}
 function tap(b){
  pick=(pick+1+Math.floor(Math.random()*(pool.length-1)))%pool.length
  b.innerHTML=poseHTML()
  b.closest('section').querySelector('.palLine').textContent=pool[pick].msg
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{transform:'scale(1)'},{transform:'translateY(-5px) scale(1.045)'},{transform:'scale(1)'}],{duration:330})
 }
 let timeout
 function dismiss(){clearTimeout(timeout);$('palEvent')?.remove()}
 function event(name,pose,msg,cheer=true){
  dismiss()
  if(mode()==='focus'||!cheer&&!active())return
  const el=document.createElement('button')
  el.id='palEvent';el.onclick=dismiss;el.setAttribute('aria-label',msg+'，轻点跳过')
  el.innerHTML='<span class="palCast">'+(name==='all'?names.map(k=>img(k,cast[k][2][0])).join(''):img(name,pose))+'</span><strong>'+esc(msg)+'</strong><small>轻点跳过</small>'
  if(cheer)el.className='cheer'
  if(!cheer){el.tabIndex=-1;el.setAttribute('aria-label',msg)}
  ;(cheer?document.body:$('workout').querySelector('.palDemo')).append(el);timeout=setTimeout(dismiss,cheer?1750:1200)
 }
 function finish(a={},round=false){
  const ds=sessions(),num=ds.length,idx=goals.indexOf(num)
  const badge=idx>=0?' · 解锁「'+badges[idx]+'」':''
  const prior=ds.filter(n=>n<civil()).at(-1)
  if(round)event('all',0,'整轮训练完成！'+(a.rest?'':badge))
  else if(a.pr?.length)event('Max',11,'刷新个人纪录！'+badge)
  else if(num===1)event('Mia',4,'第一次训练完成！'+badge)
  else if(prior!=null&&civil()-prior>=7&&ds.filter(x=>x===civil()).length===1)event('Poko',8,'欢迎回来，重新出发！'+badge)
  else if(idx>=0)event(names[idx],cast[names[idx]][2][0],'累计训练 '+num+' 次'+badge)
  else event('Poko',11,'今天的努力已记下！')
 }
 function start(s){
  const cardio=muscle(s.moves[0])==='有氧'
  if(sessions().length===0||cardio)event('Mia',5,'热身开始，跟上自己的节奏',false)
  else event('Max',4,'稳稳发力，一组一组来',false)
 }
 function settings(){
  const count=sessions().length,name=chosen()
  return '<div class="panel palSettings"><h2>健身搭子</h2>'+line('<strong>'+name+' · Lv.'+(1+Math.floor(count/5))+'</strong>','累计训练 '+count+' 次')+
  '<progress max="5" value="'+count%5+'"></progress><small>再练 '+(5-count%5)+' 次升级 · 每 5 次一级</small>'+
  '<div class="palGrid">'+names.map((k,i)=>'<button aria-pressed="'+(k===name)+'" onclick="buddy.choose('+i+')">'+img(k,cast[k][0][0])+k+'</button>').join('')+'</div>'+
  '<label>陪伴模式<select onchange="buddy.change(this.value)">'+['active','simple','focus'].map((v,i)=>'<option value="'+v+'" '+(mode()===v?'selected':'')+'>'+['活跃 · 全程陪伴','简洁 · 首页和完成反馈','专注 · 隐藏角色与动效'][i]+'</option>').join('')+'</select></label>'+
  line('动作教学提示','<input type="checkbox" aria-label="动作教学提示" '+(tips()?'checked':'')+' onchange="buddy.teach(this.checked)">')+
  '<strong>角色成就</strong><div class="badges">'+goals.map((v,i)=>'<span class="'+(count>=v?'earned':'')+'">'+(count>=v?names[i]+' · '+badges[i]:v+' 次解锁')+'</span>').join('')+'</div></div>'
 }
 function choose(i){preferences.buddy=names[i];putPrefs();profileUI()}
 function change(v){preferences.company=v;putPrefs();dismiss();profileUI()}
 function teach(v){preferences.coach=v;putPrefs()}
 function library(n){
  if(!active()||!tips())return ''
  if(!n)return hint('Leo',1,favOnly?'点动作旁的心形按钮收藏。':'换个关键词，或试试其他器材。')
  return sessions().length<3?hint('Leo',7,'点动作看示范，先熟悉动作轨迹。'):''
 }
 function coach(m){
  if(!tips())return ''
  return active()&&sessions().length<3?hint('Leo',6,m.tip||'留意动作轨迹，保持呼吸。'):'<p>'+esc(m.tip)+'</p>'
 }
 function stats(n,sets){
  return active()?hint('Leo',9,n?'本期训练 '+n+' 次，逐组记录 '+sets+' 组。':'本期暂无记录，先去训练页选个动作吧。'):''
 }
 function completeMove(){
  const s=book.live,m=s.moves[s.index]
  if(!confirm('确认已完成「'+m.name+'」的所有剩余组？请先核对每组重量和次数。'))return
  if(m.rows.some(x=>Number(x.kg)>0&&/\d+\s*[–—~至-]\s*\d+/.test(x.reps)))return flash('请先填入实际次数')
  for(const x of m.rows)x.ok=true
  s.until=0;saveLive()
 }
 return {hero:homeArt,message:()=>pool[pick].msg,tap,settings,choose,change,teach,library,stats,coach,active,tips,img,start,finish,event,dismiss,completeMove,
 plan:()=>active()?hint('Vina',8,'先排好训练日，休息日也要留。'):'',
 empty:()=>active()?hint('Mia',8,'先选一套计划，或添加你喜欢的动作。'):'',
 rest:()=>active()?img('Bobo',5):''}
})()
