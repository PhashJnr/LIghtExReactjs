import React from "react";
import Button from "../Landing/Button";
import arrowright from "../../assets/icons/arrowright.svg";
import swapicon from "../../assets/icons/faceswapper.svg";
import contactLess from "../../assets/icons/contactlesspayment.svg";

function Hero() {
  return (
    <div className="hero w-full px-4 py-8 md:px-10 md:py-12">
      <div className="flex justify-center items-center">
        <div className="text-center max-w-[1004px] flex flex-col items-center gap-6">
          {/* Heading */}
          <h1
            className="text-[clamp(2.5rem,8vw,96px)] bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF] to-[#3B2D44] bg-clip-text text-transparent leading-tight font-normal"
            style={{
              background: "linear-gradient(135deg, #FFFFFF 0%, #3B2D44 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Trade & Swap Smarter, Not Harder.
          </h1>

          {/* Description */}
          <p className="text-[#8E8E93] mt-4 max-w-[726px] text-sm sm:text-base px-2 sm:px-6">
            Access a World of Cryptocurrencies with Ease: Trade, Swap, and
            Invest Securely. Enjoy Low Fees, High Liquidity, and Expert Support
            Every Step of the Way.
          </p>

          {/* CTA Button */}
          <div className="[background:linear-gradient(94.5deg,#652D90_29.73%,rgba(255,159,10,0.61)_181.59%)] p-[0.8px] rounded-[32px] inline-block mt-4">
            <Button
              customStyle="text-white px-6 py-3 text-sm sm:text-base bg-[#070707] rounded-[30px]"
              text="Get started now"
            />
          </div>

          {/* Info Cards */}
          <div className="flex flex-col lg:flex-row gap-6 mt-10 text-white w-full">
            {/* Swapping Card */}
            <div className="flex-1 px-6 py-5 rounded-lg bg-[#070707B2] backdrop-blur-[100px] shadow-2xl flex flex-col gap-4">
              <div className="flex gap-4 items-center">
                <p className="text-xl sm:text-2xl font-semibold">
                  What is swapping?
                </p>
                <img
                  src={arrowright}
                  alt="arrow right icon"
                  className="w-4 sm:w-5"
                />
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <p className="text-sm text-left sm:text-base leading-relaxed sm:pr-6">
                  Crypto swapping is like trading sneakers. You exchange one
                  type of digital currency for another, hoping to get something
                  you think will be more valuable or useful, just like swapping
                  shoes with your friends.
                </p>
                <img src={swapicon} alt="swap icon" className="w-16 sm:w-20" />
              </div>
              <Button
                customStyle="bg-[#79C942] text-[#070707] rounded-full px-6 py-3 text-sm sm:text-base w-fit"
                text="Start swapping today"
              />
            </div>

            {/* Utilities Card */}
            <div className="flex-1 px-6 py-5 rounded-lg bg-gradient-to-r from-[#1D0D2ACC] to-[#652D90CC] backdrop-blur-[4px] shadow-2xl flex flex-col gap-4">
              <div className="flex gap-4 items-center">
                <p className="text-xl sm:text-2xl font-semibold">
                  Pay utilities
                </p>
                <img
                  src={arrowright}
                  alt="arrow right icon"
                  className="w-4 sm:w-5"
                />
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <p className="text-sm text-left sm:text-base leading-relaxed sm:pr-6">
                  Upgrade your bill-paying game with ease. Whether it's topping
                  up your phone or settling your electricity bill, our platform
                  makes it a breeze. Say goodbye to traditional hassles and
                  hello to convenience at your fingertips.
                </p>
                <img
                  src={contactLess}
                  alt="contactless payment"
                  className="w-16 sm:w-20"
                />
              </div>
              <div className="self-start [background:linear-gradient(94.5deg,#652D90_29.73%,rgba(255,159,10,0.61)_181.59%)] p-[0.8px] rounded-[32px] inline-block mt-2">
                <Button
                  text="Pay Bills now"
                  customStyle="text-white px-6 py-3 text-sm sm:text-base bg-[#070707] rounded-[30px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
