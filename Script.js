let viewEls=document.querySelectorAll('.view');
function go(v){document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));viewEls.forEach(s=>s.classList.toggle('show',s.id==='view-'+v));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>go(b.dataset.view));
function unlockAdmin(){let code=document.getElementById('adminCode').value.trim();if(code==='KittyPlevark'){document.getElementById('admin-lock').classList.add('hidden');document.getElementById('admin-panel').classList.remove('hidden');}else{document.getElementById('adminError').classList.remove('hidden');}}
function lockAdmin(){document.getElementById('admin-panel').classList.add('hidden');document.getElementById('admin-lock').classList.remove('hidden');document.getElementById('adminCode').value='';}
let names=[], mode='ganadoras', spinning=false;
function renderNames(){let list=document.getElementById('nameList');list.innerHTML='';names.forEach((n,i)=>{let d=document.createElement('div');d.className='chip';d.innerHTML=n+' <button onclick="removeName('+i+')">×</button>';list.appendChild(d);});document.getElementById('count').textContent=names.length+' nombres';}
function addName(){let inp=document.getElementById('nameInput');let v=inp.value.trim();if(!v)return;names.push(v);inp.value='';renderNames();}
function addBulk(){let inp=document.getElementById('bulkInput');let parts=inp.value.split(',').map(s=>s.trim()).filter(Boolean);names.push(...parts);inp.value='';renderNames();}
function removeName(i){names.splice(i,1);renderNames();}
function setMode(m){mode=m;document.getElementById('modeGanadoras').className='btn flex1 '+(m==='ganadoras'?'pink':'white');document.getElementById('modeEliminatorias').className='btn flex1 '+(m==='eliminatorias'?'pink':'white');}
function openRoulette(){document.getElementById('roulette').classList.remove('hidden');document.body.style.overflow='hidden';}
function closeRoulette(){document.getElementById('roulette').classList.add('hidden');document.body.style.overflow='';}
function clearAll(){names=[];renderNames();document.getElementById('winnersList').innerHTML='<p class="small">Aún no hay ganadoras.</p>';document.getElementById('eliminatedList').innerHTML='<p class="small">Aún no hay eliminadas.</p>';document.getElementById('result').textContent='¡Acá va a salir la ganadora!';document.getElementById('winnerBig').classList.add('hidden');}
function confetti(){let c=document.getElementById('confetti');c.innerHTML='';let colors=['pink','light','yellow'];for(let i=0;i<80;i++){let d=document.createElement('div');d.className='confetti '+colors[i%3];d.style.left=Math.random()*100+'%';d.style.animationDelay=(Math.random()*0.6)+'s';d.style.transform='rotate('+(Math.random()*360)+'deg)';c.appendChild(d);}setTimeout(()=>c.innerHTML='',3200);}
function spin(){if(spinning||names.length===0){alert('Agrega nombres primero 💖');return;}spinning=true;let wheel=document.getElementById('wheel');let deg=360*5+Math.floor(Math.random()*360);wheel.style.transform='rotate('+deg+'deg)';setTimeout(()=>{let idx=Math.floor(Math.random()*names.length);let picked=names[idx];let res=document.getElementById('result');let big=document.getElementById('winnerBig');
if(mode==='ganadoras'){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');document.getElementById('winnersList').innerHTML+='<p>🏆 '+picked+'</p>';confetti();}
else{ // eliminatorias
  if(names.length===2){let winner=names.find(n=>n!==picked);res.textContent='¡Ganadora final!';big.textContent='🎉 '+winner+' 🎉';big.classList.remove('hidden');document.getElementById('eliminatedList').innerHTML+='<p>💔 '+picked+'</p>';document.getElementById('winnersList').innerHTML+='<p>🏆 '+winner+'</p>';names=[];renderNames();confetti();}
  else if(names.length===1){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');confetti();}
  else{res.textContent='Eliminada: '+picked;big.classList.add('hidden');document.getElementById('eliminatedList').innerHTML+='<p>💔 '+picked+'</p>';names.splice(idx,1);renderNames();}
}
spinning=false;},3100);}
document.getElementById('nameInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addName();});
