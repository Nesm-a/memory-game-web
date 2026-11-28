const assert = require("assert");
const { Memory, shuffle } = require("./game");
const noShuffle = () => 0.999;       // keeps order stable enough for the test
const g = new Memory(["a", "b"], noShuffle);
assert.strictEqual(g.cards.length, 4);
const pair = g.cards.filter(c => c.s === "a");
assert.strictEqual(g.flip(pair[0].id), "first");
assert.strictEqual(g.flip(pair[0].id), "ignored");        // same card again
assert.strictEqual(g.flip(pair[1].id), "match");
const other = g.cards.filter(c => c.s === "b");
g.flip(other[0].id); g.flip(other[1].id);
assert.ok(g.won());
assert.deepStrictEqual(shuffle([1, 2, 3]).sort(), [1, 2, 3]);
console.log("ok");
