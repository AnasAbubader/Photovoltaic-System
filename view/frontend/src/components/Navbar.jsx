// react
import React, { useEffect, useState } from "react";

// react router
import { NavLink, useNavigate } from "react-router-dom";

// react icons
import { HiOutlineMenu } from "react-icons/hi";
import { GiSolarPower } from "react-icons/gi";

// css
import style from "./component.module.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("white");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (window.location.pathname !== "/" && open) {
      setColor("white");
    } else if (window.location.pathname !== "/") {
      setColor("#151d79");
    } else if (open) {
      setColor("white");
    } else if (!open) {
      setColor("transparent");
    }
  }, [open, window.location.pathname]);

  return (
    <div className={style.header} style={{ backgroundColor: color }}>
      <div onClick={() => navigate("/")}>
        <GiSolarPower className={style.bagIcon} />
        <h1 style={{ color: open ? "#151d79" : "white" }}>
          PHOTOVOLTAIC SYSTEM
        </h1>
      </div>

      <div>
        <NavLink to="/product" className={style.link}>
          Product
        </NavLink>
        <NavLink to="/project" className={style.link}>
          Project
        </NavLink>
        <NavLink to="/report" className={style.link}>
          Report
        </NavLink>
        <NavLink to="/map" className={style.link}>
          Map
        </NavLink>
      </div>
      <div>
        {token === null || token === undefined ? (
          <NavLink to="/login" className={style.btn}>
            Login
          </NavLink>
        ) : (
          <NavLink to="/dashboard" className={style.btn}>
            Dashboard
          </NavLink>
        )}
      </div>

      <div
        className={style.container}
        style={{ display: open ? "flex" : "none" }}
      >
        <div>
          <NavLink to="/product" className={style.link}>
            Product
          </NavLink>
          <NavLink to="/project" className={style.link}>
            Project
          </NavLink>
          <NavLink to="/report" className={style.link}>
            Report
          </NavLink>
          <NavLink to="/map" className={style.link}>
            Map
          </NavLink>
        </div>
        <div>
          {token === null || token === undefined ? (
            <NavLink to="/login" className={style.btn}>
              Login
            </NavLink>
          ) : (
            <NavLink to="/dashboard" className={style.btn}>
              Dashboard
            </NavLink>
          )}
        </div>
      </div>

      <HiOutlineMenu
        className={style.menu}
        onClick={() => setOpen(open ? false : true)}
      />
    </div>
  );
};

export default Navbar;
