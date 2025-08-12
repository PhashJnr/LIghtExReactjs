import { NavLink } from "react-router-dom";
import profileCircle from "../../../assets/icons/profileCircle.svg";
import support from "../../../assets/icons/suport.svg";
import logout from "../../../assets/icons/logout.svg";

function ProfileDropdown({ isOpen, onClose, variant = "desktop" }) {
  const containerClass =
    variant === "mobile"
      ? "absolute right-4 top-[80px]"
      : "absolute right-0 top-[50px]";

  return (
    <div
      className={`${containerClass} bg-white shadow-sm rounded-[8px] text-[#8E8E93] text-[12.5px] font-medium ${
        isOpen ? "block" : "hidden"
      }`}
    >
      <NavLink
        to="/app/settings/my-profile"
        onClick={onClose}
        className="p-[8px] hover:bg-[#edd4ff] hover:text-[#652D90] flex items-center gap-[10px]"
      >
        <img src={profileCircle} />
        <p>View Profile</p>
      </NavLink>
      {variant === "mobile" && (
        <>
          <NavLink
            to="/app/notifications"
            onClick={onClose}
            className="p-[8px] hover:bg-[#edd4ff] hover:text-[#652D90] flex items-center gap-[10px]"
          >
            <img src={profileCircle} />
            <p>Notifications</p>
          </NavLink>
          <NavLink
            to="/app/settings"
            onClick={onClose}
            className="p-[8px] hover:bg-[#edd4ff] hover:text-[#652D90] flex items-center gap-[10px]"
          >
            <img src={profileCircle} />
            <p>Settings</p>
          </NavLink>
        </>
      )}
      <NavLink
        to=""
        className="p-[8px] hover:bg-[#edd4ff] hover:text-[#652D90] flex items-center gap-[10px]"
      >
        <img src={support} />
        <p>Support</p>
      </NavLink>
      <NavLink
        to=""
        className="p-[8px] hover:bg-[#edd4ff] hover:text-[#652D90] flex items-center gap-[10px]"
      >
        <img src={logout} />
        <p>Logout</p>
      </NavLink>
    </div>
  );
}

export default ProfileDropdown;
