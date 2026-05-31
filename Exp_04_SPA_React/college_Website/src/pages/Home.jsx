import React from "react";

function Home() {
  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary">Welcome to Our College</h1>

      <p className="text-center">
        This is a Single Page Application created using React and Bootstrap.
      </p>

      <div className="text-center mt-4">
        <button className="btn btn-primary">Explore Courses</button>
      </div>
    </div>
  );
}

export default Home;