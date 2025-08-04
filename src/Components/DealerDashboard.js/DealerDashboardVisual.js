import React from 'react';  
import DealerDashboardTop from '../DealerDashboard.js/DealerDashboardTop';  
import DealerDashboardContent from '../DealerDashboard.js/DealerDashboardContent';  
import DealerDashboard1 from '../DealerDashboard.js/DealerDashboard1';  
import DealerDashboard2 from '../DealerDashboard.js/DealerDashboard2';  

const DealerDashboardVisual = ({ loading }) => {  
  // Spinner styles  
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
            <DealerDashboardTop />  
          </div>  
          <div className="row">  
            <div className="col-12 col-md-4">  
              <DealerDashboard1 />  
            </div>  
            <div className="col-12 col-md-8">  
              <DealerDashboardContent />  
            </div>  
          </div>  
          <div className="row">  
            <div className="col-12">  
              <DealerDashboard2 />  
            </div>  
          </div>  
        </>  
      )}  
    </div>  
  );  
};  

export default DealerDashboardVisual;  