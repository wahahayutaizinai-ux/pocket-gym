// Pocket Gym appearance. Only an explicit save changes the stored preference.
const appearance=(()=>{
 // Button, training card, body text, secondary text, links, progress, luminous accents
 const palettes=[
 ['青柠活力','B5FF1A 004D37 082F23 51645D 00734C 00AD64 C5FF43'],
 ['暗夜机能','E4FF00 10110E 171A0E 606453 596800 88A500 E4FF00'],
 ['深海蓝','2860FF 072CAC 071E5A 51628A 174DDB 1368FF 63F4FF'],
 ['日落橙','FF6924 922309 481504 805747 B93700 FF570F FFCB54'],
 ['薄荷清风','00EDBB 005258 003B3D 446B67 007065 00AA94 53FFDA'],
 ['梦境紫','8142FF 401399 300B65 695688 6D22DB 9036FF E2ADFF'],
 ['蜜桃粉','FF498C FF77AA 2B0A25 79405F C00054 F51474 4C0838'],
 ['极简黑白','101010 090909 090909 595959 101010 101010 FFFFFF']
 ].map(([name,hex])=>({name,colors:hex.split(' ').map(x=>'#'+x)}))
 const modes=['原色','浅色','深色','跟随系统'],key='pg-appearance-v1'
 const system=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement
 const rgb=c=>c.slice(1).match(/../g).map(x=>parseInt(x,16))
 const mix=(a,b,t)=>'#'+rgb(a).map((x,i)=>Math.round(x*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('')
 function lum(c){
  const [r,g,b]=rgb(c).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
  return .2126*r+.7152*g+.0722*b
 }
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)
 const white='#ffffff',black='#000000'
 function readable(c,bgs,min=4.6){
  const end=contrast(black,bgs[0])>contrast(white,bgs[0])?black:white
  for(let i=0;i<=100;i+=2){
   const v=mix(c,end,i/100)
   if(bgs.every(bg=>contrast(v,bg)>=min))return v
  }
  return end
 }
 function tokens(id,mode){
  let [primary,hero,text,muted,link,bar,shine]=palettes[id].colors
  const dark=mode===0?id===1:mode===2||mode===3&&system.matches
  const bg=dark?'#141414':'#f5f5f5',surface=dark?'#222222':white
  if(dark){
   text=white;muted='#c7c7c7'
   if(id===7)primary=white
  }
  const wash=dark?'#303030':'#eeeeee',bases=[bg,surface,wash]
  const accent=readable(dark?(id===6?hero:shine):link,bases),on=contrast(hero,primary)>=4.6?hero:contrast(white,primary)>contrast(black,primary)?white:black
  const glow=readable(shine,[hero]),success=dark?'#62db90':'#237143'
  const heroInk=id===6?'#270820':white
  return {'hero-button':id===6?'#FFF56B':primary,'hero-button-text':id===6?heroInk:on,primary,progress:readable(dark?primary:bar,bases,3.05),'on-primary':on,background:bg,surface,hero,'on-hero':heroInk,'hero-accent':glow,
   'hero-muted':mix(heroInk,hero,.09),'hero-track':mix(hero,id===6?white:shine,.24),'text-primary':text,
   'text-secondary':readable(muted,bases),border:dark?'#404040':'#dedede',wash,accent,
   'control-edge':readable(muted,bases,3.1),success,'success-fill':'#34c759',
   'success-soft':mix(surface,success,.1),warning:dark?'#ffca72':'#894a0b',
   error:dark?'#ff9e96':'#ac3028',white,'image-bg':'#efefef','color-scheme':dark?'dark':'light'}
 }
 let saved={id:0,mode:1},timeout
 try{
  const p=JSON.parse(localStorage.getItem(key))
  if(Number.isInteger(p?.id)&&palettes[p.id]&&Number.isInteger(p.mode)&&modes[p.mode])saved=p
 }catch{}
 const by=id=>document.getElementById(id)
 function paint(p,animate=true){
  const t=tokens(p.id,p.mode)
  if(animate){
   root.classList.add('changing-theme')
   clearTimeout(timeout);timeout=setTimeout(()=>root.classList.remove('changing-theme'),240)
  }
  for(const [k,v] of Object.entries(t))root.style.setProperty('--'+k,v)
  root.style.colorScheme=t['color-scheme']
  root.dataset.appearance=t['color-scheme']
  document.querySelector('meta[name=theme-color]').content=t.background
  if(by('appearanceName'))by('appearanceName').textContent=palettes[p.id].name
 }
 if(!saved.mode)saved={id:saved.id,mode:saved.id===1?2:1}
 paint(saved,false)
 function entry(){
  return '<h2>个性化设置</h2><button class="soft block" id="appearanceEntry" onclick="appearance.open()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>主题外观<small id="appearanceName">'+palettes[saved.id].name+'</small></button>'
 }
 const names=['青柠','机能','深海','日落','薄荷','梦紫','蜜桃','黑白']
 function update(){
  paint(saved)
  by('looks').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===saved.id))
  by('lookModes').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===saved.mode))
  by('lookStatus').textContent='已选择 · '+names[saved.id]
 }
 function open(){
  const d=by('appearanceDialog')
  d.innerHTML='<header><button aria-label="返回" onclick="appearance.close()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 4-8 8 8 8"/></svg></button><h2 tabindex="-1" autofocus id="lookTitle">主题外观</h2><button onclick="appearance.reset()">重置</button></header>'+
   '<h3>外观模式</h3><div id="lookModes" role="group" aria-label="外观模式">'+modes.slice(1).map((m,i)=>'<button onclick="appearance.mode('+(i+1)+')">'+m+'</button>').join('')+'</div>'+
   '<h3>主题颜色</h3><div id="looks" role="group" aria-label="主题颜色">'+palettes.map(({name,colors},i)=>'<button title="'+name+'" onclick="appearance.pick('+i+')">'+
   '<span class="lookDot" aria-hidden="true" style="--left:'+(i===7?'#fff':colors[0])+';--right:'+colors[1]+'"></span>'+names[i]+'</button>').join('')+'</div>'+
   '<div class="sampleTitle">主题预览</div><div class="sampleHero"><small>今日训练 · DAY 05</small><strong>肩部 &amp; 核心</strong><div>4个动作 · 12组</div><span>开始训练</span></div>'+
   '<div id="lookStatus" role="status"></div>'
  update();d.showModal();d.scrollTop=0
 }
 function change(next){
  try{localStorage.setItem(key,JSON.stringify(next))}
  catch{by('lookStatus').textContent='保存失败，请检查浏览器存储权限';return}
  saved=next;update()
 }
 system.addEventListener('change',()=>{if(saved.mode===3)paint(saved)})
 return {entry,open,close(){by('appearanceDialog').close()},mode(mode){change({...saved,mode})},
  pick(id){change({...saved,id})},reset(){change({id:0,mode:1})}}
})()
