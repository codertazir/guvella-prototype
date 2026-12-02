import { describe, expect, it } from "vitest";
import { hours, menu, PHONE } from "@/lib/menu";

describe("Guvella business details", () => {
  it("uses the supplied phone number", () => {
    expect(PHONE).toBe("0577918740");
  });
  it("opens Friday at 1 PM and closes at midnight", () => {
    expect(hours.find(h => h.day.en === "Friday")?.time.en).toBe("1 PM – 12 AM");
  });
  it.each(["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"])("opens %s at 9 AM and closes at midnight", day => {
    expect(hours.find(h => h.day.en === day)?.time.en).toBe("9 AM – 12 AM");
  });
  const prices = [
    ["Guvella", [["regular", 14], ["large", 18], ["liter", 29]]],
    ["Copacabana", [["regular", 15], ["large", 19], ["liter", 31]]],
    ["Midnight Berry", [["regular", 16], ["large", 20]]],
    ["Passion Fruit Mojito", [["regular", 15], ["large", 19]]],
    ["Tropical Fruit Salad", [["each", 16]]],
    ["Apple Cinnamon Salad", [["each", 18]]],
    ["Guvella Salad", [["each", 21]]],
    ["Hibiscus", [["regular", 14], ["large", 17]]],
    ["Oreo", [["regular", 16], ["large", 20]]],
    ["Guvella Protein Shake", [["single", 25], ["double", 31]]],
    ["Based on today's selection", [["small", 15], ["large", 23]]],
    ["Fresh Juice · Slush", [["each", 80]]],
    ["Mixed", [["each", 90]]],
    ["Juice Mixes", [["each", 95]]],
  ] as const;
  it.each(prices)("preserves uploaded prices for %s", (name, expected) => {
    const group = menu.flatMap(s => s.groups).find(g => g.items.some(i => i.name.en === name));
    expect(group?.prices).toEqual(expected);
  });
});
