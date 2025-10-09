import React from "react";
import Header from "../header/Header";
import { Outlet, useNavigate, useNavigation } from "react-router-dom";
import Footer from "../footer/Footer";
import { Link } from "react-router-dom";
import "./sidenav.css";
import Sidenav from "../sidenav/Sidenav";

const Root = () => {

  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <div>
      <Header></Header>
      <div className="main-body">
        <Sidenav></Sidenav>
        {isNavigating && <span>Loading....</span>}
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
