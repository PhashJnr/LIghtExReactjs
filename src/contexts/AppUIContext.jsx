import { createContext, useContext, useState, useEffect } from "react";
import assets from "../components/app/data/assets.json";

const AppUIContext = createContext();

export function AppUIProvider({ children }) {
  const [showUserBalance, setShowUserBalance] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState(assets[0]);
  const [selectedNetwork, setSelectedNetwork] = useState("Select Network");
  const [isNetworkSelectOpen, setIsNetworkSelectOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  function handleShowBalance() {
    setShowUserBalance(!showUserBalance);
  }

  function handleNetworkSelect(option) {
    setSelectedCoin(option);
    setIsNetworkSelectOpen(false);
  }

  function handleSidebarToggle() {
    setSidebarOpen(!sidebarOpen);
  }

  const [theme, setTheme] = useState(() => {
    // Use system preference or saved preference
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const updateSidebarState = () => {
      const width = window.innerWidth;

      setSidebarOpen(width >= 1024);
    };

    updateSidebarState();
    window.addEventListener("resize", updateSidebarState);
    return () => window.removeEventListener("resize", updateSidebarState);
  }, []);

  return (
    <AppUIContext.Provider
      value={{
        showUserBalance,
        handleShowBalance,
        selectedCoin,
        setSelectedCoin,
        sidebarOpen,
        handleSidebarToggle,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </AppUIContext.Provider>
  );
}

export function useAppUI() {
  return useContext(AppUIContext);
}
