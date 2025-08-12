import { useState } from "react";
import searchIcon from "../../../assets/icons/search.svg";
import swapIcon from "../../../assets/icons/arrowswapHistory.svg";
import receiptIcon from "../../../assets/icons/receiptHistory.svg";
import electricityIcon from "../../../assets/icons/receiptHistory.svg"; // Replace if needed
import subscriptionIcon from "../../../assets/icons/receiptHistory.svg"; // Replace if needed
import tokenSaleIcon from "../../../assets/icons/arrowswapHistory.svg"; // Replace if needed

const allTransactions = [
  {
    icon: swapIcon,
    type: "Swap",
    detail: "0.095Btc - 6Eth",
    date: "09-02-204 - 12:30:43",
    status: "Successful",
  },
  {
    icon: electricityIcon,
    type: "Electricity Payment",
    detail: "-$4,900",
    date: "09-02-204 - 12:30:43",
    status: "Successful",
  },
  {
    icon: subscriptionIcon,
    type: "Subscription",
    detail: "-$199",
    date: "08-02-204 - 11:10:21",
    status: "Successful",
  },
  {
    icon: tokenSaleIcon,
    type: "Token Sale",
    detail: "+$8,700",
    date: "08-02-204 - 09:15:00",
    status: "Successful",
  },
  {
    icon: swapIcon,
    type: "Swap",
    detail: "0.01Btc - 0.3Eth",
    date: "07-02-204 - 08:45:00",
    status: "Successful",
  },
];

function History() {
  const [visibleCount, setVisibleCount] = useState(4);
  const visibleTransactions = allTransactions.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 2);
  };

  return (
    <div className="flex justify-center my-6 px-4">
      <div className="bg-white dark:bg-[#1C1C1E] shadow-sm rounded-[12px] w-full max-w-[800px] overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 px-5 pb-4 bg-[#f8f8f8] dark:bg-[#2A2A2D] rounded-t-[12px]">
          <div className="p-2 bg-[#EBEBEB] dark:bg-[#3A3A3C] text-[#1a1a1a] dark:text-[#EBEBEB] rounded-[4px]">
            <p>This Week</p>
          </div>

          <div className="relative w-full md:w-auto">
            <img
              src={searchIcon}
              alt="search icon"
              className="absolute top-1/2 left-3 transform -translate-y-1/2 w-4 h-4"
            />
            <input
              type="text"
              placeholder="Search by ID"
              className="w-full md:w-[250px] pl-10 pr-4 py-2 rounded-full border border-[#F8F8F8] dark:border-[#3A3A3C] shadow-sm focus:outline-none text-sm bg-white dark:bg-[#2A2A2D] text-[#48484A] dark:text-[#EBEBEB]"
            />
          </div>
        </div>

        {/* Date range and total */}
        <div className="flex flex-col sm:flex-row justify-between gap-2 py-2 px-6 dark:text-[#EBEBEB]">
          <div className="flex gap-2 text-sm">
            <p>01-02-24</p>
            <p>to</p>
            <p>31-02-24</p>
          </div>
          <p className="text-[#652D90] dark:text-[#79C942] font-medium text-sm">
            Total $120,798
          </p>
        </div>

        {/* Label row */}
        <div className="bg-[#F8F8F8] dark:bg-[#2A2A2D] py-1 px-6 text-sm font-medium text-[#48484A] dark:text-[#EBEBEB]">
          <p>Today</p>
        </div>

        {/* Transactions */}
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            {visibleTransactions.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center gap-4 py-3 px-6 hover:bg-[#f8f8f8] dark:hover:bg-[#2A2A2D] text-sm whitespace-nowrap text-[#1a1a1a] dark:text-[#EBEBEB]"
              >
                <div className="flex items-center gap-2 min-w-[140px]">
                  <img src={item.icon} alt="icon" className="w-4 h-4" />
                  <p>{item.type}</p>
                </div>
                <div className="min-w-[120px] text-[#48484A] dark:text-[#D4D4D4]">
                  {item.detail}
                </div>
                <div className="min-w-[180px] text-[#48484A] dark:text-[#D4D4D4]">
                  {item.date}
                </div>
                <div className="flex items-center gap-2 min-w-[120px] text-green-700 cursor-pointer">
                  <p>{item.status}</p>
                  <img
                    src={receiptIcon}
                    alt="receipt icon"
                    className="w-4 h-4"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Load More */}
        {visibleCount < allTransactions.length && (
          <div className="text-center py-4">
            <button
              className="text-[#652D90] dark:text-[#79C942] font-medium hover:underline cursor-pointer"
              onClick={handleLoadMore}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
