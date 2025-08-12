import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logosmall from "../../../assets/Logo/Logo 2 short.png";

function CreateUsername() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    setUsername(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/create-pin");
  };

  const isUsernameValid = username.length >= 3;

  return (
    <div className="min-h-screen flex flex-col bg-white px-4">
      {/* Header with Logo and Centered Stepper */}
      <div className="py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#652d90] text-left">
          <img
            src={Logosmall}
            alt="LightEX Logo"
            className="h-10" // Adjusted margin to bring it closer to the text
          />
        </div>

        {/* Centered Stepper */}
        <div className="flex justify-center space-x-8 text-sm font-medium mt-4">
          <div className="text-[#652d90] ">Create Username</div>
          <div className="text-gray-500">Create Pin</div>
          <div className="text-gray-500">User Information</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-md w-full  p-8">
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
            Create Username
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Your username is essential for transactions and interactions within
            LightEx.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <div className="flex items-center border bg-[#F8F8F8] border-[#EBEBEB] rounded-md px-3 py-2">
                <span className="text-[#652D90] font-bold mr-2">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={handleChange}
                  placeholder="Create username"
                  className="w-full bg-transparent focus:outline-none"
                />
              </div>
              <p className="text-sm text-orange-500 mt-2">
                Note: Your chosen username is permanent and cannot be changed
                once created
              </p>
            </div>

            <button
              type="submit"
              disabled={!isUsernameValid}
              className={`w-full py-2 rounded-full text-white ${
                isUsernameValid
                  ? "bg-[#652D90] hover:bg-[#d799f5]"
                  : "bg-[#E2AAFF] cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateUsername;
