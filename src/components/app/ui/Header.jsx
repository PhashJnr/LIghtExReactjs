import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppUI } from "../../../contexts/AppUIContext";

import Logo from "../../../assets/Logo/LightEX logo2 PNG.png";
import searchIcon from "../../../assets/icons/search.svg";
import navBackArrow from "../../../assets/icons/arrowNavBack.svg";
import navForwardArrow from "../../../assets/icons/arrowNavForward.svg";
import navBackArrowDark from "../../../assets/icons/arrowNavBack-dark.svg";
import navForwardArrowDark from "../../../assets/icons/arrowNavForward-dark.svg";

import profilePhoto from "../../../assets/imgs/profileImg.svg";
import copyIcon from "../../../assets/icons/copyIcon.svg";
import arrowDown from "../../../assets/icons/arrowDown.svg";
import arrowUp from "../../../assets/icons/arrowup2.svg";

import ThemeSwitcher from "./ThemeSwitcher";
import ProfileDropdown from "./ProfileDropdown";

function Header() {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [backStack, setBackStack] = useState([]);
  const [forwardStack, setForwardStack] = useState([]);
  const [currentPath, setCurrentPath] = useState("");

  const { sidebarOpen, theme } = useAppUI();
  const location = useLocation();
  const navigate = useNavigate();

  const width = sidebarOpen
    ? "md:w-[calc(100vw-250px)]"
    : "md:w-[calc(100vw-100px)]";

  // Update currentPath and manage stacks on location change
  useEffect(() => {
    if (location.pathname !== currentPath) {
      if (currentPath) {
        setBackStack((prev) => [...prev, currentPath]);
        setForwardStack([]); // clear forward history on new push
      }
      setCurrentPath(location.pathname);
    }
  }, [location.pathname]);

  const canGoBack = backStack.length > 0;
  const canGoForward = forwardStack.length > 0;

  const goBack = () => {
    if (!canGoBack) return;
    const prevPath = backStack[backStack.length - 1];
    setBackStack((prev) => prev.slice(0, -1));
    setForwardStack((prev) => [currentPath, ...prev]);
    setCurrentPath(prevPath);
    navigate(prevPath);
  };

  const goForward = () => {
    if (!canGoForward) return;
    const nextPath = forwardStack[0];
    setForwardStack((prev) => prev.slice(1));
    setBackStack((prev) => [...prev, currentPath]);
    setCurrentPath(nextPath);
    navigate(nextPath);
  };

  const pageTitles = {
    "/app": "Home",
    "/app/my-assets": "Assets",
    "/app/deposit": "Deposit",
    "/app/withdraw": "Withdraw",
    "/app/swap": "Swap",
    "/app/utilities": "Utilities",
    "/app/more": "More",
    "/app/notifications": "Notifications",
    "/app/settings": "Settings",
  };

  const matchingPath = Object.keys(pageTitles).reduce((longestMatch, path) => {
    return location.pathname.startsWith(path) &&
      path.length > longestMatch.length
      ? path
      : longestMatch;
  }, "");

  const currentPage = pageTitles[matchingPath] || "Dashboard";

  const handleDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  return (
    <header
      className={`w-full ${width} bg-[#fff] dark:bg-[#1C1C1E] px-[20px] py-[16px] md:pt-[32px] md:pb-[12px] shadow-sm fixed top-0 z-20 transition-transform duration-300 ease-in-out`}
    >
      {/* Desktop View */}
      <div className="hidden md:flex justify-between">
        <div className="my-auto flex items-center gap-[20px]">
          <div className="flex items-center gap-[20px]">
            <img
              className={`cursor-pointer ${
                !canGoBack ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={goBack}
              src={theme === "dark" ? navBackArrowDark : navBackArrow}
              alt="nav back arrow"
            />
            <img
              className={`cursor-pointer ${
                !canGoForward ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={goForward}
              src={theme === "dark" ? navForwardArrowDark : navForwardArrow}
              alt="nav forward arrow"
            />
          </div>
          <h1 className="text-[#652d90] dark:text-[#79C942]">{currentPage}</h1>
        </div>

        <div className="flex items-center gap-[20px]">
          <div className="relative">
            <img
              src={searchIcon}
              alt="search icon"
              className="absolute top-[50%] left-[10px] transform -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Search"
              className="bg-[#FFF] dark:border-[#48484A] dark:bg-inherit text-[#48484A] dark:text-[#EBEBEB] w-full pl-[38px] px-[10px] py-[8px] rounded-[100px] border-[1px] border-[#F8F8F8] shadow-sm focus:outline-none"
            />
          </div>

          <ThemeSwitcher />

          <div className="profile relative rounded-full flex items-center gap-[10px] bg-[#FAFAFB] dark:bg-[#2A2A2D] shadow-sm px-[8px] py-[4px]">
            <img src={profilePhoto} alt="profile" className="h-[32px]" />
            <p className="text-[#1a1a1a] dark:text-[#EBEBEB]">KODAK</p>
            <img src={copyIcon} alt="copy icon" />
            <img
              src={isProfileDropdownOpen ? arrowUp : arrowDown}
              alt="arrow toggle"
              className="cursor-pointer"
              onClick={handleDropdown}
            />

            <ProfileDropdown
              isOpen={isProfileDropdownOpen}
              onClose={handleDropdown}
              variant="desktop"
            />
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="container md:hidden">
        <div className="flex justify-between items-center">
          <img src={Logo} alt="logo" />
          <div className="flex items-center gap-[30px]">
            <img className="h-7" src={profilePhoto} onClick={handleDropdown} />
            <ThemeSwitcher />
            <ProfileDropdown
              isOpen={isProfileDropdownOpen}
              onClose={handleDropdown}
              variant="mobile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
