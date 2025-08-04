import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';  
import { FaUserCircle } from 'react-icons/fa'; 

const TotalDealers = () => {
    const [dealerdata, setDealerdata] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8000/api/reseller/push/get', {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        .then(res => res.json())
        .then(result => {
            console.log(result);
            setDealerdata(result);
        });
    }, []);

    return (
        <div className="container py-4">
            <h3 className="text-center text-uppercase text-dark mb-4">
                🚀 𝔻𝕖𝕒𝕝𝕖𝕣𝕤 ℍ𝕦𝕓
            </h3>

            <div className="row justify-content-center">
                {Array.isArray(dealerdata) &&
                    dealerdata.map((user) => (
                        <div key={user._id} className="col-lg-4 col-md-6 col-sm-12 mb-4">
                            <Link to="" className="text-decoration-none">
                                <div
                                    className="card border-0 shadow-lg text-center p-4"
                                    style={{
                                      height:"",
                                        borderRadius: "15px",
                                        transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                                        background: "#f8f9fa",
                                        backdropFilter: "blur(8px)",
                                        boxShadow: "0px 6px 15px rgba(0, 0, 0, 0.1)",
                                        border: "1px solid rgba(0, 0, 0, 0.1)"
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = "translateY(-8px)";
                                        e.currentTarget.style.boxShadow = "0px 12px 30px rgba(0, 0, 0, 0.2)";
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow = "0px 6px 15px rgba(0, 0, 0, 0.1)";
                                    }}
                                >
                                    <FaUserCircle
                                        size={70}
                                        className="text-primary mb-3"
                                        style={{ display: "block", margin: "0 auto" }}
                                    />
                                    <h5 className="mb-2 text-dark fw-bold">
                                        {user.username || "N/A"}
                                    </h5>
                                    <p className="mb-1">
                                        <strong className="text-muted">Company Name:</strong> {user.Profile[0]?.companyName || "N/A"}
                                    </p>
                                    <p className="mb-1">
                                        <strong className="text-muted">GST Number:</strong> {user.Profile[0]?.companyGSTNumber || "N/A"}
                                    </p>
                                    <p className="mb-1">
                                        <strong className="text-muted">Address:</strong> {user.Profile[0]?.companyAddress || "N/A"}
                                    </p>
                                    <p className="mb-1">
                                        <strong className="text-muted">Phone:</strong> {user.Profile[0]?.phoneNumber1 || "N/A"}
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))}
            </div>
        </div>
    );
}

export default TotalDealers;
