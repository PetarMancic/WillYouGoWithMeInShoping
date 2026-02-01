const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const title = document.querySelector("h1");
const title2 = document.getElementById("subtitle");
const heartsContainer = document.getElementById("hearts");

let yesScale = 1;

noBtn.addEventListener("click", () => {
  yesScale += 5;
  yesBtn.style.transform = `scale(${yesScale})`;
  title2.classList.add("show");
  noBtn.style.display = "none";

  const moveUp = Math.min((yesScale - 4) * 80, 250);
  title.style.transform = `translateY(-${moveUp}px)`;
  title2.style.transform = `translateY(-${moveUp}px)`;
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});

// ❤️ hover srca
yesBtn.addEventListener("mouseenter", () => {
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.innerText = "❤️";

    heart.style.left = Math.random() * 60 + "px";
    heart.style.top = "0px";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 1200);
  }
});
