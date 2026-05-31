import React from "react";

function Contact() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">Contact Us</h1>

      <div className="row">
        {/* Contact Form */}
        <div className="col-md-6">
          <h4 className="mb-3">Send us a message</h4>

          <form>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" placeholder="Enter your email" />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="4" placeholder="Write your message"></textarea>
            </div>

            <button className="btn btn-primary">Send Message</button>
          </form>
        </div>

        {/* Contact Details */}
        <div className="col-md-6">
          <h4 className="mb-3">College Contact Details</h4>

          <p><strong>Address:</strong> Kolhapur, Maharashtra</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Email:</strong> college@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;