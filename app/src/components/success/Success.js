import React from "react";
import "./Success.css";

const Success = () => {
  return (
    <div className="container">
      <div className="row verified_container">
        <div className="col-12 text-center verified text_shadows">
          SUCCESSFULLY VERIFIED
        </div>

        <div className="col-12 text-center mt-4">
          <div className="success-tick">&#10004;</div>
        </div>
      </div>
    </div>
  );
};

export default Success;