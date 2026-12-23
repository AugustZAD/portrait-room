const el=id=>document.getElementById(id),panel=el('panel'),sections=[...panel.querySelectorAll('.sec')],dock=el('dock')
let active=-1
function openTab(i){
 active=i
 panel.hidden=i<0
 for(const [k,b] of [...dock.children].entries()){
  b.classList.toggle('on',k===i)
  b.setAttribute('aria-expanded',String(k===i))
 }
 sections.forEach((s,j)=>s.hidden=i<0||![[0],[1],[5],[2,3],[4],[6]][i].includes(j))
 panel.scrollTop=0
}
for(const name of ['角色','换装','表情','动作','配音','画面']){
 const i=dock.childElementCount,b=document.createElement('button')
 b.textContent=name;b.onclick=()=>openTab(i===active?-1:i);dock.append(b)
}
openTab(-1)
el('stage').addEventListener('click',e=>{if(active>=0){e.stopImmediatePropagation();openTab(-1)}},true)
panel.addEventListener('click',e=>{if(e.target.closest('[data-char],[data-outfit]'))openTab(-1)})
function sync(){
 const c=panel.querySelector('[data-char].on')
 if(!c)return
 el('current').textContent=c.textContent
 const u=new URL(location.href)
 u.searchParams.set('who',c.dataset.char)
 const o=panel.querySelector('[data-outfit].on')
 if(o)u.searchParams.set('outfit',o.dataset.outfit)
 if(u.href!==location.href)history.replaceState(null,'',u)
}
new MutationObserver(sync).observe(panel,{subtree:true,attributeFilter:['class']})
for(const [id,n]of [['prev',-1],['forward',1]])el(id).onclick=()=>{
 const all=[...panel.querySelectorAll('[data-char]')],i=all.findIndex(b=>b.classList.contains('on'))
 if(i>=0)all[(i+n+all.length)%all.length].click()
}
el('current').onclick=()=>openTab(active===0?-1:0)
