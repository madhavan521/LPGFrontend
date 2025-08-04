import React, { useContext } from 'react';
import { DealerContext } from '../../Context/DealerContext';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const DealerPurchaseHistory = () => {
    const { dealer } = useContext(DealerContext);
    const cylinderData = dealer?.PurchaseCylinder || [];

    console.log(cylinderData);

    // Function to generate PDF report
    const generateReport = () => {
        const doc = new jsPDF();

        // Set title
        doc.setFontSize(18);
        doc.text("Dealer Purchase History", 14, 20);

        // Define table headers
        const headers = [["S.No", "Cylinder Type", "Full Cylinder", "Empty Cylinder", "Date", "Time"]];

        // Define table data
        const data = cylinderData.map((item, index) => [
            index + 1,
            item.purchasecylinderType,
            item.purchaseemptyCylinder,
            item.purchasefullCylinder,
            item.purchaseDate,
            item.purchaseTime
        ]);

        // Generate table with autoTable
        autoTable(doc, {
            startY: 30, // Position below the title
            head: headers,
            body: data,
            theme: "grid",
            styles: { fontSize: 10, cellPadding: 3 },
            headStyles: { fillColor: [0, 0, 0], textColor: [255, 255, 255] } // Dark header with white text
        });

        // Save PDF
        doc.save("DealerPurchaseHistoryReport.pdf");
    };

    return (
        <div className='mt-2'>
            <h3 className='text-center my-3'>𝔻𝕖𝕒𝕝𝕖𝕣 ℙ𝕦𝕣𝕔𝕙𝕒𝕤𝕖 ℍ𝕚𝕤𝕥𝕠𝕣𝕪</h3>
            <div className="container card">
                <div className="row">
                    <div className="col-12 mb-3 text-end">
                        <button className='btn loginButton text-light' onClick={generateReport}>
                            Generate Report
                        </button>
                    </div>
                    {cylinderData.length > 0 ? (
                        <div className='table-responsive'>
                            <table className='table mt-2 table-striped table-bordered'>
                                <thead className='table-head'>
                                    <tr className='bg-dark text-light'>
                                        <th className='bg-dark text-light'>S.No</th>
                                        <th className='bg-dark text-light'>Cylinder Type</th>
                                        <th className='bg-dark text-light'>Full Cylinder</th>
                                        <th className='bg-dark text-light'>Empty Cylinder</th>
                                        <th className='bg-dark text-light'>Date</th>
                                        <th className='bg-dark text-light'>Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cylinderData.map((item, index) =>
                                        <tr className='table-hover' key={item._id}>
                                            <td className='fw-bold'>{index + 1}</td>
                                            <td className="fw-bold">{item.purchasecylinderType}</td>
                                            <td className="fw-bold text-danger">{item.purchasefullCylinder}</td>
                                             <td className="fw-bold text-success">{item.purchaseemptyCylinder}</td>
                                            <td className="fw-bold">{item.purchaseDate}</td>
                                            <td className="fw-bold">{item.purchaseTime}</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    ) : (<h3>No Cylinder Available</h3>)}
                </div>
            </div>
        </div>
    );
}

export default DealerPurchaseHistory;
