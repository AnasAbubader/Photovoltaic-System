// react
import React from "react";

// react router
import { NavLink } from "react-router-dom";

// react icons
import { GiSolarPower } from "react-icons/gi";

// css
import style from "./component.module.css";

const Footer = () => {
  return (
    <div className={style.footer}>
      <div>
        <div>
          <GiSolarPower className={style.bagIcon} />
          <h1>PHOTOVOLTAIC SYSTEM</h1>
        </div>
        <div>
          <NavLink to="/product" className={style.footerLinks}>
            Product
          </NavLink>
          <NavLink to="/project" className={style.footerLinks}>
            Project
          </NavLink>
          <NavLink to="/report" className={style.footerLinks}>
            Report
          </NavLink>
          <NavLink to="/map" className={style.footerLinks}>
            Map
          </NavLink>
        </div>
      </div>
      <hr />
      <p>Copyright © 2023 Photovoltaic System — All Rights Reserved</p>
    </div>
  );
};

export default Footer;
