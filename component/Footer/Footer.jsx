import React from "react";
import "./Footer.css";
export default function Footer() {
  return (
    <>
      <footer className="text-center text-white footer-top pt-5 w-100">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-5">
              <h4 className="mb-4">LOCATION</h4>
              <p className="mb-0">2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4 mb-5">
              <h4 className="mb-4">AROUND THE WEB</h4>
              <div className="d-flex justify-content-center gap-3 fs-4">
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-linkedin-in"></i>
                <i className="fas fa-globe"></i>
              </div>
            </div>

            <div className="col-md-4 mb-5">
              <h4 className="mb-4">ABOUT FREELANCER</h4>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
        <div className="footer-bottom text-center text-white py-3  w-100">
          Copyright © Your Website 2021
        </div>
      </footer>
    </>
  );
}
