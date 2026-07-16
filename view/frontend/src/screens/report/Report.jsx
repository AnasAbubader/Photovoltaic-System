import React, { useEffect, useState } from "react";
import style from "./report.module.css";
import { Footer, Loader, Navbar } from "../../components";
import { useNavigate } from "react-router-dom";
import { BsArrowRightCircleFill } from "react-icons/bs";
import api from "../../api";
import { toast } from "react-toastify";

const Report = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllProjects();
  }, []);

  const sendmail = async (data) => {
    setLoading(true);
    try {
      const response = await api.put("editproject", {
        projects,
      });
      if (response.data.message === "success") {
        const response = await api.post("sendmail", data);
        if (response.data.message === "success") {
          setLoading(false);
          toast.success("Email Sended Successfully");
        }
      } else if (response.data.message === "UnAuth") {
        localStorage.clear();
        toast.error("Invalid or Expired Token");
        setLoading(false);
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  const getAllProjects = async () => {
    try {
      const response = await api.get("getallprojects");
      if (response.data.message === "success") {
        setProjects(response.data.data);
        setLoading(false);
      } else if (response.data.message === "UnAuth") {
        localStorage.clear();
        toast.error("Invalid or Expired Token");
        setLoading(false);
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  return (
    <>
      <Navbar />
      <div className={style.mainDiv}>
        <h1>Report:</h1>
        <div className={style.underline}></div>
        {loading ? (
          <Loader />
        ) : projects[0] === undefined ? (
          <div
            style={{
              marginTop: "70px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h1>No Projects Found</h1>
          </div>
        ) : (
          projects.map((ele) => {
            return ele.products[0] === undefined ? (
              <div
                style={{
                  height: "100px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <h2>No Products Found</h2>
              </div>
            ) : (
              ele.products.map((element, index) => {
                let date1 = new Date(element.date);
                let date2 = new Date();

                // To calculate the time difference of two dates
                let Difference_In_Time = date2.getTime() - date1.getTime();

                // To calculate the no. of days between two dates
                let Difference_In_Days =
                  Difference_In_Time / (1000 * 3600 * 24);

                let num = 30;
                if (Difference_In_Days <= 30) {
                  num = Difference_In_Days;
                }

                let electricity = element.powerpeak * 12 * +num;
                electricity = Math.round(electricity * 10) / 10;

                return (
                  <div className={style.project} key={index}>
                    <p>
                      <span className={style.subHeading}>Title:</span>{" "}
                      {element.title}
                      <br />
                      <span className={style.subHeading}>Power Peak:</span>{" "}
                      {element.powerpeak}
                      <br />
                      <span className={style.subHeading}>
                        Electricity:
                      </span>{" "}
                      {electricity}
                      <br />
                      <span className={style.subHeading}>
                        Orientation:
                      </span>{" "}
                      {element.orientation}
                      <br />
                      <span className={style.subHeading}>Area:</span>{" "}
                      {element.area}
                      <br />
                      <span className={style.subHeading}>Latitude:</span>{" "}
                      {element.lat}
                      <br />
                      <span className={style.subHeading}>Longitude:</span>{" "}
                      {element.lon}
                      <br />
                      <span className={style.subHeading}>Tilt:</span>{" "}
                      {element.tilt}
                      <br />
                      <span className={style.subHeading}>Date:</span>{" "}
                      {element.date.toString()}
                      <br />
                      <span className={style.subHeading}>Status:</span>{" "}
                      {element.status}
                    </p>
                    <div>
                      <button
                        className={style.iconBtn}
                        onClick={() => {
                          element.status = "inactive";
                          element.disable = true;
                          setProjects([...projects]);
                          sendmail({ ...element, electricity });
                        }}
                      >
                        Generate Report
                      </button>
                    </div>
                  </div>
                );
              })
            );
          })
        )}
      </div>
      <Footer />
    </>
  );
};

export default Report;
