import React, { useContext } from 'react';  
import { DealerContext } from '../../Context/DealerContext';  
import { FaGasPump, FaTruck, FaUsers } from 'react-icons/fa'; 
import 'bootstrap/dist/css/bootstrap.min.css';  
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

const DealerDashboardTop = () => {  
    const { dealer } = useContext(DealerContext);  
    if (!dealer || !dealer.TotalCylinder || !dealer.CylinderDelivery || !dealer.Reseller) {  
        return <div className="text-center mt-5">Loading...</div>;   
    }  
    
    let totalFullCylinder = 0;  
    let totalEmptyCylinder = 0;  
    let totalCylinderDelivery = 0;  
    let totalReseller = dealer.Reseller.length;   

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
        
    });  

    const barData = {
        labels: ['Full Cylinders', 'Empty Cylinders', 'Cylinder Deliveries'],
        datasets: [
            {
                label: 'Cylinder Data',
                data: [totalFullCylinder, totalEmptyCylinder, totalCylinderDelivery],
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
                data: [totalFullCylinder, totalEmptyCylinder, totalCylinderDelivery],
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
                {[{
                    title: 'Total Full Cylinders', count: totalFullCylinder, icon: FaGasPump, color: '#007BFF'
                }, {
                    title: 'Total Empty Cylinders', count: totalEmptyCylinder, icon: FaGasPump, color: '#dc3545'
                }, {
                    title: 'Total Cylinder Delivery', count: totalCylinderDelivery, icon: FaTruck, color: '#28a745'
                }, {
                    title: 'Total Resellers', count: totalReseller, icon: FaUsers, color: '#ffc107'
                }].map((item, index) => (
                    <div key={index} className="col-md-3">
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
}  

export default DealerDashboardTop;
