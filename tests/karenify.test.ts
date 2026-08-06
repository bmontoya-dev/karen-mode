import { describe, it, expect } from "vitest";
import { karenify } from "../src/index";
import { templates } from "../src/templates";

describe("karenify", () => {
  it("should return a string", () => {
    const result = karenify("test issue");
    expect(typeof result).toBe("string");
  });

  it("should include the original message in the output", () => {
    const message = "connection timeout";
    const result = karenify(message);
    expect(result).toContain(message);
  });

  it("should use default mode when no mode is specified", () => {
    const result = karenify("something broke");
    const matchesDefault = templates.default.some((t) =>
      result === t.replace(/{issue}/g, "something broke")
    );
    expect(matchesDefault).toBe(true);
  });

  it("should use passive mode when specified", () => {
    const result = karenify("slow query", "passive");
    const matchesPassive = templates.passive.some((t) =>
      result === t.replace(/{issue}/g, "slow query")
    );
    expect(matchesPassive).toBe(true);
  });

  it("should use yelp mode when specified", () => {
    const result = karenify("bad service", "yelp");
    const matchesYelp = templates.yelp.some((t) =>
      result === t.replace(/{issue}/g, "bad service")
    );
    expect(matchesYelp).toBe(true);
  });

  it("should handle empty string", () => {
    const result = karenify("");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  it("should return different results sometimes (randomness)", () => {
    const results = new Set<string>();
    for (let i = 0; i < 50; i++) {
      results.add(karenify("test"));
    }
    expect(results.size).toBeGreaterThan(1);
  });
});
