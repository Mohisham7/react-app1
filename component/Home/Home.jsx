import React from "react";
import Style from "./home.module.css";
import avatar from "../../src/assets/avataaars.svg";
export default function Home() {
  return (
    <>
      <section
        className={`${Style.hero} d-flex flex-column justify-content-center align-items-center text-white`}
      >
        <img src={avatar} alt="avatar" className={`${Style.heroImg} mb-4`} />

        <h1 className="fw-bold text-uppercase mb-3">Start Framework</h1>

        <div className={`${Style.divider} d-flex align-items-center mb-3`}>
          <div className={`me-2 ${Style.line}`}></div>
          <i className="fa-solid fa-star"></i>
          <div className={`ms-2 ${Style.line}`}></div>
        </div>

        <p className="fs-5">Graphic Artist - Web Designer - Illustrator</p>
      </section>
    </>
  );
}
