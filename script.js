let viewEls=document.querySelectorAll('.view');
function go(v){document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));viewEls.forEach(s=>s.classList.toggle('show',s.id==='view-'+v));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>go(b.dataset.view));
function unlockAdmin(){let code=document.getElementById('adminCode').value.trim();if(code==='KittyPlevark'){document.getElementById('admin-lock').classList.add('hidden');document.getElementById('admin-panel').classList.remove('hidden');}else{document.getElementById('adminError').classList.remove('hidden');}}
function lockAdmin(){document.getElementById('admin-panel').classList.add('hidden');document.getElementById('admin-lock').classList.remove('hidden');document.getElementById('adminCode').value='';}
let names=[], mode='ganadoras', spinning=false;
function renderNames(){
  let list=document.getElementById('nameList');list.innerHTML='';
  names.forEach((n,i)=>{let d=document.createElement('div');d.className='chip';d.textContent=n;let b=document.createElement('button');b.textContent='×';b.onclick=()=>removeName(i);d.appendChild(b);list.appendChild(d);});
  document.getElementById('count').textContent=names.length+' nombres';
  renderWheel();
}
function renderWheel(){
  let wheel=document.getElementById('wheel');
  wheel.querySelectorAll('.wheel-label').forEach(e=>e.remove());
  if(names.length===0){wheel.style.background='#fff';document.getElementById('wheelText').textContent='🎡';return;}
  document.getElementById('wheelText').textContent='★';
  let colors=['#FF9EBB','#FFFFFF','#FFE88A','#FFC7D9','#FFFDF8','#FFFFFF'];
  let seg=360/names.length; let grad=[];
  for(let i=0;i<names.length;i++){let c=colors[i%colors.length];grad.push(c+' '+(i*seg)+'deg '+((i+1)*seg)+'deg');}
  wheel.style.background='conic-gradient('+grad.join(',')+')';
  names.forEach((n,i)=>{
    let s=document.createElement('div');s.className='wheel-label';
    let short=n.length>10? n.slice(0,10)+'…' : n;
    s.textContent=short;
    s.style.transform='rotate('+(i*seg + seg/2)+'deg) translateX(18px) translateY(-50%)';
    if(i*seg+seg/2>90 && i*seg+seg/2<270){s.style.transform+=' rotate(180deg)';}
    wheel.appendChild(s);
  });
}
function addName(){let inp=document.getElementById('nameInput');let v=inp.value.trim();if(!v)return;names.push(v);inp.value='';renderNames();}
function addBulk(){let inp=document.getElementById('bulkInput');let parts=inp.value.split(',').map(s=>s.trim()).filter(Boolean);if(!parts.length)return;names.push(...parts);inp.value='';renderNames();}
function removeName(i){names.splice(i,1);renderNames();}
function setMode(m){mode=m;document.getElementById('modeGanadoras').className='btn flex1 '+(m==='ganadoras'?'pink':'white');document.getElementById('modeEliminatorias').className='btn flex1 '+(m==='eliminatorias'?'pink':'white');}
function openRoulette(){document.getElementById('roulette').classList.remove('hidden');document.body.style.overflow='hidden';renderWheel();}
function closeRoulette(){document.getElementById('roulette').classList.add('hidden');document.body.style.overflow='';}
function clearAll(){names=[];renderNames();document.getElementById('winnersList').innerHTML='<p class="small">Aún no hay ganadoras.</p>';document.getElementById('eliminatedList').innerHTML='<p class="small">Aún no hay eliminadas.</p>';document.getElementById('result').textContent='¡Acá va a salir la ganadora!';document.getElementById('winnerBig').classList.add('hidden');}
function confetti(){let c=document.getElementById('confetti');c.innerHTML='';let colors=['pink','light','yellow'];for(let i=0;i<90;i++){let d=document.createElement('div');d.className='confetti '+colors[i%3];d.style.left=Math.random()*100+'%';d.style.animationDelay=(Math.random()*0.6)+'s';c.appendChild(d);}setTimeout(()=>c.innerHTML='',3300);}
function spin(){if(spinning||names.length===0){alert('Agrega nombres primero 💖');return;}spinning=true;document.getElementById('spinBtn').disabled=true;let wheel=document.getElementById('wheel');let deg=360*6+Math.floor(Math.random()*360);wheel.style.transform='rotate('+deg+'deg)';setTimeout(()=>{let idx=Math.floor(Math.random()*names.length);let picked=names[idx];let res=document.getElementById('result');let big=document.getElementById('winnerBig');
if(mode==='ganadoras'){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');let wl=document.getElementById('winnersList');if(wl.textContent.includes('Aún no hay'))wl.innerHTML='';wl.innerHTML+='<p>🏆 '+picked+'</p>';confetti();}
else{
  if(names.length===2){let winner=names.find(n=>n!==picked);res.textContent='¡Ganadora final!';big.textContent='🎉 '+winner+' 🎉';big.classList.remove('hidden');let el=document.getElementById('eliminatedList');if(el.textContent.includes('Aún no hay'))el.innerHTML='';el.innerHTML+='<p>💔 '+picked+'</p>';let wl=document.getElementById('winnersList');if(wl.textContent.includes('Aún no hay'))wl.innerHTML='';wl.innerHTML+='<p>🏆 '+winner+'</p>';names=[];renderNames();confetti();}
  else if(names.length===1){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');confetti();}
  else{res.textContent='Eliminada: '+picked;big.classList.add('hidden');let el=document.getElementById('eliminatedList');if(el.textContent.includes('Aún no hay'))el.innerHTML='';el.innerHTML+='<p>💔 '+picked+'</p>';names.splice(idx,1);renderNames();}
}
spinning=false;document.getElementById('spinBtn').disabled=false;},3300);}
document.getElementById('nameInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addName();});
renderWheel();
