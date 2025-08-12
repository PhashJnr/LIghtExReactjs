import { NavLink, Outlet } from "react-router-dom";

function Settings() {
  return (
    // Break out of MainLayout padding
    <div className="-mx-4 sm:-mx-6 md:-mx-8 w-auto max-w-none">
      <div className="pt-[30px] pb-[2px] px-[20px] bg-[#fff] dark:bg-[#1C1C1E] w-full z-20">
        <div className="flex gap-[30px] overflow-x-auto">
          {[
            { path: "/app/settings/my-profile", label: "My Profile" },
            {
              path: "/app/settings/security-settings",
              label: "Security Settings",
            },
            {
              path: "/app/settings/payment-methods",
              label: "Payments Methods",
            },
            { path: "/app/settings/verification", label: "Verification" },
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

      {/* Outlet section also breaks out of layout padding */}
      <div className="-mx-4 sm:-mx-6 md:-mx-8 w-auto max-w-none">
        <Outlet />
      </div>
    </div>
  );
}

export default Settings;
