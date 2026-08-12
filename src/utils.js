// Pure, framework-free helpers. Kept separate from App.jsx so they can be
// unit tested directly (see src/utils.test.js) without rendering React.

export function cx(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

export function sumRow(row) {
  return Object.values(row).reduce((total, value) => total + (parseInt(value, 10) || 0), 0);
}

export function slugify(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/(^\.|\.$)/g, "");
}

// Fisher-Yates shuffle, then take the first n. Pure function: given the same
// pool and a stubbed Math.random it is deterministic, which is what makes it
// unit-testable (see utils.test.js).
export function pickRandom(pool, n) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
}
