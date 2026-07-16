import React from "react";
import style from "./component.module.css";
import { NavLink } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className={style.layout}>
      <div className={style.notfound}>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist.</p>
        <NavLink to="/" className={style.backLink}>Go back to homepage</NavLink>
      </div>
    </div>
  );
};

export default PageNotFound;
