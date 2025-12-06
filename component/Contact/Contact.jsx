import React from "react";
import Style from "./contact.module.css";
export default function Contact() {
  return (
    <>
      <section
        className={`${Style.hero} d-flex flex-column ${Style.pt} align-items-center `}
      >
        <h1 className={`fw-bold text-uppercase mb-3 ${Style.bg}`}>
          conatct section
        </h1>

        <div className={`${Style.divider} d-flex align-items-center mb-3`}>
          <div className={`me-2 ${Style.line} ${Style.bg}`}></div>
          <i className={`${Style.bg} fa-solid fa-star`}></i>
          <div className={`ms-2 ${Style.line} ${Style.bg}`}></div>
        </div>

        <div className="w-50 mt-5">
          <div className="mb-3 pb-2">
            <input
              type="text"
              className={`form-control border-0 border-bottom p-2 ${Style.f}`}
              placeholder="userName"
            />
          </div>
          <div className="mb-3 pb-2">
            <input
              type="number"
              className={`form-control border-0 border-bottom p-2 ${Style.f}`}
              placeholder="userAge"
            />
          </div>
          <div className="mb-3 pb-2">
            <input
              type="email"
              className={`form-control border-0 border-bottom p-2 ${Style.f}`}
              placeholder="userEmail"
            />
          </div>
          <div className="mb-3 pb-2">
            <input
              type="password"
              className={`form-control border-0 border-bottom p-2 ${Style.f}`}
              placeholder="userPassword"
            />
          </div>
          <div class="d-flex justify-content-start">
            <button className={`btn mt-4 text-white  ${Style.bgBut}`}>
              send message
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
