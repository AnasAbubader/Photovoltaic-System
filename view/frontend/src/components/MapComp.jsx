import React from "react";
import style from "./component.module.css";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import { icon } from "leaflet";
import markerImg from "../images/marker.png";
import "leaflet/dist/leaflet.css";

const MapComp = ({ position, setPosition, element, projects, setProjects }) => {
  const ICON = icon({
    iconUrl: markerImg,
    iconSize: [32, 32],
  });

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng);
        element.lat = e.latlng.lat;
        element.lon = e.latlng.lng;
        setProjects([...projects]);
      },
    });

    return position === null ? null : (
      <Marker position={position} icon={ICON}>
        <Popup>you are here</Popup>
      </Marker>
    );
  };
  return (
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
      <LocationMarker />
    </MapContainer>
  );
};

export default MapComp;
