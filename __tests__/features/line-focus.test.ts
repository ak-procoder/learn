import { parseLineRanges } from "@/features/markdown/line-focus";

describe("parseLineRanges", () => {
  test("parses single lines and ranges", () => {
    expect([...parseLineRanges("{1,3-5}")]).toEqual([1, 3, 4, 5]);
  });

  test("ignores malformed or empty specs", () => {
    expect(parseLineRanges(undefined).size).toBe(0);
    expect(parseLineRanges("no braces").size).toBe(0);
    expect([...parseLineRanges("{0, x, 5-3, 2}")]).toEqual([2]);
  });
});
