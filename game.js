function shuffle(arr, rand = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

class Memory {
  constructor(symbols, rand) {
    this.cards = shuffle([...symbols, ...symbols], rand).map((s, i) => ({ id: i, s, up: false, matched: false }));
    this.open = [];
    this.moves = 0;
  }
  flip(id) {
    const c = this.cards[id];
    if (c.up || c.matched || this.open.length === 2) return "ignored";
    c.up = true; this.open.push(c);
    if (this.open.length < 2) return "first";
    this.moves++;
    const [a, b] = this.open;
    if (a.s === b.s) { a.matched = b.matched = true; this.open = []; return "match"; }
    return "miss";
  }
  closeOpen() { this.open.forEach(c => (c.up = false)); this.open = []; }
  won() { return this.cards.every(c => c.matched); }
}

if (typeof module !== "undefined") module.exports = { Memory, shuffle };
