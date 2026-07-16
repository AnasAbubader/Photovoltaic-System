import React, { useState } from "react";
import style from "./component.module.css";
import { MdClose, MdSave, MdModeEditOutline } from "react-icons/md";
import { BsArrowRightCircleFill } from "react-icons/bs";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";
import Loader from "./Loader";
import MapComp from "./MapComp";
import LineChart from "./LineChart";

const Modal = ({ state, setState, position, projects, setProjects }) => {
  const [select, setSelect] = useState(null);
  const [area, setArea] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mapPosition, setMapPosition] = useState(null);
  const [map, setMap] = useState("input");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const editProject = async () => {
    setLoading(true);
    try {
      const response = await api.put("editproject", {
        projects,
      });
      if (response.data.message === "success") {
        setProjects(projects);
        setSelect(null);
        setLoading(false);
      } else if (response.data.message === "UnAuth") {
        setSelect(null);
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

  const getPowerPeak = async (e, lat, lon, tilt, ind) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.get(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lat}%2C${lon}/today`,
        {
          params: {
            unitGroup: "metric",
            key: process.env.REACT_APP_WEATHER_API_KEY,
            contentType: "json",
            solarTiltAngle: tilt,
          },
        }
      );
      if (response.data.days !== undefined) {
        projects[ind].products[select].powerpeak =
          response.data.days[0].solarenergy;
        setProjects([...projects]);
        editProject();
      } else {
        setLoading(false);
        toast.error("Weather Api Error");
      }
    } catch (error) {
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  return (
    <div
      className={style.modal}
      style={{
        padding: position === "product" ? 0 : "50px",
        height: position === "product" ? "auto" : "100vh",
        borderRadius: position === "product" ? "5px" : 0,
        border: position === "product" ? "1px solid #151d79" : "none",
      }}
    >
      <div className={style.modalContainer}>
        {position === "product" ? (
          <></>
        ) : (
          <MdClose className={style.closeIcon} onClick={setState(!state)} />
        )}
        <h1>Select Project</h1>
        <div className={style.underline}></div>
        {loading ? (
          <Loader />
        ) : projects[0] === undefined ? (
          <div
            style={{
              height: "63vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h1>No Projects Found</h1>
            <p>First create a project to create product</p>
          </div>
        ) : (
          projects.map((ele, ind) => {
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
                    <span className={style.subHeading}>Title:</span> {ele.title}
                    <br />
                    <span className={style.subHeading}>Description:</span>{" "}
                    {ele.description}
                  </p>
                  <div>
                    <button
                      className={style.iconBtn}
                      onClick={() => {
                        projects[ind].products.unshift({
                          title: "",
                          powerpeak: "",
                          disable: false,
                          tilt: 45,
                          orientation: "North",
                          area: "10m^2",
                          lat: position !== "product" ? position.lat : "",
                          lon: position !== "product" ? position.lng : "",
                          date: new Date(),
                          status: "active",
                        });
                        setProjects([...projects]);
                        setSelect(0);
                      }}
                    >
                      <BsArrowRightCircleFill />
                    </button>
                  </div>
                </div>
                <span className={style.subHeading}>Filter:</span>
                <select
                  name="area"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">all</option>
                  <option value="active">active</option>
                  <option value="inactive">inactive</option>
                </select>
                <br />
                <br />
                <span className={style.heading}>Products:</span>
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
                    if (select === index) {
                      return (
                        <div key={index} className={style.project}>
                          <form
                            onSubmit={(e) =>
                              getPowerPeak(
                                e,
                                element.lat,
                                element.lon,
                                element.tilt,
                                ind
                              )
                            }
                          >
                            <div>
                              <span className={style.subHeading}>Title:</span>
                              <input
                                type="text"
                                placeholder="Title"
                                required
                                name="title"
                                value={element.title}
                                className={style.credentialField}
                                onChange={(e) => {
                                  element.title = e.target.value;
                                  setProjects([...projects]);
                                }}
                              />
                              <span className={style.subHeading}>
                                Orientation:
                              </span>
                              <select
                                name="orientation"
                                value={element.orientation}
                                onChange={(e) => {
                                  element.orientation = e.target.value;
                                  setProjects([...projects]);
                                }}
                              >
                                <option value="North">North</option>
                                <option value="West">West</option>
                                <option value="South">South</option>
                                <option value="East">East</option>
                              </select>
                              <br />
                              <br />
                              <span className={style.subHeading}>
                                Location:
                              </span>
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  width: "240px",
                                }}
                              >
                                <div>
                                  <input
                                    type="radio"
                                    value="map"
                                    style={{ marginRight: "5px" }}
                                    checked={map === "map"}
                                    onChange={() => setMap("map")}
                                  />
                                  <label>Edit By Map</label>
                                </div>
                                <div>
                                  <input
                                    type="radio"
                                    value="input"
                                    checked={map === "input"}
                                    style={{ marginRight: "5px" }}
                                    onChange={() => setMap("input")}
                                  />
                                  <label>Edit By Input</label>
                                </div>
                                {/* <div>
                                  <input
                                    type="radio"
                                    value="place"
                                    checked={map === "place"}
                                    style={{ marginRight: "5px" }}
                                    onChange={() => setMap("place")}
                                  />
                                  <label>Place</label>
                                </div> */}
                              </div>
                              <br />
                              {map === "map" ? (
                                <MapComp
                                  position={mapPosition}
                                  setPosition={setMapPosition}
                                  element={element}
                                  projects={projects}
                                  setProjects={setProjects}
                                />
                              ) : map === "input" ? (
                                <>
                                  <span className={style.subHeading}>
                                    Latitude:
                                  </span>
                                  <input
                                    type="text"
                                    placeholder="Latitude"
                                    required
                                    value={element.lat}
                                    className={style.credentialField}
                                    onChange={(e) => {
                                      element.lat = e.target.value;
                                      setProjects([...projects]);
                                    }}
                                  />
                                  <span className={style.subHeading}>
                                    Longitude:
                                  </span>
                                  <input
                                    type="text"
                                    placeholder="Longitude"
                                    required
                                    value={element.lon}
                                    className={style.credentialField}
                                    onChange={(e) => {
                                      element.lon = e.target.value;
                                      setProjects([...projects]);
                                    }}
                                  />
                                </>
                              ) : (
                                <></>
                              )}
                              <span className={style.subHeading}>Tilt:</span>
                              <input
                                type="text"
                                placeholder="Tilt"
                                required
                                value={element.tilt}
                                className={style.credentialField}
                                onChange={(e) => {
                                  element.tilt = e.target.value;
                                  setProjects([...projects]);
                                }}
                              />
                              {area ? (
                                <>
                                  <span className={style.subHeading}>
                                    Area:
                                  </span>
                                  <input
                                    type="text"
                                    placeholder="Area"
                                    required
                                    name="area"
                                    value={element.area}
                                    className={style.credentialField}
                                    onChange={(e) => {
                                      element.area = e.target.value;
                                      setProjects([...projects]);
                                    }}
                                  />
                                </>
                              ) : (
                                <>
                                  <span className={style.subHeading}>
                                    Select Area:
                                  </span>
                                  <select
                                    name="area"
                                    value={element.area}
                                    onChange={(e) => {
                                      e.target.value === "other"
                                        ? setArea(true)
                                        : (element.area = e.target.value);
                                      setProjects([...projects]);
                                    }}
                                  >
                                    <option value="10m^2">10m^2</option>
                                    <option value="20m^2">20m^2</option>
                                    <option value="30m^2">30m^2</option>
                                    <option value="other">Other</option>
                                  </select>
                                </>
                              )}
                              <div
                                style={{
                                  marginTop: "10px",
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  width: "240px",
                                }}
                              >
                                <span className={style.subHeading}>
                                  Status:
                                </span>
                                <div>
                                  <input
                                    type="radio"
                                    value="active"
                                    style={{ marginRight: "5px" }}
                                    checked={element.status === "active"}
                                    onChange={() => {
                                      element.status = "active";
                                      setProjects([...projects]);
                                    }}
                                  />
                                  <label>Active</label>
                                </div>
                                <div>
                                  <input
                                    type="radio"
                                    value="inactive"
                                    checked={element.status === "inactive"}
                                    style={{ marginRight: "5px" }}
                                    onChange={() => {
                                      element.status = "inactive";
                                      setProjects([...projects]);
                                    }}
                                  />
                                  <label>Inactive</label>
                                </div>
                              </div>
                              <br />
                              <span className={style.subHeading}>Date:</span>
                              <br />
                              {element.date.toString()}
                            </div>
                            <button className={style.iconBtn}>
                              <MdSave />
                            </button>
                          </form>
                        </div>
                      );
                    }

                    if (filter === element.status || filter === "all") {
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
                            <span className={style.subHeading}>Area:</span>{" "}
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
                            <span className={style.subHeading}>Tilt:</span>{" "}
                            {element.tilt}
                            <br />
                            <span className={style.subHeading}>Date:</span>{" "}
                            {element.date.toString()}
                            <br />
                            <span className={style.subHeading}>
                              Status:
                            </span>{" "}
                            {element.status}
                            <br />
                            <LineChart
                              title={element.title}
                              powerpeak={element.powerpeak}
                              num={num}
                            />
                          </p>
                          {!element.disable ? (
                            <div>
                              <button
                                className={style.iconBtn}
                                onClick={() => setSelect(ind)}
                                style={{ marginBottom: "10px" }}
                              >
                                <MdModeEditOutline />
                              </button>
                              <button
                                className={style.iconBtn}
                                onClick={() => {
                                  projects[ind].products.splice(index, 1);
                                  setProjects([...projects]);
                                  editProject();
                                }}
                              >
                                <AiFillDelete />
                              </button>
                            </div>
                          ) : (
                            <></>
                          )}
                        </div>
                      );
                    }
                  })
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Modal;
