import React, { useContext, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import toast from "react-hot-toast";
import { ResellerContext } from "../../Context/ResellerContext";

const ResellerUserDelivery = () => {
    const { resellerapi, reseller } = useContext(ResellerContext);
    const [username, setUsername] = useState("");
    const [deliveries, setDeliveries] = useState([{ cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);

    const cylinderTypes = ["5kg", "14kg", "17kg", "19kg", "21kg", "45kg"];

    const handleAddDelivery = () => {
        setDeliveries([...deliveries, { cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);
    };

    const handleRemoveDelivery = (index) => {
        setDeliveries(deliveries.filter((_, i) => i !== index));
    };

    const handleDeliveryChange = (index, field, value) => {
        const updatedDeliveries = [...deliveries];
        updatedDeliveries[index][field] = field === "emptyCylinder" && value !== "" ? -Math.abs(value) : value;
        setDeliveries(updatedDeliveries);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username || deliveries.length === 0) {
            toast.error("Please select a customer and add at least one delivery entry.");
            return;
        }

        for (const delivery of deliveries) {
            if (!delivery.cylinderType || delivery.fullCylinder === "" || delivery.emptyCylinder === "") {
                toast.error("Please fill all fields correctly.");
                return;
            }
        }

        const deliveryData = [{ username }, ...deliveries];

        try {
            const response = await fetch("https://lpgbackend.onrender.com/api/cylinder/entry/user/delivery/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(deliveryData),
            });

            if (!response.ok) throw new Error("Delivery failed");

            toast.success("Cylinders delivered successfully");
            setTimeout(() => {
                resellerapi();
                setUsername("");
                setDeliveries([{ cylinderType: "", fullCylinder: "", emptyCylinder: "" }]);
            }, 500);
        } catch (err) {
            console.error(err);
            toast.error("Error processing delivery");
        }
    };

    return (
        <div className="container-fluid vh-100">
            <h3 className="text-center my-3">ℂ𝕪𝕝𝕚𝕟𝕕𝕖𝕣 𝔻𝕖𝕝𝕚𝕧𝕖𝕣𝕪</h3>
            <div className="card p-4 shadow-lg">
                <h4 className="text-center loginButton text-white py-1 rounded">Delivery Entry</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label"><strong>Customer Name</strong></label>
                        <select className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required>
                            <option value="">Select Customer</option>
                            {reseller.Userdata.map((user, index) => (
                                <option key={index} value={user.customerName}>{user.customerName}</option>
                            ))}
                        </select>
                    </div>

                    {deliveries.map((delivery, index) => (
                        <div key={index} className="mb-4 d-flex align-items-center">
                            <div className="flex-fill me-2">
                                <label className="form-label"><strong>Cylinder Type</strong></label>
                                <select 
                                    className="form-control" 
                                    value={delivery.cylinderType} 
                                    onChange={(e) => handleDeliveryChange(index, "cylinderType", e.target.value)} 
                                    required
                                >
                                    <option value="">Select Cylinder Type</option>
                                    {cylinderTypes.map((type, i) => (
                                        <option key={i} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-fill mx-2">
                                <label className="form-label"><strong>Full Cylinder</strong></label>
                                <input type="number" className="form-control" min="1" value={delivery.fullCylinder} onChange={(e) => handleDeliveryChange(index, "fullCylinder", e.target.value)} required />
                            </div>
                            <div className="flex-fill ms-2">
                                <label className="form-label"><strong>Empty Cylinder</strong></label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    min="0" 
                                    value={delivery.emptyCylinder === "" ? "" : Math.abs(delivery.emptyCylinder)} 
                                    onChange={(e) => handleDeliveryChange(index, "emptyCylinder", e.target.value)} 
                                    required 
                                />
                            </div>
                            {index > 0 && (
                                <button type="button" className="btn loginButton text-light ms-2 mt-4" onClick={() => handleRemoveDelivery(index)}>X</button>
                            )}
                        </div>
                    ))}

                    <div className="d-flex justify-content-center">
                        <button type="button" className="btn loginButton text-light me-2" onClick={handleAddDelivery}>+ Add More</button>
                        <button type="submit" className="btn loginButton text-light">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ResellerUserDelivery;
