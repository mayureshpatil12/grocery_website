import React, { useEffect, useState } from 'react'

export default function Product() {
    let [products, setProducts] = useState([])
    console.log(products);

    async function fetchAllProducts(){
        let response = await fetch('https://dummyjson.com/products') 
        let data = await response.json()
        setProducts(data.products)
    }
    useEffect(() => {fetchAllProducts()},[])

  return (
    <div>
  <div className="container-fluid mt-4">
    
    <div className="text-center mb-4">
      <h2 className="fw-bold text-warning">Our Products</h2>
      <p className=" text-success">Explore our wide range of products</p>
    </div>

    <div className="row px-3">
      {products.length > 0
        ? products.map((product) => {
            return (
              <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow-sm border-0">

                  <img src={product.thumbnail} className="card-img-top" alt={product.title} style={{ height: "220px", objectFit: "cover" }} />

                  <div className="card-body d-flex flex-column">

                    <h6 className="fw-bold mb-1"> {product.title.slice(0, 25)} </h6>

                    <small className="text-muted text-capitalize mb-2"> {product.category} </small>

                    <p className="text-muted small"> {product.description.slice(0, 70)}... </p>

                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <span className="fw-bold text-success"> ₹{product.price} </span>
                      <span className="text-warning"> ★ {product.rating} </span>
                    </div>

                    <div className="d-flex justify-content-between mt-3">
                      <button className="btn btn-outline-primary btn-sm w-50 me-2"> View </button>
                      <button className="btn btn-warning btn-sm w-50"> Add to Cart </button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })
        : (
          <div className="text-center text-muted">
            <h5>No products available</h5>
          </div>
        )}
    </div>
  </div>
    </div>
  )
}
