import { test, expect } from "@playwright/test";
import i18next from "i18next";
import { readFileSync } from "node:fs";
import { withPluralFallbacks } from "../src/i18n/pluralFallbacks";

/** A real translation file, run through the same step the app applies. */
const translate = async (language: string, key: string, count: number) => {
  const raw = JSON.parse(
    readFileSync(`src/i18n/locales/${language}/translation.json`, "utf8"),
  ) as Record<string, unknown>;
  const instance = i18next.createInstance();
  await instance.init({
    lng: language,
    resources: {
      [language]: { translation: withPluralFallbacks(raw, language) },
    },
  });
  return instance.t(key, { count });
};

test("French and Portuguese keep the singular for zero", async () => {
  expect(await translate("fr", "activity.dayCount", 0)).toBe("0 jour");
  expect(await translate("fr", "activity.dayCount", 2)).toBe("2 jours");
  expect(await translate("pt", "activity.dayCount", 0)).toBe(
    await translate("pt", "activity.dayCount", 1).then((one) =>
      one.replace("1", "0"),
    ),
  );
});

test("Russian and Arabic still read their own language, not English", async () => {
  for (const count of [3, 5, 23]) {
    expect(await translate("ru", "activity.dayCount", count)).toContain("дн.");
  }
  for (const count of [0, 2, 3, 11]) {
    expect(await translate("ar", "activity.dayCount", count)).not.toMatch(
      /days?/,
    );
  }
});
