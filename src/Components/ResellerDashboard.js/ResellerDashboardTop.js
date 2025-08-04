import React, { useContext } from 'react';
import { ResellerContext } from '../../Context/ResellerContext';
import { FaGasPump, FaTruck, FaUsers } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

const ResellerDashboardTop = () => {
    const { reseller } = useContext(ResellerContext);

    console.log(reseller);
    if (!reseller || !reseller.ResellerTotalCylinder || !reseller.UserDeliverHistory || !reseller.Userdata) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    let totalFullCylinder = 0;
    let totalEmptyCylinder = 0;
    let resellerTotalUserDeliverHistory = 0;
    let totalReseller = reseller.Userdata.length;

    reseller.ResellerTotalCylinder.forEach(cylinder => {
        Object.values(cylinder).forEach(value => {
            if (typeof value === 'object' && value !== null) {
                totalFullCylinder += Number(value.fullCylinder) || 0;
                totalEmptyCylinder += Number(value.emptyCylinder) || 0;
            }
        });
    });

    reseller.UserDeliverHistory.forEach(delivery => {
        if (delivery.fullCylinder) {
            resellerTotalUserDeliverHistory += Number(delivery.fullCylinder);
        }
       
    });

    // No need for Math.abs(), as we want the correct sum of negatives
    console.log("Total Empty Cylinder:", totalEmptyCylinder);

    const barData = {
        labels: ['Full Cylinders', 'Empty Cylinders', 'Cylinder Deliveries'],
        datasets: [
            {
                label: 'Cylinder Data',
                data: [totalFullCylinder, totalEmptyCylinder, resellerTotalUserDeliverHistory],
                backgroundColor: ['#007BFF', '#dc3545', '#28a745'],
                borderWidth: 1,
            },
        ],
    };

    const lineData = {
        labels: ['Full Cylinders', 'Empty Cylinders', 'Cylinder Deliveries'],
        datasets: [
            {
                label: 'Cylinder Trends',
                data: [totalFullCylinder, totalEmptyCylinder, resellerTotalUserDeliverHistory],
                borderColor: '#ffc107',
                borderWidth: 2,
                fill: false,
                tension: 0.3,
            },
        ],
    };

    const cardVariants = {
        hover: { scale: 1.05, transition: { duration: 0.3 } },
    };

    return (
        <div className="container-fluid mt-5">
            <div className="row">
                {[
                    { title: 'Total Full Cylinders', count: totalFullCylinder, icon: FaGasPump, color: '#007BFF' },
                    { title: 'Total Empty Cylinders', count: totalEmptyCylinder, icon: FaGasPump, color: '#dc3545' },
                    { title: 'Total Cylinder Delivery', count: resellerTotalUserDeliverHistory, icon: FaTruck, color: '#28a745' },
                    { title: 'Total User', count: totalReseller, icon: FaUsers, color: '#ffc107' }
                ].map((item, index) => (
                    <div key={index} className="col-md-6 col-sm-6 col-lg-3">
                        <motion.div className="card text-center mb-4 shadow-sm" whileHover="hover" variants={cardVariants}>
                            <div className="card-body">
                                <item.icon style={{ fontSize: '30px', color: item.color }} />
                                <h6 className="card-title mt-2">{item.title}</h6>
                                <p className="card-text fw-bold" style={{ fontSize: '20px' }}>{item.count}</p>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResellerDashboardTop;
