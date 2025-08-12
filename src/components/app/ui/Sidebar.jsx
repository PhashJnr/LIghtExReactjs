import { NavLink } from "react-router-dom";
import { useAppUI } from "../../../contexts/AppUIContext";
import Logo from "../../../assets/Logo/LightEX logo2 PNG.png";
import Darklogo from "../../../assets/Logo/LightEX dark.svg";
import shortLogo from "../../../assets/Logo/Logo 2 short.png";
import DarkshortLogo from "../../../assets/Logo/Logo 2 dark.svg";
import home from "../../../assets/icons/home.svg";
import assets from "../../../assets/icons/assets.svg";
import swap from "../../../assets/icons/swap.svg";
import utilities from "../../../assets/icons/utilities.svg";
import more from "../../../assets/icons/more.svg";
import notifications from "../../../assets/icons/notification.svg";
import settings from "../../../assets/icons/settings.svg";
import arrowSquareLeft from "../../../assets/icons/arrowSquareLeft.svg";

function Sidebar() {
  const { sidebarOpen, handleSidebarToggle, theme } = useAppUI();

  const themeLogo = theme === "dark" ? Darklogo : Logo;
  const shortThemeLogo = theme === "dark" ? DarkshortLogo : shortLogo;

  const navLinks = [
    { to: "/app", label: "Home", icon: home, end: true },
    { to: "/app/my-assets", label: "My Assets", icon: assets },
    { to: "/app/swap", label: "Swap", icon: swap },
    { to: "/app/utilities", label: "Utilities", icon: utilities },
    { to: "/app/more", label: "More", icon: more },
  ];

  return (
    <nav
      className={`${
        sidebarOpen ? "md:w-64" : "md:w-26"
      } fixed w-full bottom-0 px-[12px] py-[16px] md:top-0 left-0 md:px-[20px] md:pb-[44px] md:pt-[20px] z-[21]
      border-t md:border-r border-[#E5E5E5] dark:border-[#48484A]
      transition-transform duration-300 ease-in-out bg-white dark:bg-[#1C1C1E]`}
    >
      <img
        className="mb-[30px] hidden md:block h-[32px]"
        src={sidebarOpen ? themeLogo : shortThemeLogo}
        alt="Logo"
      />

      <div className="flex flex-col justify-between md:h-[calc(100vh-100px)]">
        <ul className="flex justify-around md:flex-col md:space-y-4 dark:text-[#EBEBEB]">
          {navLinks.map(({ to, label, icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-[10px] px-[20px] py-[10px] rounded-full transition-colors duration-200 ${
                  isActive
                    ? "bg-[#652d90] text-white"
                    : "text-[#1C1C1E] dark:text-[#EBEBEB]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <img
                    src={icon}
                    alt={label}
                    className={`transition-all ${
                      isActive || theme === "dark"
                        ? "filter brightness-0 invert"
                        : ""
                    }`}
                  />
                  {sidebarOpen && <p className="hidden md:block">{label}</p>}
                </>
              )}
            </NavLink>
          ))}
        </ul>

        {/* Bottom Links */}
        <ul className="hidden md:flex flex-col space-y-3 dark:text-[#EBEBEB] mt-[20px]">
          <NavLink
            to="/app/notifications"
            className={({ isActive }) =>
              `flex items-center gap-[10px] px-[20px] py-[10px] rounded-full relative transition-colors duration-200 ${
                isActive
                  ? "bg-[#652d90] text-white"
                  : "text-[#1C1C1E] dark:text-[#EBEBEB]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={notifications}
                  alt="notifications"
                  className={`transition-all ${
                    isActive || theme === "dark"
                      ? "filter brightness-0 invert"
                      : ""
                  }`}
                />
                {sidebarOpen && (
                  <>
                    <p>Notifications</p>
                    <span className="text-[#FF453A]">(2)</span>
                  </>
                )}
                {!sidebarOpen && (
                  <div className="absolute px-[5px] top-0 right-[3px] bg-[#FF453A] rounded-full text-white text-[10px]">
                    2
                  </div>
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/app/settings"
            className={({ isActive }) =>
              `flex items-center gap-[10px] px-[20px] py-[10px] rounded-full transition-colors duration-200 ${
                isActive
                  ? "bg-[#652d90] text-white"
                  : "text-[#1C1C1E] dark:text-[#EBEBEB]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={settings}
                  alt="settings"
                  className={`transition-all ${
                    isActive || theme === "dark"
                      ? "filter brightness-0 invert"
                      : ""
                  }`}
                />
                {sidebarOpen && <p className="hidden md:block">Settings</p>}
              </>
            )}
          </NavLink>
        </ul>
      </div>

      {/* Toggle Arrow */}
      <img
        src={arrowSquareLeft}
        alt="toggle"
        onClick={handleSidebarToggle}
        className={`hidden md:block absolute top-[20px] right-[-10px] cursor-pointer bg-white rounded-full dark:bg-[#1C1C1E]
          transition-transform duration-300 ease-in-out ${
            sidebarOpen ? "rotate-180" : ""
          }`}
      />
    </nav>
  );
}

export default Sidebar;
