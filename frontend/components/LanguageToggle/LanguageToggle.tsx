import { enabledLanguages, getSiteLanguage } from "../../src/config/languages";
import { useTranslation } from "react-i18next";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

const LanguageToggle = () => {
    const { t, i18n } = useTranslation();
    const selectedLanguage = getSiteLanguage(
        i18n.resolvedLanguage ?? i18n.language,
    );

    if (enabledLanguages.length === 1) return null;

    return (
        <div className=" grid grid-cols-1">
            <select
                className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-primary sm:text-sm/6"
                id="language"
                aria-label={t("ContactPage.form_language_label")}
                onChange={(e) => {
                    i18n.changeLanguage(e.target.value);
                }}
                value={selectedLanguage.code}
            >
                {enabledLanguages.map(({ code, name }) => (
                    <option key={code} value={code}>
                        {t(`language_option_${name}`)}
                    </option>
                ))}
            </select>
            <ChevronDownIcon
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
            />
        </div>
    );
};

export default LanguageToggle;
