import React from 'react'
import Fisat_header from './Fisat_header'
const Home = () => {
  return (
    <div>
       <div className="container">
        <div className="row g-3">
            <div className="d-flex align-items-center justify-content-center vh-100">
             {/* <div className="card shadow-lg p-4" style={{ maxWidth: "400px", width: "100%" }}></div> */}
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
            <div className="col col-12 col-lg-6 col-xl-6">
                <img src="https://careermudhra.com/wp-content/uploads/federal-institute-of-science-and-technology-fisat-ernakulam-jpg.webp"alt="Logo" className="img-fluid mb-3"
          style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "8px" }} />
            </div>
              <h3 className="mb-4">Login</h3>

                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-12">
                         <label for="" className="form-label">Username</label>
                         <input type="text" className="form-control" />
                     </div>
                      <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-12">
                         <label for="" className="form-label">Password</label>
                         <input type= "password" className="form-control" />
                    </div>
                    <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-12 d-flex justify-content-end mb-3">
                            <a href="#" className="text-decoration-none">Forgot Password? </a>
                        </div>

                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-12 text-center">
                    <button className="btn btn-primary w-50">Login</button>
                    
                </div>   
                </div>
                    
                </div>
                </div>
            </div>
        
       </div>


    </div>
  )
}

export default Home