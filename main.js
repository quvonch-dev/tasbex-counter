const counter = document.getElementById("counter");
const winMessage = document.getElementById("winMessage");
const upButton = document.getElementById("upButton");
const downButton = document.getElementById("downButton");
const resetButton = document.getElementById("resetButton");

let count = 0;
const finishNumber = 99;

function updateUI() {
  counter.textContent = count;

  if (count === finishNumber) {
    winMessage.style.display = "block";
    upButton.disabled = true;
  } else {
    winMessage.style.display = "none";
    upButton.disabled = false;
  }

  if (count === 0) {
    downButton.disabled = true;
  } else {
    downButton.disabled = false;
  }
}

upButton.addEventListener("click", function () {
  if (count < finishNumber) {
    count++;
    updateUI();
  }
});

downButton.addEventListener("click", function () {
  if (count > 0) {
    count--;
    updateUI();
  }
});

resetButton.addEventListener("click", function () {
  count = 0;
  updateUI();
});

updateUI();