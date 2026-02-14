const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const mainScreen = document.getElementById("main-screen");
const messageScreen = document.getElementById("message-screen");

yesBtn.addEventListener("click", () => {
    mainScreen.classList.add("hidden");
    messageScreen.classList.remove("hidden");
});

noBtn.addEventListener("mouseover", () => {
    // cuando pasa el mouse sobre NO, se mueve
    const randomX = Math.random() * 300 - 150;
    const randomY = Math.random() * 300 - 150;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});
