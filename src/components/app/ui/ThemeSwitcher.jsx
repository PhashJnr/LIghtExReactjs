import darkModeSwitchOff from "../../../assets/icons/darkModeSwitchOff.svg";
import darkModeSwitchOn from "../../../assets/icons/darkModeSwitchOn.svg";
import light from "../../../assets/icons/light.svg";
import dark from "../../../assets/icons/dark.svg";
import { useAppUI } from "../../../contexts/AppUIContext";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useAppUI();
  return (
    <div className="theme-switcher flex items-center gap-[10px]">
      <img src={theme === "light" ? light : dark} alt="light mode" />
      <p className="dark:text-[#EBEBEB]">Theme:</p>
      <img
        src={theme === "light" ? darkModeSwitchOn : darkModeSwitchOff}
        alt="theme switch"
        className="cursor-pointer"
        onClick={toggleTheme}
      />
    </div>
  );
}

export default ThemeSwitcher;
