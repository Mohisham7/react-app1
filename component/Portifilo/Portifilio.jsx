import React, { useState } from "react";
import Style from "./portifilio.module.css";
import first from "../../src/assets/poert1.png";
import second from "../../src/assets/port2.png";
import third from "../../src/assets/port3.png";

export default function Portofolio() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <section
        className={`${Style.hero} d-flex flex-column ${Style.pt} align-items-center container text-center py-5 mt-5 `}
      >
        <h1 className={`fw-bold text-uppercase mb-3 mt-3 ${Style.bg} `}>
          portifilio section
        </h1>

        <div className={`${Style.divider} d-flex align-items-center mb-5`}>
          <div className={`me-2 ${Style.line} ${Style.bg}`}></div>
          <i className={`${Style.bg} fa-solid fa-star`}></i>
          <div className={`ms-2 ${Style.line} ${Style.bg}`}></div>
        </div>

        <div className="row g-4">
          {[first, second, third, first, second, third].map((img, i) => (
            <div key={i} className="col-12 col-md-6 col-lg-4">
              <div
                className={`position-relative overflow-hidden rounded shadow-sm ${Style.portfolioItem}`}
              >
                <img src={img} className="img-fluid rounded" alt="" />

                <div
                  className={`${Style.overlay} d-flex justify-content-center align-items-center`}
                  onClick={() => setSelectedImage(img)}
                  data-bs-toggle="modal"
                  data-bs-target="#portfolioModal"
                >
                  <i className="fa-solid fa-plus text-white display-1"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div
        className="modal fade"
        id="portfolioModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content bg-transparent border-0 shadow-none">
            <img src={selectedImage} className="img-fluid rounded" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}
