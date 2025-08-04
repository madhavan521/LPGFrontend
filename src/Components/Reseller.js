
import React, { useState } from "react";
import ResellerDashboardVisual from "./ResellerDashboard.js/ResellerDashboardVisual";
import ResellerDashboard from "./Dashboard/ResellerDashboard";

const Reseller = () => {
  const [resellerDashboard, setResellerDashboard] = useState("Dashboard");

  let colordata = resellerDashboard === "Dashboard" ? "#ff512f" : "black";

  return (
    <div className="container-fluid">
      <div className="row">
    
        <div
          className="col-6 text-center"
          style={{ color: colordata }}
          onClick={() => setResellerDashboard("Dashboard")}
        >
         <strong className="h3">𝔻𝕒𝕤𝕙𝕓𝕠𝕒𝕣𝕕</strong> 
        </div>
        <div
          className="col-6 text-center"
          style={{ color: resellerDashboard === "Main" ? "#ff512f" : "black" }}
          onClick={() => setResellerDashboard("Main")}
        >
         <strong className="h3">𝕄𝕒𝕚𝕟 𝕄𝕖𝕟𝕦</strong> 
        </div>
   </div>
  

      {resellerDashboard === "Dashboard" ? <ResellerDashboardVisual /> : <ResellerDashboard />}
    </div>
  );
};

export default Reseller;

