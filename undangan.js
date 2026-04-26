document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("music");
  const btn = document.getElementById("playBtn");

  function openInvite(){
    document.getElementById("opening").style.display = "none";
    if(music) music.play();
  }

  // SCROLL ELEMENTS
  const els = document.querySelectorAll('.card, .schedule, .guest, .info');

  els.forEach(el=>{
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = '0.6s ease';
  });

  function reveal(){
    els.forEach(el=>{
      const top = el.getBoundingClientRect().top;
      if(top < window.innerHeight - 80){
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  window.addEventListener("scroll", () => {

    reveal();

    // progress bar
    let scroll = window.scrollY;
    let height = document.body.scrollHeight - window.innerHeight;
    let percent = (scroll / height) * 100;

    const progress = document.getElementById("progress");
    if(progress) progress.style.width = percent + "%";

    // parallax
    const hero = document.querySelector('.hero');
    if(hero){
      hero.style.backgroundPositionY = window.scrollY * 0.5 + 'px';
    }

  });

  reveal();

  // MUSIC CONTROL
  let isPlaying = false;

  if(btn && music){
    btn.addEventListener("click", () => {
      if (!isPlaying) {
        music.play();
        btn.innerHTML = "<i class='bx bx-pause'></i>";
      } else {
        music.pause();
        btn.innerHTML = "<i class='bx bx-play'></i>";
      }
      isPlaying = !isPlaying;
    });
  }

  // WA
  window.kirimWA = function(){
    let nama = document.querySelector("input[type=text]").value;
    let tamu = document.querySelector("input[type=number]").value;

    let url = `https://wa.me/628xxxxxxx?text=Halo, saya ${nama} akan hadir dengan ${tamu} orang`;
    window.open(url, "_blank");
  }

  // expose function
  window.openInvite = openInvite;
});