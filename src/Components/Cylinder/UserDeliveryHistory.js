

import React, { useContext } from 'react';
import { ResellerContext } from '../../Context/ResellerContext';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const UserDeliveryHistory = () => {
  const { reseller } = useContext(ResellerContext);
  const cylinderData = reseller?.UserDeliverHistory || [];

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('User Delivery History Report', 14, 20);

    const headers = ["S.No", "Username", "Cylinder Type", "Full Cylinder", "Empty Cylinder", "Date", "Time"];
    const data = cylinderData.map((item, index) => [
      index + 1,
      item.username,
      item.cylinderType,
      item.fullCylinder,
      item.emptyCylinder,
      item.date,
      item.time,
    ]);

    autoTable(doc, {
      startY: 30,
      head: [headers],
      body: data,
      theme: 'grid',
      styles: { fontSize: 10, cellPadding: 3 },
      headStyles: { fillColor: [0, 0, 0], textColor: [255, 255, 255] }
    });

    doc.save('User_Delivery_History_Report.pdf');
  };

  return (
    <div className='mt-2'>  
      <h3 className='text-center my-3'>Delivery History</h3>  
      <div className='container card'>  
        <div className='row'>  
          <div className='col-12 mb-3 text-end'>
            <button className='btn loginButton text-light' onClick={generatePDF}>Download Report</button>
          </div>
          {cylinderData.length > 0 ? (  
            <div className='table-responsive'>  
              <table className='table mt-2 table-striped table-bordered'>  
                <thead className='table-head'>  
                  <tr className='bg-dark text-light'>  
                    <th>S.No</th>  
                    <th>Username</th>  
                    <th>Cylinder Type</th>  
                    <th>Full Cylinder</th>  
                    <th>Empty Cylinder</th>  
                    <th>Date</th>  
                    <th>Time</th> 
                  </tr>  
                </thead> 
                <tbody>  
                  {cylinderData.map((item, index) => (  
                    <tr className='table-hover' key={item._id}>  
                      <td className='fw-bold'>{index + 1}</td> 
                      <td className='fw-bold'>{item.username}</td>  
                      <td className='fw-bold'>{item.cylinderType}</td>  
                      <td className='fw-bold text-success'>{item.fullCylinder}</td>  
                      <td className='fw-bold text-danger'>{item.emptyCylinder}</td> 
                      <td className='fw-bold'>{item.date}</td> 
                      <td className='fw-bold'>{item.time}</td>  
                    </tr>  
                  ))}  
                </tbody>  
              </table>  
            </div>  
          ) : (<h3>No Cylinder Available</h3>)}  
        </div>  
      </div>  
    </div>  
  );
}

export default UserDeliveryHistory;