import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../../../assets/Logo/LightEX Logo.svg"; // Ensure this path is correct
import Button from "../../app/Button"; // Ensure this component is defined

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Optional: Add API call to authenticate user
    console.log("Login Data:", formData);
    navigate("/app");
  };

  // Validation: Both email and password must be filled
  const isFormValid =
    formData.email.trim() !== "" && formData.password.trim() !== "";

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Form Section */}
      <div className="md:w-1/2 w-full flex items-center justify-center px-6 md:px-12 py-12 bg-white">
        <div className="w-full max-w-md">
          {/* Logo and Header Section */}
          <div className="mb-8 flex flex-col items-center">
            <img
              src={Logo}
              alt="LightEX Logo"
              className=" h-10 mb-7 self-start" // Adjusted margin to bring it closer to the text
            />
            <div className="">
              <h1 className="text-xl font-semibold text-[#984A7C]">
                Welcome back
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Let's secure your account and dive back into the world of crypto
                trading.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm mb-1 font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full px-4 py-2 border border-[#EBEBEB] bg-[#F8F8F8] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm mb-1 font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full px-4 py-2 border border-[#EBEBEB] bg-[#F8F8F8] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            {/* Forgot Password Link */}
            <div className="text-left">
              <NavLink
                to="/forgot-password"
                className="text-sm text-[#0A84FF] hover:underline"
              >
                Forgot Password?
              </NavLink>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-2 rounded-full text-white ${
                isFormValid
                  ? "bg-[#652D90] hover:bg-[#d799f5] cursor-pointer"
                  : "bg-[#E2AAFF] cursor-not-allowed"
              }`}
            >
              Login
            </button>
          </form>

          {/* Signup Link */}
          <p className="mt-4 text-sm text-center">
            Don’t have an account?{" "}
            <NavLink
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign Up
            </NavLink>
          </p>
        </div>
      </div>

      {/* Right Image Section - Hidden on small screens */}
      <div className="hidden md:flex w-1/2 bg-[#EFD9FD] items-center justify-center">
        <div className="max-w-sm p-6">
          <h2 className="text-xl font-semibold text-center mb-4 text-[#652D90]">
            FIND ALL YOUR FAVOURITES IN ONE PLACE
          </h2>
          <img
            src="/assets/crypto-graphic.png"
            alt="Crypto Illustration"
            className="w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
