// The first enabled language is the fallback for unsupported locales.
export const ENABLE_ENGLISH = true;
export const ENABLE_GEORGIAN = true;
export const ENABLE_RUSSIAN = false;

export const enabledLanguages = [
    ...(ENABLE_ENGLISH ? [{ code: "en", name: "english" }] as const : []),
    ...(ENABLE_GEORGIAN ? [{ code: "ka", name: "georgian" }] as const : []),
    ...(ENABLE_RUSSIAN ? [{ code: "ru", name: "russian" }] as const : []),
];

if (!enabledLanguages.length) {
    throw new Error("Enable at least one site language.");
}

export const defaultLanguage = enabledLanguages[0];

export function getSiteLanguage(locale?: string) {
    const code = locale?.split(/[-_]/)[0].toLowerCase();
    return (
        enabledLanguages.find((language) => language.code === code) ??
        defaultLanguage
    );
}
