import { describe, expect, it } from "vitest";
import { assertBilingualParity } from "@forgefront/localization";
import en from "../content/i18n/en.json";
import es from "../content/i18n/es.json";

describe("bilingual parity", () => {
  it("en/es keys match", () => {
    expect(assertBilingualParity(en.strings, es.strings)).toEqual({ ok: true });
  });
});
