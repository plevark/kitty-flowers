// KITTY FLOWERS - EVENTO - CALENDARIO ADVIENTO
// Prueba: sin tiempo, todos se pueden abrir. Puerta = imagen. Adentro = Próximamente. Día 1-8 con X.
const ADVENT_DAYS = [
  { dia: 1,  img: "https://i.postimg.cc/CM6235VX/IMG-20261208-WA3414.jpg" },
  { dia: 2,  img: "https://i.postimg.cc/sf0LkxR8/IMG-20261208-WA6039.jpg" },
  { dia: 3,  img: "https://i.postimg.cc/T2Hsz1XC/IMG-20261208-WA8281.jpg" },
  { dia: 4,  img: "https://i.postimg.cc/RCbYkhzR/IMG-20261208-WA0397.jpg" },
  { dia: 5,  img: "https://i.postimg.cc/rsbYxnJr/IMG-20261208-WA0149.jpg" },
  { dia: 6,  img: "https://i.postimg.cc/d3XSrHB1/IMG-20261208-WA1750.jpg" },
  { dia: 7,  img: "https://i.postimg.cc/vTjSfqzG/IMG-20261208-WA7001.jpg" },
  { dia: 8,  img: "https://i.postimg.cc/8c3nMKHG/IMG-20261208-WA8698.jpg" },
  { dia: 9,  img: "https://i.postimg.cc/3NWcy5g5/IMG-20261208-WA6080.jpg" },
  { dia: 10, img: "https://i.postimg.cc/0jrB6Rpg/IMG-20261208-WA8628.jpg" },
  { dia: 11, img: "https://i.postimg.cc/mDLqsFkt/7-sin-titulo-20261208180553.png" },
  { dia: 12, img: "https://i.postimg.cc/brdBGc1F/IMG-20261208-WA9532.jpg" },
  { dia: 13, img: "https://i.postimg.cc/wvqPpsM6/IMG-20261208-WA5712.jpg" },
  { dia: 14, img: "https://i.postimg.cc/kGDpV3Wf/IMG-20261208-WA5729.jpg" },
  { dia: 15, img: "https://i.postimg.cc/brdBGc1x/IMG-20261208-WA9666.jpg" },
  { dia: 16, img: "https://i.postimg.cc/90zn45yG/IMG-20261208-WA2926.jpg" },
  { dia: 17, img: "https://i.postimg.cc/5yjRHd88/IMG-20261208-WA5490.jpg" },
  { dia: 18, img: "https://i.postimg.cc/TwtsYY5Q/IMG-20261208-WA7585.jpg" },
  { dia: 19, img: "https://i.postimg.cc/85p3SrcC/IMG-20261208-WA3990.jpg" },
  { dia: 20, img: "https://i.postimg.cc/V6KhLL0v/IMG-20261208-WA3676.jpg" },
  { dia: 21, img: "https://i.postimg.cc/rmfHFFRw/IMG-20261208-WA8342.jpg" },
  { dia: 22, img: "https://i.postimg.cc/hj2YPPQD/IMG-20261208-WA0795.jpg" },
  { dia: 23, img: "https://i.postimg.cc/PxXcj8JJ/IMG-20261208-WA3125.jpg" },
  { dia: 24, img: "https://i.postimg.cc/TwdS6W1h/IMG-20261208-WA6283.jpg" },
];
function buildAdvent() {
  let grid = document.getElementById('adventGrid');
  if (!grid) return;
  grid.innerHTML = '';
  ADVENT_DAYS.forEach((d) => {
    let yaPaso = d.dia <= 8;
    let door = document.createElement('div');
    door.className = 'advent-door' + (yaPaso ? ' pasado' : '');
    door.onclick = () => door.classList.toggle('open');
    door.innerHTML = `
      <div class="advent-inside">
        <span style="font-size:34px">🎁</span>
        <p class="advent-inside-text">Día ${d.dia}<br><b>Próximamente 💖</b><br><small>Apenas estamos empezando</small></p>
      </div>
      <div class="advent-cover">
        <img src="${d.img}" alt="Día ${d.dia}" loading="lazy">
        ${yaPaso ? '<div class="advent-x">✕</div>' : ''}
        <span class="advent-tap">Toca para abrir ✨</span>
      </div>`;
    grid.appendChild(door);
  });
}
document.addEventListener('DOMContentLoaded', buildAdvent);
buildAdvent();
