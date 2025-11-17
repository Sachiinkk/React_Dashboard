import { useEffect } from "react";
import { useSelector } from "react-redux";

function ThemeWrapper({ children }) {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return children;
}

export default ThemeWrapper;
