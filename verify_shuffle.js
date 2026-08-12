// Standalone verification script for the pickRandom() Fisher-Yates shuffle,
// used because this sandbox has no network access to install Vitest.
// Run with: node verify_shuffle.js
function pickRandom(pool, n) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}

Math.random = () => 0; // stub for a deterministic trace
const result = pickRandom(["a", "b", "c", "d"], 4);
console.log("Result:", result.join(","));
console.log("Expected: b,c,d,a");
console.log(result.join(",") === "b,c,d,a" ? "PASS" : "FAIL");
