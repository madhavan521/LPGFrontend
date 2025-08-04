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

    console.log("Dealer Data:", dealer);
    console.log("User Delivery History:", dealer?.UserDeliveryHistory);

    if (!dealer || !Array.isArray(dealer.UserDeliveryHistory) || dealer.UserDeliveryHistory.length === 0) {  
        console.error("No Delivery History Found or Invalid Data Format");
        return <div className="text-center text-danger">No Delivery History Available</div>;  
    }  

    const cylinderTypes = ["5kg", "14kg", "17kg", "19kg", "21kg", "45kg"];

    const deliveryData = dealer.UserDeliveryHistory.reduce((acc, item) => {  
        const date = item.date?.trim();  
        const cylinderType = item.cylinderType?.trim();  
        const fullCylinder = Number(item.fullCylinder) || 0;

        if (!date || !cylinderType) {
            console.warn("Skipping invalid entry:", item);
            return acc;
        }

        let existingEntry = acc.find(entry => entry.date === date);  
        if (!existingEntry) {  
            existingEntry = { date };  
            cylinderTypes.forEach(type => existingEntry[type] = 0);
            acc.push(existingEntry);  
        }  

        existingEntry[cylinderType] += fullCylinder;  

        return acc;  
    }, []);

    console.log("Processed Delivery Data:", deliveryData);

    return (  
        <div className="container-fluid">  
            <div className="card shadow-lg p-4">   
                <h4 className="text-center text-success">Cylinder Delivery History</h4>  
                <ResponsiveContainer width="100%" height={400}>  
                    <ComposedChart data={deliveryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>  
                        <CartesianGrid strokeDasharray="3 3" />  
                        <XAxis dataKey="date" />  
                        <YAxis />  
                        <Tooltip />  
                        <Legend />  
                        
                        {cylinderTypes.map((cylinderType) => (  
                            <React.Fragment key={cylinderType}>  
                                <Area  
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
                            {cylinderTypes.map((cylinderType) => (  
                                <linearGradient key={cylinderType} id={`area${cylinderType}`} x1="0" y1="0" x2="0" y2="1">  
                                    <stop offset="0%" stopColor={getGradientColor(cylinderType, 0)} stopOpacity={0.8} />  
                                    <stop offset="100%" stopColor={getGradientColor(cylinderType, 1)} stopOpacity={0.4} />  
                                </linearGradient>  
                            ))}  
                        </defs>  
                    </ComposedChart>  
                </ResponsiveContainer>  
            </div>  
        </div>  
    );  
};  

const getStrokeColor = (cylinderType) => {  
    const colors = {  
        "5kg": "#ff4d4d",  
        "14kg": "#ff9900",  
        "17kg": "#33cc33",  
        "19kg": "#0066ff",  
        "21kg": "#cc00ff",  
        "45kg": "#000000"  
    };  
    return colors[cylinderType] || "#000000";  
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
    return colors[cylinderType] ? colors[cylinderType][index] : "#000000";  
};  

export default DealerDashboard2;