import { useState } from "react";
import { Link } from "react-router-dom";
import LightEXLogo from "../../assets/Logo/LightEX.svg";
import ArrowUp from "../../assets/Icons/ArrowUp.svg";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className=" text-white px-6 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <img src={LightEXLogo} alt="company logo" className="w-28" />

        {/* Hamburger for mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Nav Links - desktop */}
        <ul className="hidden md:flex gap-10 text-sm font-light">
          <li className="hover:text-purple-300 cursor-pointer">Services</li>
          <li className="hover:text-purple-300 cursor-pointer">About us</li>
          <li className="hover:text-purple-300 cursor-pointer">Contact us</li>
        </ul>

        {/* Login button */}
        <Link
          to="/login"
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex"
        >
          <div className="bg-[#79C942] px-3 py-2 flex items-center rounded-sm gap-3">
            <div className="leading-tight">
              <p className="text-[10px]">Continue using</p>
              <p className="text-[18px] font-semibold">Login</p>
            </div>
            <img src={ArrowUp} alt="Arrow up icon" className="w-4 h-4" />
          </div>
        </Link>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3">
          <ul className="flex flex-col gap-4 text-sm px-2">
            <li className="hover:text-purple-300">Services</li>
            <li className="hover:text-purple-300">About us</li>
            <li className="hover:text-purple-300">Contact us</li>
            <Link to="/login" target="_blank" rel="noreferrer">
              <div className="bg-[#79C942] px-3 py-2 mt-2 flex items-center rounded-sm gap-3 w-fit">
                <div className="leading-tight">
                  <p className="text-[10px]">Continue using</p>
                  <p className="text-[18px] font-semibold">Login</p>
                </div>
                <img src={ArrowUp} alt="Arrow up icon" className="w-4 h-4" />
              </div>
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
