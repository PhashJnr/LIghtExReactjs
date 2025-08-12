import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logosmall from "../../../assets/Logo/Logo 2 short.png";

function CreatePin() {
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handlePinChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, "");
    let newPin = [...pin];

    if (value) {
      newPin[index] = value;
      setPin(newPin);

      if (index < pin.length - 1 && value) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      let newPin = [...pin];
      if (pin[index]) {
        newPin[index] = "";
        setPin(newPin);
      } else if (index > 0) {
        newPin[index - 1] = "";
        setPin(newPin);
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const pinCode = pin.join("");
    console.log("Password:", password, "PIN:", pinCode);
    navigate("/user-information");
  };

  const isPasswordValid = password.length >= 8;
  const isPinComplete = pin.every((digit) => digit !== "");
  const isFormValid = isPasswordValid && isPinComplete;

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
          <div className="text-[#652d90]">Create Pin</div>
          <div className="text-gray-500">User Information</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-md w-full  p-8 ">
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
            Create Pin
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Set up a transaction PIN to ensure secure authentication for all
            your withdrawals, transfers, and deposits.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Minimum of 8 characters"
                className="w-full px-4 py-2 border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
              />
            </div>

            {/* PIN Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Create PIN (4 digits)
              </label>
              <div className="flex justify-between">
                {pin.map((digit, index) => (
                  <input
                    placeholder="0"
                    // autoFocus={index === 0}
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handlePinChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    ref={(el) => (inputRefs.current[index] = el)}
                    className="w-12 h-12 text-center text-xl border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
                  />
                ))}
              </div>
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
              Next
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreatePin;
