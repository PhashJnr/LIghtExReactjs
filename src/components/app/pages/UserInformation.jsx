import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logosmall from "../../../assets/Logo/Logo 2 short.png";

function UserInformation() {
  const [formData, setFormData] = useState({
    phoneNumber: "",
    country: "",
    dateOfBirth: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Information:", formData);
    navigate("/phone-number-confirm", {
      state: { phoneNumber: formData.phoneNumber },
    });
  };

  const isFormValid =
    formData.phoneNumber.trim() !== "" &&
    formData.country !== "" &&
    formData.dateOfBirth.trim() !== "";

  return (
    <div className="min-h-screen flex flex-col bg-white px-4">
      {/* Header with Logo and Centered Stepper */}
      <div className="py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#652d90] text-left">
          <img src={Logosmall} alt="LightEX Logo" className="h-10" />
        </div>

        {/* Centered Stepper */}
        <div className="flex justify-center space-x-8 text-sm font-medium mt-4">
          <div className="text-gray-500">Create Username</div>
          <div className="text-gray-500">Create Pin</div>
          <div className="text-[#652d90] ">User Information</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-md w-full p-8">
          <h2
            className="text-2xl text-[34px] mb-2 text-center text-[#652d90]"
            style={{
              background:
                "linear-gradient(94.5deg, #652D90 29.73%, rgba(255, 159, 10, 0.61) 181.59%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            User Information
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Submit this information to unlock unlimited withdrawals, crypto
            swaps, and deposits.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Phone Number */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full px-4 py-2 border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            {/* Country of Residence */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country of Residence
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full px-4 py-2 border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              >
                <option value="" disabled>
                  Select your country
                </option>
                <option value="Nigeria">Nigeria</option>
                <option value="Ghana">Ghana</option>
                <option value="Kenya">Kenya</option>
              </select>
            </div>

            {/* Date of Birth */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                max="2007-05-16"
                className="w-full px-4 py-2 border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-2 rounded-full text-white ${
                isFormValid
                  ? "bg-[#652D90] hover:bg-[#d799f5]"
                  : "bg-[#E2AAFF] cursor-not-allowed"
              }`}
            >
              Confirm
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserInformation;
