import Sidebar from "../ui/Sidebar";
import Header from "../ui/Header";
// import { AppUIProvider } from "../../../contexts/AppUIContext";
import { useAppUI } from "../../../contexts/AppUIContext";
import { Outlet } from "react-router-dom";

function MainLayout() {
  const { sidebarOpen } = useAppUI();
  const marginLeft = sidebarOpen ? "md:ml-62" : "md:ml-26";
  const width = sidebarOpen
    ? "md:w-[calc(100vw-250px)]"
    : "md:w-[calc(100vw-100px)]";
  return (
    <div className="bg-[#F8F8F8] dark:bg-[#070707] flex min-h-screen relative w-full overflow-x-hidden">
      <Sidebar />

      <main
        className={`flex-1 flex flex-col ${marginLeft} ${width} mt-[64px] mb-[76px] md:mb-0 md:mt-[85px] bg-transparent`}
      >
        <Header />
        {/* Ouput*/}
        <div className="w-full px-4 sm:px-6 md:px-8 max-w-[100vw] dark:bg-[#070707]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
