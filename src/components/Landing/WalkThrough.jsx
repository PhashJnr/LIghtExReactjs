import Accordion from "../Landing/Accordion";

function WalkThrough() {
  return (
    <div className="w-full px-4 sm:px-8 md:px-16 lg:px-24 my-16">
      {/* Heading */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-[clamp(2rem,6vw,48px)] leading-tight bg-gradient-to-r from-white to-[#3B2D44] bg-clip-text text-transparent font-bold">
          Master the Art of Crypto <br />
          Swapping with These{" "}
          <span className="bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] bg-clip-text text-transparent">
            5 Simple
            <br />
          </span>
          <span className="text-[#652D90]">Steps.</span>
        </h1>
      </div>

      {/* Accordion */}
      <div className="max-w-5xl mx-auto">
        <Accordion />
      </div>
    </div>
  );
}

export default WalkThrough;
