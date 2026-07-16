import React, { useEffect, useState } from "react";
import style from "./map.module.css";
import { Footer, Loader, Modal, Navbar } from "../../components";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import { icon } from "leaflet";
import markerImg from "../../images/marker.png";
import "leaflet/dist/leaflet.css";
import { toast } from "react-toastify";
import api from "../../api";
import { useNavigate } from "react-router-dom";

const Map = () => {
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState(false);
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const ICON = icon({
    iconUrl: markerImg,
    iconSize: [32, 32],
  });

  useEffect(() => {
    getAllProjects();
  }, []);

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
      },
    });

    return position === null ? null : (
      <Marker position={position} icon={ICON}>
        <Popup>
          <button className={style.btn} onClick={createProduct}>
            Create Product
          </button>
        </Popup>
      </Marker>
    );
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

  const createProduct = () => {
    if (position === null) {
      return toast.warning("Please select position from the map");
    }

    setModal(true);
  };

  if (modal === true) {
    return (
      <Modal
        state={modal}
        setState={() => setModal}
        position={position}
        projects={projects}
        setProjects={setProjects}
      />
    );
  }

  return (
    <>
      <Navbar />
      <div className={style.mainDiv}>
        <h1>Live Map</h1>
        <div className={style.underline}></div>
        {loading ? (
          <Loader />
        ) : (
          <>
            <MapContainer
              className={style.mapContainer}
              center={[51.505, -0.09]}
              zoom={13}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {projects[0]?.products === undefined ? (
                <></>
              ) : (
                projects.map((ele, ind) => {
                  return ele.products.map((element, index) => {
                    let arr = [element.lat, element.lon];
                    return (
                      <Marker key={index} position={arr} icon={ICON}>
                        <Popup>
                          <h3 style={{ marginBottom: "7px" }}>
                            Title: {element.title}
                          </h3>
                          <button
                            style={{ marginRight: "7px" }}
                            className={style.btn}
                            onClick={() => navigate("/product")}
                          >
                            Edit Product
                          </button>
                          <button
                            className={style.btn}
                            onClick={() => navigate("/product")}
                          >
                            Delete Product
                          </button>
                        </Popup>
                      </Marker>
                    );
                  });
                })
              )}
              <LocationMarker />
            </MapContainer>
          </>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Map;
