import React from "react";
import style from "./component.module.css";
import ring from "../images/loader.gif";

const Loader = () => {
  return (
    <div className={style.loader}>
      <img src={ring} alt="loader" />
    </div>
  );
};

export default Loader;
