import React, { useContext } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { ResellerContext } from "../../Context/ResellerContext";

const ResellerDashboardContent = () => {
    const { reseller } = useContext(ResellerContext);

    if (!reseller) {
        return <div className="text-center">Loading...</div>;
    }

    // Prepare purchase history data with sorting and numeric conversion
    const purchaseData = reseller.ResellerPurchaseCylinder
        ? reseller.ResellerPurchaseCylinder
              .map(item => ({
                  date: item.date, // Keeping track of the date
                  cylinderType: item.cylinderType,
                  fullCylinder: Number(item.fullCylinder) || 0,
                  emptyCylinder: Number(item.emptyCylinder) || 0
              }))
              .sort((a, b) => new Date(a.date) - new Date(b.date)) // Sort data by date
        : [];

    return (
        <div className="container">
            {/* Purchase History Chart - Multi-line Chart */}
            <div className="card shadow-lg p-4 mb-5">
                <h4 className="text-center text-primary">Purchase History</h4>
                {purchaseData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={purchaseData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="date"
                                tickFormatter={date => new Date(date).toLocaleDateString("en-US", { day: "numeric", month: "short" })} // Display only "Mar 5"
                            />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="fullCylinder"
                                stroke="#007bff"
                                strokeWidth={2}
                                name="Full Cylinders"
                            />
                            <Line
                                type="monotone"
                                dataKey="emptyCylinder"
                                stroke="#ff4d4d"
                                strokeWidth={2}
                                name="Empty Cylinders"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-center">No purchase history available.</p>
                )}
            </div>
        </div>
    );
};

export default ResellerDashboardContent;
