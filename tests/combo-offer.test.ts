import { describe, expect, it } from "bun:test";
import {
  COMBO_COURSES,
  COMBO_PRICE_CENTS,
  COMBO_RECIPE_COUNT,
  COMBO_SAVINGS_CENTS,
  COMBO_SEPARATE_CENTS,
} from "../src/lib/combo-offer";

describe("oferta do combo", () => {
  it("cobra R$46 pelo combo", () => {
    expect(COMBO_PRICE_CENTS).toBe(4600);
  });

  it("mostra R$110 nos cursos separados e economia de R$64", () => {
    expect(COMBO_SEPARATE_CENTS).toBe(11000);
    expect(COMBO_SAVINGS_CENTS).toBe(6400);
  });

  it("inclui somente os 4 cursos restantes e 90 receitas", () => {
    expect(COMBO_COURSES).toHaveLength(4);
    expect(COMBO_RECIPE_COUNT).toBe(90);
  });
});
