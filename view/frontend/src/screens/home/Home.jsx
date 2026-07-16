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
import style from "./home.module.css";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const result = await api.get("getallproducts");
      if (result.data.message === "success") {
        setProduct(result.data.data);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      toast.error("Internal Server Error");
    }
  };

  return (
    <>
      <div className={style.mainDiv}>
        <Navbar />
        <section className={style.container}></section>
        <section className={style.latestProducts} id="latestProducts">
          <h1>Latest Products:</h1>
          <div className={style.underline}></div>
          {loading ? (
            <Loader />
          ) : (
            <div className={style.cardWrapper}>
              {product.map((projects) => {
                return projects.projects.map((ele) => {
                  return ele.products.map((element, index) => {
                    if (element.status === "active") {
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
                            <span className={style.subHeading}>
                              Created By:
                            </span>{" "}
                            {projects.name}
                          </p>
                        </div>
                      );
                    }
                  });
                });
              })}
            </div>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;
