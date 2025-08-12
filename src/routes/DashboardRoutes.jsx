import MainLayout from "../components/app/layouts/MainLayout";
import Home from "../components/app/ui/Home";
import Assets from "../components/app/ui/Assets";
import Deposit from "../components/app/ui/Deposit";
import Withdraw from "../components/app/ui/Withdraw";
import WithdrawAddress from "../components/app/ui/WithdrawAddress";
import WithdrawTag from "../components/app/ui/WithdrawTag";
import Swap from "../components/app/ui/Swap";
import Utilities from "../components/app/ui/Utilities";
import Airtime from "../components/app/ui/Airtime";
import Sport from "../components/app/ui/Sport";
import Electricity from "../components/app/ui/Electricity";
import Internet from "../components/app/ui/Internet";
import Cable from "../components/app/ui/Cable";
import Education from "../components/app/ui/Education";
import More from "../components/app/ui/More";
import History from "../components/app/ui/History";
import Referrals from "../components/app/ui/Referrals";
import VirtualCards from "../components/app/ui/VirtualCards";
import Notifications from "../components/app/ui/Notifications";
import Settings from "../components/app/ui/Settings";
import Profile from "../components/app/ui/Profile";
import Security from "../components/app/ui/Security";
import PaymentMethod from "../components/app/ui/PaymentMethod";
import Verification from "../components/app/ui/Verification";
import { Routes, Route, Navigate } from "react-router-dom";

function DashboardRoutes() {
  return (
    <Routes>
      <Route path="app" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="my-assets" element={<Assets />} />
        <Route path="deposit" element={<Deposit />} />
        <Route path="withdraw" element={<Withdraw />}>
          <Route index element={<Navigate to="withdraw-to-address" />} />
          <Route path="withdraw-to-tag" element={<WithdrawTag />} />
          <Route path="withdraw-to-address" element={<WithdrawAddress />} />
        </Route>
        <Route path="swap" element={<Swap />} />
        <Route path="utilities" element={<Utilities />}>
          <Route index element={<Navigate to="electricity" replace />} />
          <Route path="airtime" element={<Airtime />} />
          <Route path="sport" element={<Sport />} />
          <Route path="electricity" element={<Electricity />} />
          <Route path="internet" element={<Internet />} />
          <Route path="cable" element={<Cable />} />
          <Route path="education" element={<Education />} />
        </Route>
        <Route path="more" element={<More />}>
          <Route index element={<Navigate to="history" />} />
          <Route path="history" element={<History />} />
          <Route path="virtual-cards" element={<VirtualCards />} />
          <Route path="referrals" element={<Referrals />} />
        </Route>
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />}>
          <Route index element={<Navigate to="my-profile" />} />
          <Route path="my-profile" element={<Profile />} />
          <Route path="security-settings" element={<Security />} />
          <Route path="payment-methods" element={<PaymentMethod />} />
          <Route path="verification" element={<Verification />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default DashboardRoutes;
