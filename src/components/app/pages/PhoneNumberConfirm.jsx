import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logosmall from "../../../assets/Logo/Logo 2 short.png";

function PhoneNumberConfirm() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showResend, setShowResend] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  const phoneNumber = location.state?.phoneNumber || "+2349072709030";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowResend(true);
    }, 90 * 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, "");
    let newOtp = [...otp];

    if (value) {
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < otp.length - 1 && value) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      let newOtp = [...otp];
      if (otp[index]) {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    console.log("Phone OTP:", code);
    navigate("/signup-complete");
  };

  const handleResend = () => {
    console.log("Resend OTP requested");
    setOtp(["", "", "", "", "", ""]);
    setShowResend(false);
    setTimeout(() => {
      setShowResend(true);
    }, 90 * 1000);
  };

  const handleBack = () => {
    navigate(-1); // Go back to UserInformation
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  return (
    <div className="min-h-screen flex flex-col bg-white px-4">
      {/* Header with Logo */}
      <div className="py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#652d90] text-left">
          <img
            src={Logosmall}
            alt="LightEX Logo"
            className="h-10" // Adjusted margin to bring it closer to the text
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-md w-full  p-8 relative">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="absolute top-4 left-4  text-sm font-medium hover:underline"
          >
            ← Back
          </button>

          <h2
            className="text-2xl font-bold mb-2 text-center text-[#652d90]"
            style={{
              background:
                "linear-gradient(94.5deg, #652D90 29.73%, rgba(255, 159, 10, 0.61) 181.59%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Phone Number Verification
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Please enter the OTP sent to {phoneNumber}.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="flex justify-between mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e.target, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  ref={(el) => (inputRefs.current[index] = el)}
                  className="w-12 h-12 text-center text-xl border bg-[#F8F8F8] border-[#EBEBEB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#652d90]"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={!isOtpComplete}
              className={`w-full py-2 rounded-full text-white ${
                isOtpComplete
                  ? "bg-[#652D90] hover:bg-[#d799f5]"
                  : "bg-[#E2AAFF] cursor-not-allowed"
              }`}
            >
              Get Started
            </button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-4">
            Didn’t receive a code?{" "}
            {showResend ? (
              <span
                onClick={handleResend}
                className="text-[#652d90] cursor-pointer hover:underline"
              >
                Resend
              </span>
            ) : (
              <span className="text-gray-400">Resend (available in 1:30)</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PhoneNumberConfirm;
