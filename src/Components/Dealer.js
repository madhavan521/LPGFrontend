
import React, { useState } from "react";
import DealerDashboardVisual from "./DealerDashboard.js/DealerDashboardVisual";
import DealerDashboard from "./Dashboard/DealerDashboard";

const Dealer = () => {
  const [dealerDashboard, setDealerDashboard] = useState("Dashboard");

  let colordata = dealerDashboard === "Dashboard" ? "#ff512f" : "black";

  return (
    <div className="container-fluid">
      <div className="row">
    
        <div
          className="col-6 text-center"
          style={{ color: colordata }}
          onClick={() => setDealerDashboard("Dashboard")}
        >
         <strong className="h3">𝔻𝕒𝕤𝕙𝕓𝕠𝕒𝕣𝕕</strong> 
        </div>
        <div
          className="col-6 text-center"
          style={{ color: dealerDashboard === "Main" ? "#ff512f" : "black" }}
          onClick={() => setDealerDashboard("Main")}
        >
         <strong className="h3">𝕄𝕒𝕚𝕟 𝕄𝕖𝕟𝕦</strong> 
        </div>
   </div>
  

      {dealerDashboard === "Dashboard" ? <DealerDashboardVisual /> : <DealerDashboard />}
    </div>
  );
};

export default Dealer;

