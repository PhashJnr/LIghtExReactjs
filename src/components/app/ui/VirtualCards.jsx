import cardDesign1 from "../../../assets/imgs/cardDesign1.svg";
import cardDesign2 from "../../../assets/imgs/cardDesign2.svg";
import cardBgStroke1 from "../../../assets/imgs/cardBgStrokeVertical.svg";
import logo from "../../../assets/Logo/LightEX logo2 PNG.png";

function VirtualCards() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row z-[20]">
      {/* Left Side - Text Content */}
      <div className="px-6 py-10 md:px-[53px] md:py-0 flex items-center justify-center bg-white dark:bg-[#070707] w-full md:w-1/2">
        <div className="max-w-md text-center md:text-left space-y-4">
          <img src={logo} className="h-[32px] mx-auto md:mx-0" alt="logo" />
          <h1 className="text-[#FF9F0A] text-[15.5px] font-bold">
            Coming soon
          </h1>
          <h1 className="text-[24px] md:text-[30px] font-bold bg-gradient-to-r from-[#652D90] to-[#FF9F0A] bg-clip-text text-transparent leading-snug">
            Instant payment <br /> with our Smart Card
          </h1>
          <p className="text-[#48484A] dark:text-[#D1D1D1] text-sm md:text-base">
            Experience seamless transactions on-the-go with our upcoming Smart
            Card. Enjoy instant payments and greater convenience!
          </p>
        </div>
      </div>

      {/* Right Side - Cards */}
      <div className="relative bg-[#79C942] dark:bg-[#557B35] w-full md:w-1/2 px-6 py-10 flex items-center justify-center">
        <div className="absolute inset-0 top-[-20%] z-[-10] overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={cardBgStroke1}
            alt="background"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-col lg:flex-row items-center justify-center gap-6">
          <img
            src={cardDesign1}
            alt="virtual card"
            className="h-[240px] md:h-[374px]"
          />
          <img
            src={cardDesign2}
            alt="virtual card"
            className="h-[240px] md:h-[374px] md:mt-[50px] lg:mt-0"
          />
        </div>
      </div>
    </div>
  );
}

export default VirtualCards;
