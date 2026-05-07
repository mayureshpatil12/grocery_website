import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
      <div>
      <nav className="navbar navbar-expand-lg shadow-sm sticky-top" style={{ background: "linear-gradient(90deg, #2EB62C, #57C84D)",}}>
        <div className="container-fluid px-4">

          <Link className="navbar-brand fw-bold fs-4 text-white" to="/" style={{ letterSpacing: "0.5px" }}> 🛒 Kalwa Mart </Link>

    <button className="navbar-toggler bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">

      <ul className="navbar-nav me-auto ms-4 gap-3">
        <li className="nav-item">
          <Link className="nav-link text-white fw-semibold" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fw-semibold" to="/products">Products</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fw-semibold" to="/services">Services</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white fw-semibold" to="/contactus">Contact Us</Link>
        </li>
      </ul>

      <form className="d-flex align-items-center gap-2">
        <input className="form-control" type="search" placeholder="Search groceries, fruits, snacks..." aria-label="Search"
         style={{
            width: "260px",
            borderRadius: "30px",
            border: "none",
            paddingLeft: "15px",
          }}
        />
        <button className="btn btn-light fw-semibold px-4" type="submit" style={{ borderRadius: "30px" }}> Search </button>
      </form>

    </div>
        </div>
      </nav>
      </div>
  )
}
