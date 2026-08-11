import { describe, expect, it } from "vitest";
import { I18n, assertBilingualParity } from "./index.js";

describe("I18n", () => {
  it("falls back to en then key", () => {
    const i18n = new I18n(
      [
        { locale: "en", strings: { hello: "Hello" } },
        { locale: "es", strings: { hello: "Hola" } },
      ],
      "es",
    );
    expect(i18n.t("hello")).toBe("Hola");
    i18n.setLocale("en");
    expect(i18n.t("hello")).toBe("Hello");
    expect(i18n.t("missing")).toBe("missing");
  });

  it("checks bilingual parity", () => {
    expect(
      assertBilingualParity({ a: "1", b: "2" }, { a: "1", b: "2" }),
    ).toEqual({ ok: true });
    const bad = assertBilingualParity({ a: "1", b: "2" }, { a: "1" });
    expect(bad.ok).toBe(false);
  });
});
