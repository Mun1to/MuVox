/**
 * i18next asks for the plural form the language defines: in Russian 3 is "few"
 * and 5 is "many", in Arabic 2 is "two". A key that only has `_one` and `_other`
 * then falls through to the fallback language, so a Russian screen would say
 * "8 days". Any form a language has not written reads from its own `_other`.
 *
 * Only the forms the language really uses are filled in. i18next looks for
 * `_zero` whenever the count is 0, in every language, so a `_zero` copied from
 * `_other` turned the French "0 jour" into "0 jours".
 */
export const withPluralFallbacks = (
  node: Record<string, unknown>,
  language: string,
): Record<string, unknown> => {
  const forms = extraPluralForms(language);
  const fill = (branch: Record<string, unknown>): Record<string, unknown> => {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(branch)) {
      result[key] =
        typeof value === "object" && value !== null && !Array.isArray(value)
          ? fill(value as Record<string, unknown>)
          : value;
      if (key.endsWith("_other")) {
        const base = key.slice(0, -"other".length);
        for (const form of forms) {
          if (!(base + form in branch)) result[base + form] = value;
        }
      }
    }
    return result;
  };
  return fill(node);
};

/** The plural forms of `language` other than `one` and `other`. */
const extraPluralForms = (language: string): string[] => {
  try {
    return new Intl.PluralRules(language)
      .resolvedOptions()
      .pluralCategories.filter((form) => form !== "one" && form !== "other");
  } catch {
    return [];
  }
};
