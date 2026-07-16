import React, { useEffect, useState } from "react";
import style from "./project.module.css";
import { Footer, Loader, Navbar } from "../../components";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../api";
import { AiFillDelete } from "react-icons/ai";
import { MdModeEditOutline, MdSave } from "react-icons/md";

const Project = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [edit, setEdit] = useState(null);

  const navigate = useNavigate();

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

  useEffect(() => {
    getAllProjects();
  }, []);

  const editProject = async (e) => {
    if (e !== undefined) {
      e.preventDefault();
    }
    setLoading(true);
    try {
      const response = await api.put("editproject", {
        projects,
      });
      if (response.data.message === "success") {
        setProjects(projects);
        setEdit(null);
        setLoading(false);
      } else if (response.data.message === "UnAuth") {
        setEdit(null);
        setLoading(false);
        localStorage.clear();
        toast.error("Invalid or Expired Token");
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
        <h1>Projects:</h1>
        <div className={style.underline}></div>
        {loading ? (
          <Loader />
        ) : (
          <div className={style.container}>
            <button
              className={style.btn}
              onClick={() => {
                projects.unshift({ title: "", description: "", products: [] });
                setProjects([...projects]);
                setEdit(0);
              }}
              style={{ marginBottom: "20px" }}
            >
              Create Project
            </button>
            {projects[0] === undefined ? (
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
              projects.map((ele, ind) => {
                if (ind === edit) {
                  return (
                    <div key={ind} className={style.project}>
                      <form onSubmit={(e) => editProject(e)}>
                        <div>
                          <input
                            type="text"
                            placeholder="Title"
                            required
                            name="title"
                            value={ele.title}
                            className={style.credentialField}
                            onChange={(e) => {
                              projects[ind].title = e.target.value;
                              setProjects([...projects]);
                            }}
                          />
                          <textarea
                            cols="20"
                            rows="4"
                            placeholder="Description"
                            required
                            value={ele.description}
                            onChange={(e) => {
                              projects[ind].description = e.target.value;
                              setProjects([...projects]);
                            }}
                            className={style.textarea}
                          ></textarea>
                        </div>
                        <button className={style.iconBtn}>
                          <MdSave />
                        </button>
                      </form>
                    </div>
                  );
                } else {
                  return (
                    <div key={ind} className={style.projectContainer}>
                      <div
                        className={style.project}
                        style={{
                          margin: 0,
                          padding: 0,
                          borderRadius: 0,
                          border: 0,
                          marginBottom: "20px",
                        }}
                      >
                        <p>
                          <span className={style.heading}>Project:</span>
                          <br />
                          <span className={style.subHeading}>Title:</span>{" "}
                          {ele.title}
                          <br />
                          <span className={style.subHeading}>
                            Description:
                          </span>{" "}
                          {ele.description}
                        </p>
                        <div>
                          <button
                            className={style.iconBtn}
                            onClick={() => setEdit(ind)}
                            style={{ marginBottom: "10px" }}
                          >
                            <MdModeEditOutline />
                          </button>
                          <button
                            className={style.iconBtn}
                            onClick={() => {
                              projects.splice(ind, 1);
                              setProjects([...projects]);
                              editProject();
                            }}
                          >
                            <AiFillDelete />
                          </button>
                        </div>
                      </div>
                      {ele.products[0] === undefined ? (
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
                          let Difference_In_Time =
                            date2.getTime() - date1.getTime();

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
                                <span className={style.subHeading}>
                                  Power Peak:
                                </span>{" "}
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
                                <span className={style.subHeading}>
                                  Area:
                                </span>{" "}
                                {element.area}
                                <br />
                                <span className={style.subHeading}>
                                  Latitude:
                                </span>{" "}
                                {element.lat}
                                <br />
                                <span className={style.subHeading}>
                                  Longitude:
                                </span>{" "}
                                {element.lon}
                                <br />
                                <span className={style.subHeading}>
                                  Tilt:
                                </span>{" "}
                                {element.tilt}
                                <br />
                                <span className={style.subHeading}>
                                  Date:
                                </span>{" "}
                                {element.date.toString()}
                                <br />
                                <span className={style.subHeading}>
                                  Status:
                                </span>{" "}
                                {element.status}
                              </p>
                            </div>
                          );
                        })
                      )}
                    </div>
                  );
                }
              })
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Project;
