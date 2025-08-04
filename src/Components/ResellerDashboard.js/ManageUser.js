import React, { useContext, useState } from 'react';  
import { ResellerContext } from '../../Context/ResellerContext';  
import { Link } from 'react-router-dom';  
import { FaUserCircle } from 'react-icons/fa'; 

const ManageUser = () => {  
  const { reseller } = useContext(ResellerContext);  
  const [search, setSearch] = useState('');

  const filteredUsers = search.trim()
    ? reseller.Userdata?.filter((user) =>
        user.customerName.toLowerCase().includes(search.toLowerCase())
      )
    : reseller.Userdata;

  return (  
    <div className="container py-4">  
      <h2 className='text-center mb-4'>𝕄𝕒𝕟𝕒𝕘𝕖 𝕌𝕤𝕖𝕣𝕤</h2>  
      
      {/* Search Input */}
      <div className="row justify-content-center mb-4">  
        <div className="col-md-12">  
          <input  
            type="text"  
            className="form-control shadow-sm p-2"   
            placeholder="Search by customer name..."   
            style={{ border: "2px solid rgb(173, 170, 169)", borderRadius: "20px" }}   
            value={search}   
            onChange={(e) => setSearch(e.target.value)}   
          />  
        </div>  
      </div>  
      
      <div className="row">  
        {filteredUsers && filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div key={user._id} className="col-lg-4 col-md-6 mb-4">  
              <Link to="/reseller" className="text-decoration-none">  
                <div className="card shadow border-0 rounded-4 card-hover">  
                  <div className="card-body text-center p-4">  
                    <FaUserCircle   
                      size={60}    
                      color='rgb(129, 129, 129)'   
                      className="mb-3"   
                    />  
                    <h5 className="fw-bold mb-1 text-dark">Name: <span className="text-primary">{user.customerName}</span></h5>  
                    <p className="text-muted mb-2">Phone: {user.customerPhoneNo || "N/A"}</p>   
                    <hr />  
                    <h6 className="text-muted small">Shop Name: <span className="">{user.shopName || "N/A"}</span></h6>  
                    <p className="text-muted small">Address: {user.customerAddress || "N/A"}</p>  
                    <p className="text-muted small">Location: {user.customerLocation || "N/A"}</p>  
                  </div>  
                </div>  
              </Link>  
            </div>  
          ))  
        ) : (  
          <div className="col-12 text-center mt-4">  
            <h4 className="text-danger">==== No User Found ====</h4>  
          </div>  
        )}  
      </div>  
    </div>  
  );  
};  

export default ManageUser;