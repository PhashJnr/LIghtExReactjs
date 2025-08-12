import { useAppUI } from "../../../contexts/AppUIContext";
import styles from "../../../components/app/ui/withdraw.module.css";
import { NavLink, Outlet } from "react-router-dom";
import withdrawIcon from "../../../assets/icons/directSend.svg";

function Withdraw() {
  const { selectedCoin } = useAppUI();

  const getImage = (imageName) => {
    return new URL(`../../../assets/assetsIcons/${imageName}`, import.meta.url)
      .href;
  };

  return (
    <div className="h-[100vh] flex justify-center items-start gap-[30px] my-[50px]  ">
      <div className="bg-[#fff] rounded-[8px] w-[600px] p-[20px] ">
        <div>
          <h1 className="text-[##1C1C1E] font-bold ">Withdraw Token</h1>

          <Outlet />
        </div>
      </div>

      <div
        className={`${styles.selectWithdrawType} flex flex-col gap-[20px] self-start `}
      >
        <NavLink className="" to="withdraw-to-address">
          <div className="py-[8px]  px-[12px] flex border-[2px] border-[#652d90] rounded-full  ">
            <img src={withdrawIcon} alt="withdraw icon" />
            <p className="text-medium text-[15.6px]  ">Use wallet address</p>
          </div>
        </NavLink>

        <NavLink to="/app/withdraw/withdraw-to-tag" className="">
          <div className="py-[8px] px-[12px] flex border-[2px] border-[#652d90] rounded-full  ">
            <img src={withdrawIcon} alt="withdraw icon" />

            <p>Use user tag</p>
          </div>
        </NavLink>
      </div>
    </div>
  );
}

export default Withdraw;
