import React, { useContext, useState } from 'react';  
import { DealerContext } from '../../Context/DealerContext';  
import { Link } from 'react-router-dom';  
import { FaUserCircle } from 'react-icons/fa';   

const Managedealer = () => {  
  const { dealer } = useContext(DealerContext);  
  const [search, setSearch] = useState('');  

  const filteredUsers = search.trim()  
    ? dealer.Reseller.filter(user => user.username.toLowerCase().includes(search.toLowerCase()))  
    : dealer.Reseller || [];  

  return (  
    <div className="container py-4">  
      <h2 className='text-center mb-4'>𝕄𝕪 ℝ𝕖𝕤𝕖𝕝𝕝𝕖𝕣</h2>  
      
      <div className="row justify-content-center mb-4">  
        <div className="col-md-12">  
          <input  
            type="text"  
            className="form-control  shadow-sm p-2"   
            placeholder="Search by customer name..."   
            style={{ border: "2px solid rgb(173, 170, 169)", borderRadius: "20px" }}   
            value={search}   
            onChange={(e) => setSearch(e.target.value)}   
          />  
        </div>  
      </div>  
      
      <div className="row">  
        {filteredUsers.length > 0 ? (  
          filteredUsers.map(user => (  
            <div key={user._id} className="col-lg-4 col-md-6 mb-4">  
              <Link to={`/dealer/${user._id}`} className="text-decoration-none">  
                <div className="card  shadow border-0 rounded-4 card-hover" style={{height:"300px"}}>  
                  <div className="card-body text-center p-4">  
                    <FaUserCircle size={60} color='rgb(129, 129, 129)' className="mb-3" />   
                    <div className="company-info">  
                      <h5 className="fw-bold mb-1 text-dark">Name: {user.fullname}</h5>  
                      <hr />  
                      <h6 className="text-primary fw-bold">Shop Name: {user.Profile.length > 0 ? user.Profile[0].companyName : "N/A"}</h6>  
                      <p className="text-muted small">Address: {user.Profile.length > 0 ? user.Profile[0].companyAddress : "N/A"}</p>  
                      <span className="badge bg-secondary">GST: {user.Profile.length > 0 ? user.Profile[0].companyGSTNumber : "N/A"}</span>  
                    </div>  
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

export default Managedealer;
