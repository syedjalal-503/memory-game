const emojis = ["🍎","🍌","🍇","🍉","🍍","🥭"];
let cards = [...emojis, ...emojis]; // duplicate

cards.sort(() => 0.5 - Math.random());

const game = document.getElementById("game");
const statusText = document.getElementById("status");

let first = null;
let second = null;
let lock = false;
let matches = 0;

cards.forEach((emoji, index) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.emoji = emoji;

  card.onclick = () => {
    if (lock || card.classList.contains("flipped")) return;

    card.innerText = emoji;
    card.classList.add("flipped");

    if (!first) {
      first = card;
    } else {
      second = card;
      lock = true;

      if (first.dataset.emoji === second.dataset.emoji) {
        first.classList.add("matched");
        second.classList.add("matched");
        matches++;

        resetTurn();

        if (matches === emojis.length) {
          statusText.innerText = "🎉 You Win!";
        }
      } else {
        setTimeout(() => {
          first.innerText = "";
          second.innerText = "";
          first.classList.remove("flipped");
          second.classList.remove("flipped");
          resetTurn();
        }, 800);
      }
    }
  };

  game.appendChild(card);
});

function resetTurn() {
  first = null;
  second = null;
  lock = false;
}