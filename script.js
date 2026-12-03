let viewEls=document.querySelectorAll('.view');
function go(v){document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));viewEls.forEach(s=>s.classList.toggle('show',s.id==='view-'+v));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.nav-btn').forEach(b=>b.onclick=()=>go(b.dataset.view));
function unlockAdmin(){let code=document.getElementById('adminCode').value.trim();if(code==='KittyPlevark'){document.getElementById('admin-lock').classList.add('hidden');document.getElementById('admin-panel').classList.remove('hidden');}else{document.getElementById('adminError').classList.remove('hidden');}}
function lockAdmin(){document.getElementById('admin-panel').classList.add('hidden');document.getElementById('admin-lock').classList.remove('hidden');document.getElementById('adminCode').value='';}
let names=[], mode='ganadoras', spinning=false;
let COLORS=['#FF9EBB','#FFE88A','#FFC7D9','#FFD1E3','#FFF3A6','#FFB6CE','#FFFFFF','#FFD9E8'];
function renderNames(){
  let list=document.getElementById('nameList');list.innerHTML='';
  names.forEach((n,i)=>{let d=document.createElement('div');d.className='chip';d.textContent=n;let b=document.createElement('button');b.textContent='×';b.onclick=()=>removeName(i);d.appendChild(b);list.appendChild(d);});
  document.getElementById('count').textContent=names.length+' nombres';
  renderWheel(); renderPreview();
}
function renderPreview(){
  let p=document.getElementById('namesPreview'); if(!p) return;
  if(names.length===0){p.innerHTML='<p class="small">Agrega nombres y van a aparecer acá con su color 💖</p>';return;}
  p.innerHTML=names.map((n,i)=>'<span class="name-dot" style="background:'+COLORS[i%COLORS.length]+'">'+n+'</span>').join('');
}
function drawWheel(){
  let cv=document.getElementById('wheelCanvas'); if(!cv) return;
  let ctx=cv.getContext('2d'); let cx=160, cy=160, R=155;
  ctx.clearRect(0,0,320,320);
  if(names.length===0){ctx.fillStyle='#FFF0F5';ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill();ctx.fillStyle='#FF5A8A';ctx.font='700 28px Patrick Hand';ctx.textAlign='center';ctx.fillText('Agrega nombres',cx,cy-6);ctx.font='700 18px Patrick Hand';ctx.fillText('💖 para girar 💖',cx,cy+22);return;}
  let seg=Math.PI*2/names.length;
  names.forEach((n,i)=>{
    let a0=i*seg - Math.PI/2, a1=(i+1)*seg - Math.PI/2;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
    ctx.save();ctx.translate(cx,cy);ctx.rotate(a0+seg/2);ctx.textAlign='right';ctx.fillStyle='#222';ctx.font='700 16px Patrick Hand';
    let short=n.length>12? n.slice(0,12)+'…': n; ctx.fillText(short, R-14, 6);ctx.restore();
  });
}
function renderWheel(){drawWheel();}
function addName(){let inp=document.getElementById('nameInput');let v=inp.value.trim();if(!v)return;names.push(v);inp.value='';renderNames();}
function addBulk(){let inp=document.getElementById('bulkInput');let parts=inp.value.split(',').map(s=>s.trim()).filter(Boolean);if(!parts.length)return;names.push(...parts);inp.value='';renderNames();}
function removeName(i){names.splice(i,1);renderNames();}
function setMode(m){mode=m;document.getElementById('modeGanadoras').className='btn flex1 '+(m==='ganadoras'?'pink':'white');document.getElementById('modeEliminatorias').className='btn flex1 '+(m==='eliminatorias'?'pink':'white');}
function openRoulette(){document.getElementById('roulette').classList.remove('hidden');document.body.style.overflow='hidden';drawWheel();}
function closeRoulette(){document.getElementById('roulette').classList.add('hidden');document.body.style.overflow='';}
function clearAll(){names=[];renderNames();document.getElementById('winnersList').innerHTML='<p class="small">Aún no hay ganadoras.</p>';document.getElementById('eliminatedList').innerHTML='<p class="small">Aún no hay eliminadas.</p>';document.getElementById('result').textContent='¡Acá va a salir la ganadora!';document.getElementById('winnerBig').classList.add('hidden');}
function confetti(){let c=document.getElementById('confetti');c.innerHTML='';for(let i=0;i<100;i++){let d=document.createElement('div');d.className='confetti';d.style.left=Math.random()*100+'%';d.style.animationDelay=(Math.random()*0.6)+'s';d.style.background=['#FF9EBB','#FFC7D9','#FFE88A'][i%3];c.appendChild(d);}setTimeout(()=>c.innerHTML='',3400);}
function spin(){
  if(spinning||names.length===0){alert('Agrega nombres primero 💖');return;}spinning=true;
  let cv=document.getElementById('wheelCanvas');let deg=360*6+Math.floor(Math.random()*360);cv.style.transform='rotate('+deg+'deg)';
  setTimeout(()=>{
    let idx=Math.floor(Math.random()*names.length);let picked=names[idx];let res=document.getElementById('result');let big=document.getElementById('winnerBig');
    if(mode==='ganadoras'){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');let wl=document.getElementById('winnersList');if(wl.textContent.includes('Aún no hay'))wl.innerHTML='';wl.innerHTML+='<p>🏆 '+picked+'</p>';confetti();}
    else{
      if(names.length===2){let winner=names.find(n=>n!==picked);res.textContent='¡Ganadora final!';big.textContent='🎉 '+winner+' 🎉';big.classList.remove('hidden');let el=document.getElementById('eliminatedList');if(el.textContent.includes('Aún no hay'))el.innerHTML='';el.innerHTML+='<p>💔 '+picked+'</p>';let wl=document.getElementById('winnersList');if(wl.textContent.includes('Aún no hay'))wl.innerHTML='';wl.innerHTML+='<p>🏆 '+winner+'</p>';names=[];renderNames();confetti();}
      else if(names.length===1){res.textContent='¡Ganadora!';big.textContent='🎉 '+picked+' 🎉';big.classList.remove('hidden');confetti();}
      else{res.textContent='Eliminada: '+picked;big.classList.add('hidden');let el=document.getElementById('eliminatedList');if(el.textContent.includes('Aún no hay'))el.innerHTML='';el.innerHTML+='<p>💔 '+picked+'</p>';names.splice(idx,1);renderNames();}
    }
    spinning=false;
  },3500);
}
document.getElementById('nameInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addName();});
drawWheel(); renderPreview();
