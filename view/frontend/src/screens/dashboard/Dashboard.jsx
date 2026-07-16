// react
import React, { useEffect, useState } from "react";

// third party library
import { toast } from "react-toastify";

// react router
import { useNavigate } from "react-router-dom";

// components
import { Navbar, Footer, Loader } from "../../components";

// Api
import api from "../../api";

// css
import style from "./dashboard.module.css";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    country: "",
  });
  const navigate = useNavigate();
  const getUser = async () => {
    try {
      const response = await api.get("getuserdetails");
      if (response.data.message === "success") {
        let data = response.data.data;
        setUser({
          name: data.name,
          email: data.email,
          address: data.address === undefined ? "" : data.address,
          country: data.country === undefined ? "" : data.country,
        });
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
    getUser();
  }, []);

  const edituser = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.put("edituser", user);
      let data = response.data.user;
      if (response.data.message === "success") {
        setUser({
          name: data.name,
          email: data.email,
          country: data.country,
          address: data.address,
        });
        setLoading(false);
        toast.success("Profile updated successfully");
      } else if (response.data.message === "UnAuth") {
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

  const deleteUser = async () => {
    setLoading(true);

    try {
      const response = await api.delete("deleteuser");

      if (response.data.message === "success") {
        localStorage.clear();
        setLoading(false);
        toast.success("Account deleted successfully");
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (error) {
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <Navbar />
      <div className={style.mainDiv}>
        <h1>Dashboard</h1>
        <div className={style.underline}></div>
        {loading ? (
          <Loader />
        ) : (
          <div className={style.wrapper}>
            <button
              className={style.btn}
              onClick={logout}
              style={{ marginBottom: "30px" }}
            >
              Logout
            </button>
            <button
              className={style.btn}
              onClick={deleteUser}
              style={{ marginLeft: "10px" }}
            >
              Delete Account
            </button>
            <h2>1. Update Your Profile</h2>
            <form onSubmit={(e) => edituser(e)}>
              <input
                type="text"
                placeholder="Name"
                required
                name="name"
                value={user.name}
                className={style.credentialField}
                onChange={(e) =>
                  setUser({
                    ...user,
                    name: e.target.value,
                  })
                }
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                name="email"
                value={user.email}
                className={style.credentialField}
                onChange={(e) =>
                  setUser({
                    ...user,
                    email: e.target.value,
                  })
                }
              />
              <input
                type="text"
                placeholder="Country"
                name="Country"
                value={user.country}
                className={style.credentialField}
                onChange={(e) =>
                  setUser({
                    ...user,
                    country: e.target.value,
                  })
                }
              />
              <textarea
                cols="20"
                rows="5"
                placeholder="Address"
                value={user.address}
                onChange={(e) =>
                  setUser({
                    ...user,
                    address: e.target.value,
                  })
                }
                className={style.textarea}
              ></textarea>
              <input
                type="submit"
                value="Save"
                className={style.btn}
                style={{ marginTop: "10px", width: "100px" }}
              />
            </form>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
