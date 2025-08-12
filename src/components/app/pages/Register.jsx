import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../../../assets/Logo/LightEX Logo.svg";

export default function CreateAccount() {
  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    email: "",
    password: "",
    agree: false,
  });

  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/confirm-email");
  };

  // Validation: All fields must be filled, and the checkbox must be checked
  const isFormValid =
    formData.firstName.trim() !== "" &&
    formData.secondName.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.password.trim() !== "" &&
    formData.agree;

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
              className=" h-10 mb-7 self-start " // Adjusted margin to bring it closer to the text
            />
            <div className="">
              <h1 className="text-xl font-semibold text-[#984A7C]">
                Get started on your{" "}
                <span className="text-[#652D90]">Journey with LightEx!</span>
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Experience a streamlined signup process while ensuring the
                accuracy of your submitted documents.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1 font-medium">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter First Name"
                className="w-full px-4 py-2 border border-[#EBEBEB] bg-[#F8F8F8] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 font-medium">
                Second Name
              </label>
              <input
                type="text"
                name="secondName"
                value={formData.secondName}
                onChange={handleChange}
                placeholder="Enter Second Name"
                className="w-full px-4 py-2 border border-[#EBEBEB] bg-[#F8F8F8] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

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

            <div>
              <label className="block text-sm mb-1 font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum of 8 characters"
                className="w-full px-4 py-2 border border-[#EBEBEB] bg-[#F8F8F8] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="mt-1"
              />
              <label className="text-sm">
                I confirm I'm at least 18 years old and agree to the platform’s{" "}
                <a href="#" className="text-blue-600 underline">
                  terms and policies
                </a>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-2 rounded-full text-white ${
                isFormValid
                  ? "bg-[#652D90] hover:bg-[#d799f5] cursor-pointer"
                  : "bg-[#E2AAFF] cursor-not-allowed"
              }`}
            >
              Create Account
            </button>
          </form>

          <p className="mt-4 text-sm text-center">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login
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
