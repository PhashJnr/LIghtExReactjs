import { useState } from "react";
import doubleArrowRight from "../../assets/icons/doubleArrowRight.svg";

const steps = [
  {
    id: "01",
    title: "Account Setup",
    content:
      "Complete the necessary Know Your Customer (KYC) verification process to ensure compliance with regulatory requirements and unlock full account features.",
  },
  {
    id: "02",
    title: "Deposit Funds",
    content:
      "Deposit fiat currency using supported payment methods like bank transfers, cards, or third-party processors. Once credited to your account, start swapping for cryptocurrencies.",
  },
  {
    id: "03",
    title: "Place Swap Order",
    content:
      "Select the desired trading pair and enter the details of your swap order. Specify the amount of cryptocurrency you wish to exchange and confirm the transaction.",
  },
  {
    id: "04",
    title: "Security Confirmation",
    content:
      "Confirm additional security measures like 2FA or biometric verification before finalizing your swap order, ensuring account security against unauthorized access.",
  },
  {
    id: "05",
    title: "Manage Your Swaps",
    content:
      "Once your swap order is confirmed, monitor its progress through the exchange's trading dashboard. Keep an eye on the transaction status and any associated fees or costs.",
  },
];

export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState("01"); // default open: step 1

  const toggleIndex = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="flex gap-2 p-4 text-white min-h-[350px] items-stretch">
      {steps.map((step) => {
        const isActive = activeIndex === step.id;
        return (
          <div
            key={step.id}
            className={`transition-all duration-300 cursor-pointer rounded-lg flex items-center ${
              isActive
                ? "bg-[linear-gradient(94.36deg,#1D0D2A_35.32%,#652D90_142.48%)] w-72 p-5"
                : "bg-[#1A1A1A] w-16 justify-center"
            }`}
            onClick={() => toggleIndex(step.id)}
          >
            {isActive ? (
              <div>
                <p
                  className="text-sm text-[48px] font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFFFFF 0%, #3B2D44 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {step.id}
                </p>
                <p
                  className="text-lg font-semibold mt-1"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFFFFF 0%, #3B2D44 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {step.title}
                </p>
                <p className="text-sm mt-3 text-gray-300">{step.content}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-between px-[40px] py-[20px] h-full">
                {/* ID at top */}
                <p className="text-sm font-bold text-[#EDD4FF] ">{step.id}</p>

                {/* Vertical title with line and X */}
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm font-medium transform rotate-90 whitespace-nowrap text-[#EDD4FF]">
                    {step.title}
                  </p>
                </div>

                {/* Arrow at bottom */}
                {/* <ChevronRight className="w-4 h-4 mt-2 text-purple-200" /> */}
                <img
                  src={doubleArrowRight}
                  alt="Arrow"
                  className="h-[22px] mt-2 text-purple-200"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
