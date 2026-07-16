import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import {
  Dashboard,
  Home,
  Login,
  Map,
  Product,
  Project,
  Report,
  Signup,
} from "../screens";
import { toast } from "react-toastify";
import { PageNotFound, Toast } from "../components";

const Approutes = () => {
  const token = localStorage.getItem("token");

  const PrivateRoute = ({ children }) => {
    if (token === null || token === undefined) {
      toast.warning("Login First");
      return <Navigate to="/login" />;
    } else {
      return children;
    }
  };

  return (
    <>
      <Toast />
      <Routes>
        <Route path="*" element={<PageNotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/project"
          element={
            <PrivateRoute>
              <Project />
            </PrivateRoute>
          }
        />
        <Route
          path="/report"
          element={
            <PrivateRoute>
              <Report />
            </PrivateRoute>
          }
        />
        <Route
          path="/product"
          element={
            <PrivateRoute>
              <Product />
            </PrivateRoute>
          }
        />
        <Route
          path="/map"
          element={
            <PrivateRoute>
              <Map />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
};

export default Approutes;
