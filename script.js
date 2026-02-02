const btn = document.getElementById("openBtn");
const flap = document.querySelector(".flap");
const letter = document.querySelector(".letter");
const heartsContainer = document.querySelector(".hearts");
const bgHearts = document.getElementById("bgHearts");
const yesBtn = document.getElementById("yesBtn");
const finalMessage = document.getElementById("finalMessage");

btn.addEventListener("click", () => {
  // Abrir sobre
  flap.style.transform = "rotateX(180deg)";
  letter.style.bottom = "10px";

  // Mostrar corazones de fondo
  bgHearts.classList.add("show");

  // Corazones que salen del sobre
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 280 + "px";
    heart.style.bottom = "90px";
    heart.style.fontSize = Math.random() * 18 + 14 + "px";
    heart.style.color = "#c4002f";
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 2200);
  }

  btn.style.display = "none";

  // Mostrar botón final tras un pequeño delay
  setTimeout(() => {
    yesBtn.style.display = "inline-block";
  }, 1200);
});

yesBtn.addEventListener("click", () => {
  yesBtn.style.display = "none";
  finalMessage.style.display = "block";

  // Explosión final de corazones 💥❤️
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "0px";
    heart.style.fontSize = Math.random() * 22 + 16 + "px";
    heart.style.color = "#ff003c";
    heart.style.position = "fixed";
    heart.style.animation = "floatUp 2.5s ease forwards";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2500);
  }
});
