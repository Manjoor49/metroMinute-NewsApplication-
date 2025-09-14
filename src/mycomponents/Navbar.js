import React from 'react'
import { Link } from "react-router-dom";

export default function Navbar(){
    return (
      <div > 
        <nav className="navbar navbar-expand-lg" style={{ backgroundColor: 'black', color:"white" }}>
            <div className="container-fluid">
                <Link className="navbar-brand" style={{ color:"white" }} to="/">MetroMinute</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" 
                    aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" style={{backgroundColor: 'wheat'}}>
                <span className="navbar-toggler-icon" ></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <Link className="nav-link active" style={{ color:"white" }}  aria-current="page" to="/general">Home</Link>
                    </li>
                    {/* <li className="nav-item">
                        <Link className="nav-link" style={{ color:"white" }}  to="/about">About Us</Link>
                    </li> */}
                    
                    <li className="nav-item dropdown">
                        <Link className="nav-link dropdown-toggle" style={{ color:"white" }}  to="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                           Category
                        </Link>
                    <ul className="dropdown-menu">
                        <li><Link className="dropdown-item" to="/sports">Sports</Link></li>
                        <li><Link className="dropdown-item" to="/politics">Politics</Link></li>
                        <li><Link className="dropdown-item" to="/science">Science</Link></li>
                        <li><Link className="dropdown-item" to="/health">Health</Link></li>
                        <li><Link className="dropdown-item" to="/entertainment">Entertainment</Link></li>
                        <li><Link className="dropdown-item" to="/technology">Technology</Link></li>
                       
                       
                    </ul>
                    </li>

                </ul>

                <form className="d-flex" role="search">
                    <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                    <button className="btn btn-outline-info" type="submit">Search</button>
                </form>
                </div>
            </div>
        </nav>
 
      </div>
    )
}
