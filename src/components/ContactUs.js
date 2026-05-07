import React from 'react'

export default function ContactUs() {
  return (
    <div>
      <div className="py-5 text-center"
        style={{
          background: "linear-gradient(90deg, #2ecc71, #27ae60)",
          color: "#fff",}}>

        <h1 className="fw-bold">Contact Us</h1>
        <p className="mb-0">t We’re here to help you with orders, deliveries & support </p>
      </div>

      <div className="container my-5">
        <div className="row g-4">

          <div className="col-lg-5">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4 text-success">📍 Get in Touch </h4>

                <p className="text-muted mb-3"> Have questions about anything? <br /> Reach out to us anytime.</p>

                <div className="mb-3">
                  <h6 className="fw-bold mb-1">🏪 Store Address</h6>
                  <p className="text-muted mb-0">Kalwa Mart, Kalwa West,<br />    Thane, Maharashtra – 400605</p></div>

                <div className="mb-3">
                  <h6 className="fw-bold mb-1">📞 Phone</h6>
                  <p className="text-muted mb-0">+91 98765 43210</p>
                </div>

                <div className="mb-3">
                  <h6 className="fw-bold mb-1">📧 Email</h6>
                  <p className="text-muted mb-0">support@kalwamart.com</p>
                </div>

                <div>
                  <h6 className="fw-bold mb-1">⏰ Working Hours</h6>
                  <p className="text-muted mb-0"> Mon – Sun : 8:00 AM – 10:00 PM </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4 text-success"> ✉️ Send Us a Message</h4>

                <form>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold"> Full Name</label>
                      <input type="text" className="form-control" placeholder="Enter your name"/>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold"> Email Address</label>
                      <input type="email" className="form-control" placeholder="Enter your email"/>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold"> Subject </label>
                    <input type="text" className="form-control" placeholder="Support"/>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold"> Feedback </label>
                    <textarea className="form-control" rows="4" placeholder="Write your message here..."></textarea>
                  </div>

                  <button type="submit" className="btn btn-success px-5 py-2 fw-semibold" style={{ borderRadius: "30px" }} > Send Message </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
