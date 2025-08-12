function LandingStats() {
  return (
    <div className="text-white text-center py-16 px-4 sm:px-8 md:px-16">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold bg-gradient-to-r from-white via-white to-[#3B2D44] bg-clip-text text-transparent">
        Join a thriving community of crypto <br className="hidden md:block" />{" "}
        enthusiasts.
      </h1>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Active Users */}
        <div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#7AC844] to-[#6B2B94] bg-clip-text text-transparent">
            12.4M
          </h2>
          <p className="text-[#C4C4C4] mt-2 text-base sm:text-lg">
            Active Users Worldwide
          </p>
        </div>

        {/* Transactions */}
        <div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#652D90] to-[#FF9F0A9C] bg-clip-text text-transparent">
            $100M
          </h2>
          <p className="text-[#C4C4C4] mt-2 text-base sm:text-lg">
            Facilitate Transactions
          </p>
        </div>

        {/* Satisfaction */}
        <div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-b from-white to-[#3B2D44] bg-clip-text text-transparent">
            98%
          </h2>
          <p className="text-[#C4C4C4] mt-2 text-base sm:text-lg">
            Customer Satisfaction Rate
          </p>
        </div>
      </div>
    </div>
  );
}

export default LandingStats;
