import React from 'react';  
import ResellerDashboardTop from '../ResellerDashboard.js/ResellerDashboardTop';  
import ResellerDashboardContent from '../ResellerDashboard.js/ResellerDashboardContent';  
import ResellerDashboard1 from '../ResellerDashboard.js/ResellerDashboard1';  
import ResellerDashboard2 from '../ResellerDashboard.js/ResellerDashboard2';  

const ResellerDashboardVisual = ({ loading }) => {  
  const spinnerStyle = {  
    border: '8px solid rgba(255, 255, 255, 0.3)',  
    borderTop: '8px solid #f09819',  
    borderRadius: '50%',  
    width: '50px',  
    height: '50px',  
    animation: 'spin 1s linear infinite',  
    boxShadow: '0px 0px 14px -7px #f09819',  
    backgroundImage: 'linear-gradient(45deg, #FF512F 0%, #F09819 51%, #FF512F 100%)',  
    display: 'inline-block',  
    margin: 'auto',  
  };  

  // Keyframes for the spin animation  
  const keyframes = `  
    @keyframes spin {  
      0% { transform: rotate(0deg); }  
      100% { transform: rotate(360deg); }  
    }  
  `;  

  // Create a style element for keyframes  
  const keyframesStyle = document.createElement("style");  
  keyframesStyle.appendChild(document.createTextNode(keyframes));  
  document.head.appendChild(keyframesStyle);  

  return (  
    <div className="container-fluid">  
      {loading ? (  
        <div style={{ textAlign: 'center', padding: '20px' }}>  
          <div style={spinnerStyle} />  
        </div>  
      ) : (  
        <>  
          <div className="row">  
            <ResellerDashboardTop />  
          </div>  
        <div className="row">  
            <div className="col-12 col-md-4">  
              <ResellerDashboard1 />  
            </div>  
            <div className="col-12 col-md-8">  
              <ResellerDashboardContent />  
            </div>  
          </div>  
          <div className="row">  
         <div className="col-12">  
              {/* <ResellerDashboard2 />   */}
            </div>   
          </div>  
        </>  
      )}  
    </div>  
  );  
};  

export default ResellerDashboardVisual;  