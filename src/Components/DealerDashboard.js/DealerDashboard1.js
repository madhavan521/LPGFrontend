import React, { useContext } from 'react';
import { DealerContext } from '../../Context/DealerContext';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend);

const DealerDashboard1 = () => {
    const { dealer } = useContext(DealerContext);
    if (!dealer || !dealer.TotalCylinder || !dealer.CylinderDelivery || !dealer.Reseller) {
        return <div className="text-center mt-5"></div>;
    }

    let totalFullCylinder = 0;
    let totalEmptyCylinder = 0;
    let totalCylinderDelivery = 0;

    dealer.TotalCylinder.forEach(cylinder => {
        for (let key in cylinder) {
            const cylinderArray = cylinder[key];
            if (Array.isArray(cylinderArray) && cylinderArray.length > 0) {
                cylinderArray.forEach(item => {
                    totalFullCylinder += Number(item.fullCylinder);
                    totalEmptyCylinder += Math.abs(Number(item.emptyCylinder));
                });
            }
        }
    });

    dealer.CylinderDelivery.forEach(delivery => {
        if (delivery.fullCylinder) {
            totalCylinderDelivery += Number(delivery.fullCylinder);
        }
        if (delivery.emptyCylinder) {
            totalEmptyCylinder += Math.abs(Number(delivery.emptyCylinder));
        }
    });

    const pieData = {
        labels: ['Full Cylinders', 'Empty Cylinders', 'Cylinder Deliveries'],
        datasets: [
            {
                label: 'Cylinder Data',
                data: [totalFullCylinder, totalEmptyCylinder, totalCylinderDelivery],
                backgroundColor: ['#007BFF', '#dc3545', '#ffc107'],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="container-fluid ">
            <div className="row ">
                <div className="col ">
                    <motion.div className="card shadow-lg" style={{height:"0px"}} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
                        <div className="card-body">
                            <Pie data={pieData}/>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DealerDashboard1;
