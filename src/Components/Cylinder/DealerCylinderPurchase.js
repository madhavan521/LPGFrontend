import React, { useContext, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import toast from "react-hot-toast";
import { DealerContext } from "../../Context/DealerContext";

const DealerCylinderPurchase = () => {
    const { dealerapi } = useContext(DealerContext);
    const [orders, setOrders] = useState([{ cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);
    
    const cylinderTypes = ["5kg", "14kg", "17kg", "19kg", "21kg", "45kg"];

    const handleOrderChange = (index, field, value) => {
        const updatedOrders = [...orders];
        updatedOrders[index][field] = value;
        setOrders(updatedOrders);
    };

    const addOrder = () => {
        setOrders([...orders, { cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);
    };

    const removeOrder = (index) => {
        if (orders.length > 1) {
            const updatedOrders = orders.filter((_, i) => i !== index);
            setOrders(updatedOrders);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("https://lpgbackend.onrender.com/api/cylinder/entry/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify(orders),
            });
            const result = await response.json();
            if (response.ok) {
                toast.success("Cylinders purchased successfully");
                setTimeout(() => dealerapi(), 500);
                setOrders([{ cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);
            } else {
                toast.error(result.message || "Error processing order");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while processing the order");
        }
    };

    return (
        <div className="container-fluid vh-100">
            <h3 className="text-center my-3">ℙ𝕦𝕣𝕔𝕙𝕒𝕤𝕖 ℂ𝕪𝕝𝕚𝕟𝕕𝕖𝕣</h3>
            <div className="card p-4 shadow-lg">
                <h4 className="text-center loginButton text-white py-1 rounded">Cylinder Data Entry</h4>
                <form onSubmit={handleSubmit} className="w-100">
                    {orders.map((order, index) => (
                        <div key={index} className="mb-4 d-flex align-items-center justify-content-between">
                            <div className="flex-fill me-3">
                                <label className="form-label"><strong>Cylinder Type</strong></label>
                                <select className="form-control" value={order.cylinderType} onChange={(e) => handleOrderChange(index, "cylinderType", e.target.value)} required>
                                    <option value="">Select Cylinder Type</option>
                                    {cylinderTypes.map((type, i) => (
                                        <option key={i} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-fill mx-3">
                                <label className="form-label"><strong>Full Cylinder</strong></label>
                                <input type="number" className="form-control" value={order.fullCylinder} onChange={(e) => handleOrderChange(index, "fullCylinder", e.target.value)} required />
                            </div>
                            <div className="flex-fill ms-3">
                                <label className="form-label"><strong>Empty Cylinder</strong></label>
                                <input type="number" className="form-control" value={order.emptyCylinder} onChange={(e) => handleOrderChange(index, "emptyCylinder", e.target.value)} required />
                            </div>
                            {/* <button type="button" className="btn loginButton text-light m-3" onClick={() => removeOrder(index)}>-</button> */}
                        </div>
                    ))}
                    <div className="d-flex justify-content-between">
                        <button type="button" className="btn  loginButton text-light" onClick={addOrder}>+ Add More</button>
                        <button type="submit" className="btn loginButton text-light">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DealerCylinderPurchase;