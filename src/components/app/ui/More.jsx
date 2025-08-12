import React from "react";
import { useAppUI } from "../../../contexts/AppUIContext";
import { NavLink, Outlet } from "react-router-dom";

function More() {
  const { sidebarOpen } = useAppUI();
  const width = sidebarOpen
    ? "md:w-[calc(100vw-250px)]"
    : "md:w-[calc(100vw-100px)]";

  return (
    // This wrapper breaks out of the parent padding
    <div className="-mx-4 sm:-mx-6 md:-mx-8 w-auto max-w-none">
      <div
        className={`w-full ${width} pt-[30px] pb-[2px] px-[20px] bg-[#fff] dark:bg-[#1C1C1E] top-[86px] left-0 z-20`}
      >
        <div className="flex gap-[30px] overflow-x-auto">
          {[
            { path: "/app/more/history", label: "History" },
            { path: "/app/more/virtual-cards", label: "Virtual Cards" },
            { path: "/app/more/referrals", label: "Referrals" },
          ].map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `pb-1 whitespace-nowrap ${
                  isActive
                    ? "text-[#652D90] dark:text-[#79C942] border-b-2 border-[#652D90] dark:border-[#79C942]"
                    : "text-[#1a1a1a] dark:text-[#EBEBEB]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Breaks out of parent padding */}
      <div className=" w-auto max-w-none">
        <Outlet />
      </div>
    </div>
  );
}

export default More;
