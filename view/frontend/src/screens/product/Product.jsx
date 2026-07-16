import React, { useEffect, useState } from "react";
import { Footer, Modal, Navbar } from "../../components";
import style from "./product.module.css";
import { toast } from "react-toastify";
import api from "../../api";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllProjects();
  }, []);

  const getAllProjects = async () => {
    try {
      const response = await api.get("getallprojects");
      if (response.data.message === "success") {
        setProjects(response.data.data);
      } else if (response.data.message === "UnAuth") {
        localStorage.clear();
        toast.error("Invalid or Expired Token");
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      toast.error("Internal Server Error");
    }
  };

  return (
    <>
      <Navbar />
      <div className={style.mainDiv}>
        <h1>Products:</h1>
        <div className={style.underline}></div>
        <Modal
          position={"product"}
          projects={projects}
          setProjects={setProjects}
        />
      </div>
      <Footer />
    </>
  );
};

export default Product;
