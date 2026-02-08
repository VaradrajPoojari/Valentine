const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonZone = document.getElementById("buttonZone");
const loveNote = document.getElementById("loveNote");
const resetBtn = document.getElementById("resetBtn");

const launchConfetti = () => {
  const confetti = document.createElement("div");
  confetti.className = "confetti";

  for (let i = 0; i < 360; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${-30 - Math.random() * 20}vh`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.opacity = `${0.7 + Math.random() * 0.3}`;
    piece.style.transform = `translateY(-25vh) scale(${0.8 + Math.random() * 0.9}) rotate(45deg)`;
    confetti.appendChild(piece);
  }

  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 3000);
};

const moveNoButton = () => {
  const zoneRect = buttonZone.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = zoneRect.width - btnRect.width;
  const maxY = zoneRect.height - btnRect.height;

  const x = Math.max(0, Math.min(maxX, Math.random() * maxX));
  const y = Math.max(0, Math.min(maxY, Math.random() * maxY));

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
};

const showNote = () => {
  loveNote.classList.add("show");
  loveNote.setAttribute("aria-hidden", "false");
  launchConfetti();
};

const hideNote = () => {
  loveNote.classList.remove("show");
  loveNote.setAttribute("aria-hidden", "true");
};

const teaseNo = () => {
  moveNoButton();
  noBtn.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.05)" },
      { transform: "scale(1)" }
    ],
    { duration: 240, easing: "ease-out" }
  );
};

noBtn.addEventListener("mouseenter", teaseNo);
noBtn.addEventListener("focus", teaseNo);
noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  teaseNo();
});
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  teaseNo();
});

yesBtn.addEventListener("click", showNote);
resetBtn.addEventListener("click", () => {
  hideNote();
  moveNoButton();
});

window.addEventListener("load", () => {
  moveNoButton();
});
