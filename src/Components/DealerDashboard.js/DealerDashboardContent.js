import React, { useContext } from "react";  
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";  
import { DealerContext } from "../../Context/DealerContext";  

const DealerDashboardContent = () => {  
    const { dealer } = useContext(DealerContext);  

    if (!dealer) {  
        return <div className="text-center"></div>;  
    }  

    // Prepare purchase history data  
    const purchaseData = dealer.PurchaseCylinder ? dealer.PurchaseCylinder.map(item => ({  
        cylinderType: item.purchasecylinderType,  
        fullCylinder: Number(item.purchasefullCylinder),  
        emptyCylinder: Number(item.purchaseemptyCylinder)  
    })) : [];  

    return (  
        <div className="container">  
            {/* Purchase History Chart - Multi-line Chart */}  
            <div className="card shadow-lg p-4 mb-5">  
                <h4 className="text-center text-primary">Purchase History</h4>  
                {purchaseData.length > 0 ? (  
                    <ResponsiveContainer width="100%" height={300}>  
                        <LineChart data={purchaseData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>  
                            <CartesianGrid strokeDasharray="3 3" />  
                            <XAxis dataKey="cylinderType" />  
                            <YAxis />  
                            <Tooltip />  
                            <Legend />  
                            <Line type="monotone" dataKey="fullCylinder" stroke="#007bff" strokeWidth={2} name="Full Cylinders" />  
                            <Line type="monotone" dataKey="emptyCylinder" stroke="#ff4d4d" strokeWidth={2} name="Empty Cylinders" />  
                        </LineChart>  
                    </ResponsiveContainer>  
                ) : (  
                    <p className="text-center">No purchase history available.</p>  
                )}  
            </div>  
        </div>  
    );  
};  

export default DealerDashboardContent;  