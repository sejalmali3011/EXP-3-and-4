import React from "react";

function About() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">About Our College</h1>

      <p className="text-center">
        Our college is committed to providing quality education and helping
        students build a successful future. We focus on academic excellence,
        practical knowledge, and personality development.
      </p>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h3 className="text-success">10+</h3>
          <p>Years of Experience</p>
        </div>

        <div className="col-md-4 text-center">
          <h3 className="text-success">5000+</h3>
          <p>Students Graduated</p>
        </div>

        <div className="col-md-4 text-center">
          <h3 className="text-success">50+</h3>
          <p>Expert Faculty</p>
        </div>
      </div>
    </div>
  );
}

export default About;