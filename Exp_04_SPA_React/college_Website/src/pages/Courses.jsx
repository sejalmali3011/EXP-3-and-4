import React from "react";

function Courses() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">Our Courses</h1>

      <div className="row">
        {/* Course 1 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Computer Science</h5>
              <p className="card-text">
                Learn programming, web development, and modern technologies.
              </p>
              <button className="btn btn-primary">Read More</button>
            </div>
          </div>
        </div>

        {/* Course 2 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Information Technology</h5>
              <p className="card-text">
                Focus on software development, networking, and databases.
              </p>
              <button className="btn btn-primary">Read More</button>
            </div>
          </div>
        </div>

        {/* Course 3 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title">Electronics Engineering</h5>
              <p className="card-text">
                Learn about circuits, embedded systems, and electronics.
              </p>
              <button className="btn btn-primary">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Courses;