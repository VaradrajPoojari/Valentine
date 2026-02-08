const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonZone = document.getElementById("buttonZone");
const loveNote = document.getElementById("loveNote");
const resetBtn = document.getElementById("resetBtn");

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
