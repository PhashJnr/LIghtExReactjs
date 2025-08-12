import { useAppUI } from "../../../contexts/AppUIContext";
import showBalance from "../../../assets/icons/showBalance.svg";
import hideBalance from "../../../assets/icons/hideBalance.svg";

function Balance() {
  const { showUserBalance, handleShowBalance } = useAppUI();

  return (
    <>
      <div className="flex gap-[10px] items-center dark:text-[#F8F8F8] ">
        <h1>Your Balance</h1>
        <img
          onClick={handleShowBalance}
          src={showUserBalance ? showBalance : hideBalance}
          alt="show balance"
          className="cursor-pointer"
        />
      </div>
      <div>
        <h1 className="font-bold text-[#070707] dark:text-[#EBEBEB] text-[30px] ">
          ${showUserBalance ? "0.00" : "****"}{" "}
        </h1>
      </div>
    </>
  );
}

export default Balance;
