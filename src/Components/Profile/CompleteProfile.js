import React, { useState } from "react";  
import toast from "react-hot-toast";  

const CompleteProfile = () => {  
  const [companyName, setCompanyName] = useState("");  
  const [companyAddress, setCompanyAddress] = useState("");  
  const [companyGSTNumber, setCompanyGSTNumber] = useState("");  
  const [phoneNumber1, setPhoneNumber1] = useState("");  
  const [phoneNumber2, setPhoneNumber2] = useState("");  
  const [personAddress, setPersonAddress] = useState("");  

  const handleCompanyNameChange = (e) => setCompanyName(e.target.value);  
  const handleCompanyAddressChange = (e) => setCompanyAddress(e.target.value);  
  const handleCompanyGSTNumberChange = (e) => setCompanyGSTNumber(e.target.value);  
  const handlePhoneNumber1Change = (e) => setPhoneNumber1(e.target.value);  
  const handlePhoneNumber2Change = (e) => setPhoneNumber2(e.target.value);  
  const handlePersonAddressChange = (e) => setPersonAddress(e.target.value);    

  const handleSubmit = async (event) => {  
    event.preventDefault();   
    const formData = {  
        companyName,  
        companyAddress,  
        companyGSTNumber,  
        phoneNumber1,   
        phoneNumber2,  
        personAddress  
    };  

    try {  
        const response = await fetch("https://lpgbackend.onrender.com/api/profile/add", {  
            method: "POST",   
            headers: {  
                "Content-Type": "application/json"  
            },  
            credentials: "include",   
            body: JSON.stringify(formData)  
        });  

        if (!response.ok) {  
            throw new Error("Profile update failed");  
        }  

        toast.success("Profile Updated Successfully");  
        
        // Reset form fields after successful submission  
        setCompanyName("");  
        setCompanyAddress("");  
        setCompanyGSTNumber("");  
        setPhoneNumber1("");  
        setPhoneNumber2("");  
        setPersonAddress("");  

    } catch (error) {  
        console.error("Error submitting form:", error.message);  
        toast.error("Error updating profile");  
    }  
};  

  return (  
    <div className="container mt-4">  
      <div className="card p-4">  {/* Added Card Wrapper */}  
        <h2 className="mb-4 text-center">ℂ𝕠𝕞𝕡𝕝𝕖𝕥𝕖 ℙ𝕣𝕠𝕗𝕚𝕝𝕖</h2>  
        <form onSubmit={handleSubmit} encType="multipart/form-data">  
          <div className="mb-3">  
            <label className="form-label">Company Name</label>  
            <input type="text" className="form-control" value={companyName} onChange={handleCompanyNameChange} required />  
          </div>  

          <div className="mb-3">  
            <label className="form-label">Company Address</label>  
            <input type="text" className="form-control" value={companyAddress} onChange={handleCompanyAddressChange} required />  
          </div>  

          <div className="mb-3">  
            <label className="form-label">Company GST Number</label>  
            <input type="text" className="form-control" value={companyGSTNumber} onChange={handleCompanyGSTNumberChange} required />  
          </div>  

          <div className="mb-3">  
            <label className="form-label">Phone Number 1 (WhatsApp)</label>  
            <input type="text" className="form-control" value={phoneNumber1} onChange={handlePhoneNumber1Change} required />  
          </div>  
          <div className="mb-3">  
            <label className="form-label">Phone Number 2</label>  
            <input type="text" className="form-control" value={phoneNumber2} onChange={handlePhoneNumber2Change} />  
          </div>  

          <div className="mb-3">  
            <label className="form-label">Person's Address</label>  
            <input type="text" className="form-control" value={personAddress} onChange={handlePersonAddressChange} required />  
          </div>  

          <button   
            type="submit"   
            className="btn loginButton w-100 text-light"  // Added text-light and full width  
          >  
            Complete Profile  
          </button>  
        </form>  
      </div>  {/* End of Card Wrapper */}  
    </div>  
  );  
};  

export default CompleteProfile;  