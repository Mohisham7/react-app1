import React from "react";
import Style from "./about.module.css";
export default function About() {
  return (
    <>
      <section
        className={`${Style.hero} d-flex flex-column justify-content-center align-items-center text-white`}
      >
        <h1 className="fw-bold text-uppercase mb-3">about component</h1>
        <div className={`${Style.divider} d-flex align-items-center mb-3`}>
          <div className={`me-2 ${Style.line}`}></div>
          <i className="fa-solid fa-star"></i>
          <div className={`ms-2 ${Style.line}`}></div>
        </div>
        <div className="container d-flex">
          <div className="row">
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
            <div className="col-md-6">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
