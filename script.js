const modal = document.getElementById("letterModal");
const openButton = document.getElementById("surpriseBtn");
const closeButton = document.getElementById("closeBtn");
const backdrop = document.getElementById("closeBackdrop");
const confettiButton = document.getElementById("confettiBtn");
const hint = document.getElementById("hint");

function openLetter() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  closeButton.focus();
}

function closeLetter() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  openButton.focus();
}

openButton.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
backdrop.addEventListener("click", closeLetter);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("show")) {
    closeLetter();
  }
});

function celebrate() {
  const symbols = ["✦", "✿", "♡", "•"];
  const colors = ["#d89b91", "#c5a76a", "#668c7d", "#e6c7a4", "#a9bcae"];

  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.fontSize = `${10 + Math.random() * 12}px`;
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 3300);
  }

  hint.textContent = "A little celebration for a wonderful instructor! ♡";
}

confettiButton.addEventListener("click", celebrate);
