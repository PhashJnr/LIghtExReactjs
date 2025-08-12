import React from "react";
import { Routes, Route } from "react-router";
import Login from "../components/app/pages/Login";
import Register from "../components/app/pages/Register";
import ConfirmEmail from "../components/app/pages/ConfirmEmail";
import CreateUsername from "../components/app/pages/CreateUsername";
import CreatePin from "../components/app/pages/CreatePin";
import UserInformation from "../components/app/pages/UserInformation";
import PhoneNumberConfirm from "../components/app/pages/PhoneNumberConfirm";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="/create-username" element={<CreateUsername />} />
      <Route path="/create-pin" element={<CreatePin />} />
      <Route path="/user-information" element={<UserInformation />} />
      <Route path="/phone-number-confirm" element={<PhoneNumberConfirm />} />
      {/* Add more routes as needed */}
    </Routes>
  );
}
