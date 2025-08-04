import React, { useContext } from "react";  
import {   
    ComposedChart,   
    Area,   
    Line,   
    XAxis,   
    YAxis,   
    Tooltip,   
    ResponsiveContainer,   
    Legend,   
    CartesianGrid   
} from "recharts";  
import { DealerContext } from "../../Context/DealerContext";  

const DealerDashboard2 = () => {  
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

    // Prepare delivery history data grouped by date and cylinder type  
    const deliveryData = dealer.CylinderDelivery ? dealer.CylinderDelivery.reduce((acc, item) => {  
        let existingEntry = acc.find(entry => entry.date === item.date);  
        if (!existingEntry) {  
            existingEntry = { date: item.date, "5kg": 0, "14kg": 0, "17kg": 0, "19kg": 0, "21kg": 0, "45kg": 0 };  
            acc.push(existingEntry);  
        }  
        existingEntry[item.cylinderType] += Number(item.fullCylinder);  
        return acc;  
    }, []) : [];  

    return (  
        <div className="container-fluid ">  
            {/* Delivery History - Composed Chart for Multiline Representation */}  
            <div className="card shadow-lg p-4" >   
                <h4 className="text-center text-success">Cylinder Delivery History</h4>  
                {deliveryData.length > 0 ? (  
                    <ResponsiveContainer width="100%" height={400}>  
                        <ComposedChart data={deliveryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>  
                            <CartesianGrid strokeDasharray="3 3" />  
                            <XAxis dataKey="date" />  
                            <YAxis />  
                            <Tooltip />  
                            <Legend />  
                            
                            {/* Area and Line Charts for Different Cylinder Types */}  
                            {["5kg", "14kg", "17kg", "19kg", "21kg", "45kg"].map((cylinderType, index) => (  
                                <React.Fragment key={cylinderType}>  
                                    <Area   style={{height:"360px"}}
                                        type="monotone"   
                                        dataKey={cylinderType}   
                                        fill={`url(#area${cylinderType})`}   
                                        stroke="transparent"   
                                        name={`${cylinderType} Cylinders`}   
                                    />  
                                    <Line   
                                        type="monotone"   
                                        dataKey={cylinderType}   
                                        stroke={getStrokeColor(cylinderType)}   
                                        strokeWidth={2}   
                                        dot={{ r: 3 }}   
                                    />  
                                </React.Fragment>  
                            ))}  

                            <defs>  
                                {["5kg", "14kg", "17kg", "19kg", "21kg", "45kg"].map((cylinderType) => (  
                                    <linearGradient key={cylinderType} id={`area${cylinderType}`} x1="0" y1="0" x2="0" y2="1">  
                                        <stop offset="0%" stopColor={getGradientColor(cylinderType, 0)} stopOpacity={0.8} />  
                                        <stop offset="100%" stopColor={getGradientColor(cylinderType, 1)} stopOpacity={0.4} />  
                                    </linearGradient>  
                                ))}  
                            </defs>  
                        </ComposedChart>  
                    </ResponsiveContainer>  
                ) : (  
                    <p className="text-center">No delivery history available.</p>  
                )}  
            </div>  
        </div>  
    );  
};  

// Color Mapping Functions  
const getStrokeColor = (cylinderType) => {  
    switch (cylinderType) {  
        case "5kg": return "#ff4d4d";  
        case "14kg": return "#ff9900";  
        case "17kg": return "#33cc33";  
        case "19kg": return "#0066ff";  
        case "21kg": return "#cc00ff";  
        case "45kg": return "#000000";  
        default: return "#000000";  
    }  
};  

const getGradientColor = (cylinderType, index) => {  
    const colors = {  
        "5kg": ["#ff4d4d", "#ff9999"],  
        "14kg": ["#ff9900", "#ffcc99"],  
        "17kg": ["#33cc33", "#99ff99"],  
        "19kg": ["#0066ff", "#99ccff"],  
        "21kg": ["#cc00ff", "#e699ff"],  
        "45kg": ["#000000", "#666666"]  
    };  
    return colors[cylinderType][index];  
};  

export default DealerDashboard2;  