import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../containers/Dashboard/Dashboard";
import Analytics from "../containers/DashAnalytics/Analytics";
import Content from "../containers/Content/Content";
import Customization from "../containers/Customization/Customization";
import Buyer from "../containers/Users/Buyers/Buyer";
import Seller from "../containers/Users/Sellers/Seller";
import Property from "../containers/Property/Property";
import SellerCreatePropertyPage from "../containers/Seller Pages/SellerCreatePropertyPage";
const Approutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />}></Route>
        <Route path="/analytics" element={<Analytics />}></Route>
        <Route path="/content" element={<Content />}></Route>
        <Route path="/customization" element={<Customization />}></Route>
        <Route path="/buyer" element={<Buyer />}></Route>
        <Route path="/seller" element={<Seller />}></Route>
        <Route path="/property" element={<Property />}></Route>
        <Route
          path="/addproperty"
          element={<SellerCreatePropertyPage />}
        ></Route>
      </Routes>
    </>
  );
};

export default Approutes;
