// Pocket Gym appearance. Only an explicit save changes the stored preference.
const appearance=(()=>{
 const palettes=[
 ['青柠活力','BEFA63 14271F F1F3EC FFFFFF 14271F 748276'],
 ['暗夜机能','D5FF40 252C24 101310 1D231E F1F5EF A0AA9D'],
 ['深海蓝','4169ED 192D5C EFF3FC FFFFFF 192D5C 75839D'],
 ['日落橙','FF7847 472B23 FFF4ED FFFFFF 472B23 987F73'],
 ['薄荷清风','64DFC2 17483F EDF8F5 FFFFFF 17483F 718F86'],
 ['梦境紫','9275F5 352653 F5F1FC FFFFFF 352653 8C80A2'],
 ['蜜桃粉','F4A5B8 633748 FFF1F4 FFFFFF 633748 9D7885'],
 ['极简黑白','242424 242424 F2F2F2 FFFFFF 242424 808080']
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
  let [primary,hero,bg,surface,text,muted]=palettes[id].colors
  const dark=mode===0?id===1:mode===2||mode===3&&system.matches
  if(dark&&id!==1){
   bg=mix('#0b0d10',hero,.24);surface=mix('#191b1f',hero,.29)
   text=mix(white,primary,.075);muted=mix('#bfc5c6',primary,.13)
   primary=id===7?'#eeeeee':mix(primary,white,.14)
  }else if(!dark&&id===1){
   bg='#f2f4ec';surface=white;text=hero;muted='#667061'
  }
  const wash=mix(surface,text,dark ? .065:.055),bases=[bg,surface,wash]
  const accent=readable(primary,bases),on=contrast(hero,primary)>=4.6?hero:contrast(white,primary)>contrast(black,primary)?white:black
  const glow=readable(primary,[hero]),success=dark?'#62db90':'#237143'
  return {primary,'on-primary':on,background:bg,surface,hero,'on-hero':white,'hero-accent':glow,
   'hero-muted':mix(white,hero,.16),'hero-track':mix(hero,white,.18),'text-primary':text,
   'text-secondary':readable(muted,bases),border:mix(surface,text,.16),wash,accent,
   'control-edge':readable(muted,bases,3.1),success,'success-fill':'#34c759',
   'success-soft':mix(surface,success,.1),warning:dark?'#ffca72':'#894a0b',
   error:dark?'#ff9e96':'#ac3028',white,'image-bg':'#efefef','color-scheme':dark?'dark':'light'}
 }
 let saved={id:0,mode:0},draft=null,timeout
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
  document.querySelector('meta[name=theme-color]').content=t.background
  if(by('appearanceName'))by('appearanceName').textContent=palettes[p.id].name
 }
 paint(saved,false)
 function entry(){
  return '<h2>个性化设置</h2><button class="soft block" id="appearanceEntry" onclick="appearance.open()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>主题外观<small id="appearanceName">'+palettes[(draft||saved).id].name+'</small></button>'
 }
 function update(){
  paint(draft)
  by('looks').querySelectorAll('button').forEach((b,i)=>{
   const t=tokens(i,draft.mode)
   b.setAttribute('aria-pressed',i===draft.id)
   for(const k of ['primary','background','hero','surface','text-primary','hero-accent','text-secondary'])
    b.style.setProperty('--mini-'+k,k==='text-secondary'&&draft.mode===0?palettes[i].colors[5]:t[k])
  })
  by('lookModes').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===draft.mode))
  by('lookStatus').textContent=palettes[draft.id].name+' · '+modes[draft.mode]
 }
 function open(){
  document.querySelector('.previewReturn')?.remove()
  draft??={...saved}
  const d=by('appearanceDialog')
  d.innerHTML='<header><h2 tabindex="-1" autofocus id="lookTitle">主题外观</h2><button onclick="appearance.preview()">预览首页</button><button type="button" onclick="appearance.reset()">恢复默认</button></header>'+
   '<div id="lookModes">'+modes.map((m,i)=>'<button onclick="appearance.mode('+i+')">'+m+'</button>').join('')+'</div>'+
   '<div id="looks">'+palettes.map(({name},i)=>'<button aria-label="'+name+'" onclick="appearance.pick('+i+')">'+
   '<span class="mini" aria-hidden="true"><i></i><i></i><i></i></span><span class="lookName">'+name+'</span><span class="swatches" aria-hidden="true">'+
   ['primary','hero','background','surface','text-primary','text-secondary'].map(k=>'<i style="background:var(--mini-'+k+')"></i>').join('')+'</span></button>').join('')+'</div>'+
   '<div class="lookActions"><small role="status" id="lookStatus"></small><div class="fields"><button class="soft" onclick="appearance.cancel()">取消预览</button><button class="primary" onclick="appearance.save()">应用主题</button></div></div>'
  d.oncancel=e=>{e.preventDefault();cancel()}
  update();d.showModal();d.scrollTop=0
 }
 function cancel(){draft=null;paint(saved);by('appearanceDialog').close()}
 function save(){
  try{localStorage.setItem(key,JSON.stringify(draft))}
  catch{by('lookStatus').textContent='保存失败，请检查浏览器存储权限';return}
  saved=draft;draft=null;by('appearanceDialog').close()
 }
 system.addEventListener('change',()=>draft?update():paint(saved))
 function preview(){
  const d=by('appearanceDialog'),scroll=d.scrollTop
  d.close();show(0)
  const back=document.createElement('button')
  back.className='previewReturn'
  back.textContent='返回主题设置'
  back.onclick=()=>{back.remove();show(4);open();d.scrollTop=scroll}
  document.body.append(back);back.focus({preventScroll:true})
 }
 return {entry,open,cancel,save,preview,mode(mode){draft.mode=mode;update()},pick(id){draft.id=id;update()},
  reset(){draft={id:0,mode:0};update()}}
})()
