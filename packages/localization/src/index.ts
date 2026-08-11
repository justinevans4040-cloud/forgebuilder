import type { LocaleCode, LocalizationBundle } from "@forgefront/schema";

export type StringTable = Record<string, string>;

export class I18n {
  private locale: LocaleCode;
  private tables: Partial<Record<LocaleCode, StringTable>>;

  constructor(bundles: LocalizationBundle[], defaultLocale: LocaleCode = "en") {
    this.tables = {};
    for (const b of bundles) {
      this.tables[b.locale] = b.strings;
    }
    this.locale = defaultLocale;
  }

  setLocale(locale: LocaleCode): void {
    this.locale = locale;
  }

  getLocale(): LocaleCode {
    return this.locale;
  }

  t(key: string, vars?: Record<string, string | number>): string {
    const primary = this.tables[this.locale]?.[key];
    const fallback = this.tables.en?.[key];
    let value = primary ?? fallback ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        value = value.replaceAll(`{${k}}`, String(v));
      }
    }
    return value;
  }
}

/** Every key in `en` must exist in `es` with non-empty value. */
export function assertBilingualParity(
  en: StringTable,
  es: StringTable,
): { ok: true } | { ok: false; missingInEs: string[]; emptyInEs: string[] } {
  const missingInEs: string[] = [];
  const emptyInEs: string[] = [];
  for (const key of Object.keys(en)) {
    if (!(key in es)) missingInEs.push(key);
    else if (!es[key]?.trim()) emptyInEs.push(key);
  }
  if (missingInEs.length || emptyInEs.length) {
    return { ok: false, missingInEs, emptyInEs };
  }
  return { ok: true };
}
