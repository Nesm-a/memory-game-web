const symbols = ["🐱", "🌙", "🍉", "⚽", "🚀", "🎧"];
let game = new Memory(symbols);
const board = document.getElementById("board");
const info = document.getElementById("info");

function draw() {
  board.innerHTML = "";
  game.cards.forEach(c => {
    const b = document.createElement("button");
    b.className = "card" + (c.up || c.matched ? " up" : "");
    b.textContent = c.up || c.matched ? c.s : "?";
    b.onclick = () => {
      const r = game.flip(c.id);
      draw();
      if (r === "miss") setTimeout(() => { game.closeOpen(); draw(); }, 700);
    };
    board.appendChild(b);
  });
  info.textContent = game.won() ? `Done in ${game.moves} moves!` : `Moves: ${game.moves}`;
}
document.getElementById("reset").onclick = () => { game = new Memory(symbols); draw(); };
draw();
