/*
 * Portfolio configuration.
 *
 * Adding a language requires only:
 *   1. a new JSON file in i18n/, and
 *   2. one entry in the `languages` array below.
 */
window.PORTFOLIO_CONFIG = Object.freeze({
  defaultLanguage: "en",
  storageKey: "nurgazin.portfolio.language",
  pageMeta: {
    home: "home",
    education: "education",
    subjects: "subjects",
    projects: "projects",
    activities: "activities",
    moments: "moments",
    privacy: "privacy"
  },
  languages: [
    { code: "kk", label: "KK", file: "i18n/kk.json" },
    { code: "ru", label: "RU", file: "i18n/ru.json" },
    { code: "en", label: "EN", file: "i18n/en.json" },
    { code: "tr", label: "TR", file: "i18n/tr.json" },
    { code: "ko", label: "KO", file: "i18n/ko.json" }
  ]
});
