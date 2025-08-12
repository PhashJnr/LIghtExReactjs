import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../../assets/Logo/LightEX Logo.svg"; // Import the logo (adjust path if needed)

function EmailConfirmation() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showResend, setShowResend] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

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
    console.log("Entered OTP:", code);
    navigate("/create-username");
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
    navigate(-1);
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 relative">
      {/* Logo in the Top-Left Corner */}
      <img
        src={Logo}
        alt="LightEX Logo"
        className="absolute top-4 left-4 w-16 h-16"
      />

      <div className="max-w-md w-full  p-8 relative">
        {/* Navigate Back Text */}
        <button
          onClick={handleBack}
          className="absolute top-2 left-4 text-[#48484A] text-sm font-medium hover:underline"
        >
          ← Back
        </button>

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
          Email Verification
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Complete your sign-up by confirming your email, ensuring seamless
          access and enhanced security for your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-between mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                placeholder="0"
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
                ? "bg-[#652D90] hover:bg-[#d799f5] cursor-pointer"
                : "bg-[#E2AAFF] cursor-not-allowed"
            }`}
          >
            Continue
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
  );
}

export default EmailConfirmation;
