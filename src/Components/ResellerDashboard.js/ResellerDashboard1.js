import React, { useContext } from 'react';  
import { ResellerContext } from '../../Context/ResellerContext';  
import { Pie } from 'react-chartjs-2';  
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';  
import { motion } from 'framer-motion';  

ChartJS.register(ArcElement, Tooltip, Legend);  

const ResellerDashboard1 = () => {  
    const { reseller } = useContext(ResellerContext);  

    console.log('Reseller Data:', reseller);  

    if (!reseller?.ResellerTotalCylinder || !reseller?.UserDeliverHistory) {  
        return <div className="text-center mt-5">Loading data...</div>;  
    }  

    let totalFullCylinder = 0;  
    let totalEmptyCylinder = 0;  
    let totalUserDeliverHistory = 0;  

    reseller.ResellerTotalCylinder.forEach(cylinderObj => {  
        Object.values(cylinderObj).forEach(cylinderData => {  
            if (typeof cylinderData === 'object' && cylinderData !== null) {  
                totalFullCylinder += Number(cylinderData.fullCylinder) || 0;  
                totalEmptyCylinder += Math.abs(Number(cylinderData.emptyCylinder)) || 0;  
            }  
        });  
    });  

    reseller.UserDeliverHistory.forEach(delivery => {  
        totalUserDeliverHistory += Number(delivery.fullCylinder) || 0;  
    });  

    const pieData = {  
        labels: ['Full Cylinders', 'Empty Cylinders', 'Cylinder Deliveries'],  
        datasets: [  
            {  
                label: 'Cylinder Data',  
                data: [totalFullCylinder, totalEmptyCylinder, totalUserDeliverHistory],  
                backgroundColor: ['#007BFF', '#dc3545', '#ffc107'],  
                borderWidth: 1,  
            },  
        ],  
    };  

    const hasData = totalFullCylinder > 0 || totalEmptyCylinder > 0 || totalUserDeliverHistory > 0;  

    return (  
        <div className="container-fluid">  
            <div className="row">  
                <div className="col">  
                    {hasData ? (  
                        <motion.div  
                            className="card shadow-lg"  
                            initial={{ opacity: 0 }}  
                            animate={{ opacity: 1 }}  
                            transition={{ duration: 1 }}  
                        >  
                            <div className="card-body">  
                                <Pie data={pieData} />  
                            </div>  
                        </motion.div>  
                    ) : (  
                        <div className="text-center mt-5">No data available</div>  
                    )}  
                </div>  
            </div>  
        </div>  
    );  
};  

export default ResellerDashboard1;
