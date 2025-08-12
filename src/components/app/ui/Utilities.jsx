import { NavLink, Outlet } from "react-router-dom";
import electricity from "../../../assets/imgs/electricity.svg";
import airtime from "../../../assets/imgs/airtime.svg";
import internet from "../../../assets/imgs/internet.svg";
import cable from "../../../assets/imgs/cable.svg";
import sport from "../../../assets/imgs/sport.svg";
import education from "../../../assets/imgs/education.svg";
import Balance from "../../app/ui/Balance";

const utilityLinks = [
  {
    to: "electricity",
    title: "Electricity",
    desc: "Power up your electricity payments with crypto",
    icon: electricity,
  },
  {
    to: "airtime",
    title: "Airtime",
    desc: "Boost your airtime in an instant with the power of crypto.",
    icon: airtime,
  },
  {
    to: "internet",
    title: "Internet Data",
    desc: "Power up your electricity payments with crypto",
    icon: internet,
  },
  {
    to: "cable",
    title: "Cable Subscriptions",
    desc: "Power up your electricity payments with crypto",
    icon: cable,
  },
  {
    to: "sport",
    title: "Sports Betting",
    desc: "Power up your electricity payments with crypto",
    icon: sport,
  },
  {
    to: "education",
    title: "Education",
    desc: "Power up your electricity payments with crypto",
    icon: education,
  },
];

function Utilities() {
  return (
    <div className="px-[20px] pt-[12px] pb-[12px] my-[20px]">
      <Balance />

      <div className="flex flex-col lg:flex-row gap-[20px]">
        <div className="self-start grid grid-cols-1 md:grid-cols-2 gap-[20px] max-w-[766px] mt-[20px]">
          {utilityLinks.map(({ to, title, desc, icon }) => (
            <NavLink
              key={to}
              to={`/app/utilities/${to}`}
              end={to === "electricity"}
              className={({ isActive }) =>
                `rounded-[12px] transition-colors duration-200 ${
                  isActive
                    ? "bg-[#edd4ff] dark:bg-[#3d2e4d]"
                    : "bg-white dark:bg-[#1c1c1e]"
                }`
              }
            >
              <div className="flex gap-[10px] max-w-[368px] p-[20px]">
                <div className="rounded-full flex-none self-center bg-[#d1ffb1] h-[52px] w-[52px] flex items-center justify-center">
                  <img src={icon} alt={title} />
                </div>
                <div>
                  <p className="font-bold text-[#1a1a1a] dark:text-white">
                    {title}
                  </p>
                  <p className="font-medium text-[#48484a] dark:text-[#d1d1d6]">
                    {desc}
                  </p>
                </div>
              </div>
            </NavLink>
          ))}
        </div>

        <Outlet />
      </div>
    </div>
  );
}

export default Utilities;
