import { describe, it, expect, vi } from "vitest";
import { cx, sumRow, slugify, pickRandom } from "./utils.js";

describe("cx", () => {
  it("joins truthy class names with a space", () => {
    expect(cx("a", "b", "c")).toBe("a b c");
  });

  it("drops falsy values (false, null, undefined, empty string)", () => {
    expect(cx("a", false, null, undefined, "", "b")).toBe("a b");
  });

  it("returns an empty string when nothing is truthy", () => {
    expect(cx(false, null, undefined)).toBe("");
  });
});

describe("sumRow", () => {
  it("sums numeric string values in an attendance row", () => {
    expect(sumRow({ male: "45", female: "60", youth: "30", children: "25" })).toBe(160);
  });

  it("treats empty or missing values as zero instead of NaN", () => {
    expect(sumRow({ male: "10", female: "", youth: undefined, children: "5" })).toBe(15);
  });

  it("returns 0 for an all-empty row", () => {
    expect(sumRow({ male: "", female: "", youth: "", children: "", visitors: "" })).toBe(0);
  });
});

describe("slugify", () => {
  it("lowercases and dot-separates a full name for a username", () => {
    expect(slugify("Comfort Asante")).toBe("comfort.asante");
  });

  it("strips punctuation and collapses repeated separators", () => {
    expect(slugify("  O'Brien   Mensah-Boateng ")).toBe("o.brien.mensah.boateng");
  });

  it("has no leading or trailing dot", () => {
    expect(slugify("---Ama---")).toBe("ama");
  });
});

describe("pickRandom", () => {
  it("returns exactly n items", () => {
    const pool = ["a", "b", "c", "d", "e"];
    expect(pickRandom(pool, 3)).toHaveLength(3);
  });

  it("never returns more items than the pool has", () => {
    const pool = ["a", "b"];
    expect(pickRandom(pool, 5)).toHaveLength(2);
  });

  it("does not mutate the original pool", () => {
    const pool = ["a", "b", "c"];
    const copy = [...pool];
    pickRandom(pool, 2);
    expect(pool).toEqual(copy);
  });

  it("only returns items that exist in the pool (no duplicates, no invented values)", () => {
    const pool = ["a", "b", "c", "d"];
    const result = pickRandom(pool, 4);
    expect(new Set(result).size).toBe(4);
    result.forEach((item) => expect(pool).toContain(item));
  });

  it("is deterministic when Math.random is stubbed (regression safety net)", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0);
    const pool = ["a", "b", "c", "d"];
    const result = pickRandom(pool, 4);
    expect(result).toEqual(["b", "c", "d", "a"]);
    spy.mockRestore();
  });
});
