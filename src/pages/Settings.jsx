import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/themeSlice";
import { useTranslation } from "react-i18next";

export default function Settings() {
  const theme = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  // Apply dark/light theme to document
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Change language
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
        {t("settings")}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme Card */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
              {t("toggleTheme")}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {t("themeDescription") || "Switch between light and dark mode for the app."}
            </p>
          </div>
          <button
  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
  onClick={() => dispatch(toggleTheme())}
>
  {theme === "dark" ? "Dark" : "Light"}
</button>

        </div>

        {/* Language Card */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
              {t("language")}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              {t("languageDescription") || "Select your preferred language for the app."}
            </p>
          </div>
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="mt-2 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
      </div>
    </div>
  );
}
