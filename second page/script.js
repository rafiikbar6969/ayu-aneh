"use strict";

const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");

const MAX_IMAGES = 5;

let play = true;
let noCount = 0;

yesButton.addEventListener("click", handleYesClick);

noButton.addEventListener("click", function () {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex);
    resizeYesButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) {
      play = false;
    }
  }
});

function handleYesClick() {
  titleElement.innerHTML = "gitu dong, ini baru FANS MU";
  changeImage("yes");

  // kosongkan tombol lama
  buttonsContainer.innerHTML = "";

  // buat tombol lanjut
  const lanjutBtn = document.createElement("button");
  lanjutBtn.textContent = "Lanjut 😎";
  lanjutBtn.classList.add("btn", "btn--yes");

  // event klik tombol lanjut
  lanjutBtn.addEventListener("click", function () {
    window.location.href = "../third page/index.html";
  });

  // tambahkan ke container
  buttonsContainer.appendChild(lanjutBtn);
}

function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  const newFontSize = fontSize * 1.6;

  yesButton.style.fontSize = `${newFontSize}px`;
}

function generateMessage(noCount) {
  const messages = [
    "No",
    "Ini masa ga mirip mb jordan?",
    "Yang bener lu ah",
    "Serius LU gua ga mirip?",
    "Sakit hati gua nih",
    "sedih gua 🥺",
  ];

  const messageIndex = Math.min(noCount, messages.length - 1);
  return messages[messageIndex];
}

function changeImage(image) {
  catImg.src = `img/cat-${image}.jpg`;
}

function updateNoButtonText() {
  noButton.innerHTML = generateMessage(noCount);
}
