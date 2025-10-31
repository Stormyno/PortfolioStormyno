import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/icones.png";
import "../style/Header.css";
import stormyno from "../image/jeanstormyno.jpg";
import mess from "../assets/message.png";
import dash from "../assets/dash.png";
import { useState } from "react";
import home from "../assets/homelogo.png";
import prof from "../assets/prof.png";
import profile from "./profile";
import { motion } from "framer-motion";

function Header({ onProfilClick }) {
  const [active, setactive] = useState("home");
  return (
    <>
      <header className="w-full bg-gray-200 h-16 z-25 flex justify-between items-center fixed top-0 shadow-lg shadow-yellow-700/50">
        <div className="flex items-center ml-6">
          <Link to="/">
            <img src={logo} alt="" className="h-12" />
          </Link>
          <h1 className="hidden lg:text-2xl text-black ml-4">Stormyno</h1>
        </div>
        <nav className="hidden md:flex justify-center items-center">
          <Link to="/" className="text-xl text-black mx-10">
            Accueil
          </Link>
          <Link className="mx-10 text-xl text-black" to="/Logging">
            Projet
          </Link>
          <Link className=" mx-10 text-xl text-black" to="/about">
            À propos
          </Link>
          <Link className=" mx-10 text-xl text-black" to="/about">
            Blog
          </Link>
        </nav>
        <div className="hidden lg:flex gap-2 items-center mr-25">
          {/* <button className='h-10 text-lg text-yellow-400 cursor-pointer rounded-xl  text-center w-25 border-2 border-yellow-400'>Register</button>
      <button className='h-10 w-25 text-lg bg-blue-900 border-2 border-blue-900 rounded-xl cursor-pointer '>Login</button> */}
          <Link
            className="mx-10 text-xl  text-white h-12 w-34 bg-black rounded-full flex justify-center items-center"
            to="/contact"
          >
            Contact
          </Link>
        </div>
        <div className="flex justify-between gap-6 md:hidden">
          <Link className="" to="/">
            <motion.img
              initial={{ scale: 1 }}
              whileTap={{ scale: 0.5 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              src={home}
              alt="file not found"
              className="h-10 w-10"
              onClick={() => setactive("home")}
            />
          </Link>
          <Link className="" to="/Logging">
            <motion.img
              initial={{ scale: 1 }}
              whileTap={{ scale: 0.5 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              src={dash}
              alt="file not found"
              className="h-10 w-10"
              onClick={() => setactive("dashboard")}
            />
          </Link>
          <Link className="" to="/contact">
            <motion.img
              initial={{ scale: 1 }}
              whileTap={{ scale: 0.5 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              src={mess}
              alt="file not found"
              className="h-10 w-10"
              onClick={() => setactive("contact")}
            />
          </Link>
          <div
            className={`h-1 absolute bottom-0 w-1/12 bg-red-600 transition-all duration-300 ease-out ${
              active == "home"
                ? "ml-0"
                : active == "dashboard"
                ? "ml-16"
                : "ml-32"
            }`}
          ></div>
        </div>
        {/* profil mobile */}
        <motion.div
          className="cursor-pointer h-13 w-13 overflow-hidden rounded-full mr-6 border-2 border-red-600 md:hidden"
          onClick={onProfilClick}
          initial={{ scale: 1 }}
          whileTap={{ scale: 0.5 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <img src={stormyno} className=" h-12 w-12" alt="" />
          <img
            className="h-6 w-6 absolute bottom-0 right-[5%]"
            src={prof}
            alt="prof"
          />
        </motion.div>
        {/* profil mobile */}
      </header>
    </>
  );
}
export default Header;
