"use client";
import React, { useState, useEffect } from "react";
import { GiBee } from "react-icons/gi";
import { MdElectricalServices, MdOutlinePermPhoneMsg } from "react-icons/md";
import { FaCarSide, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { AiOutlineMenuFold } from "react-icons/ai";
import { TbCarSuv } from "react-icons/tb";

import image3 from "../../public/images/clothlogo.png";
import Image from "next/image";
import { RiLightbulbFlashLine } from "react-icons/ri";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="  ml-0 lg:ml-2 mr-0 lg:mr-2 rounded-sm">
      <nav className="mt-2 border-none lg:border-b-2 lg:border-green-300 pr-2 pl-2  ">
        <div className="max-w-8xl flex flex-wrap items-center  justify-between mx-auto p-4">
          <Link href="/">
            {" "}
            <h1 className="font-bold  text-xl lg:text-5xl ml-2 lg:ml-8 flex  text-[#44CF6C] ">
              <FaCarSide className="text-gray-500 mr-2 " />
              SPA<span className="text-black">RKR</span>IDE
            </h1>
            <p className="text-[20px] lg:block hidden  text-gray-600 font-semibold  text-center">
              {" "}
              Car washing service
            </p>
          </Link>

          {/* <img src={image3} alt=""/> */}
          <button
            onClick={toggleMenu}
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm   rounded-lg md:hidden text-[24px] focus:outline-none "
            aria-controls="navbar-default"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <AiOutlineMenuFold size={40} />
          </button>
          <div
            className={`${
              isMenuOpen ? "block" : "hidden"
            } w-full md:block md:w-auto`}
            id="navbar-default"
          >
            <ul className="font-medium flex flex-col mr-2 lg:mr-8 p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 text-black  ">
              <li>
                <a
                  href="/#activities"
                  className="block py-2 px-3 text-[20px] lg:w-full  w-36 text-black rounded md:border-0"
                >
                  Activities
                </a>
              </li>
              <li>
                <a
                  href="/#Review"
                  className="block py-2 px-3 text-[20px] lg:w-full   w-36 text-black rounded md:border-0"
                >
                  Review
                </a>
              </li>
              <li>
                <a
                  href="/#gallery"
                  className="block py-2 px-3 text-[20px] lg:w-full   w-36 text-black rounded md:border-0"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/#package"
                  className="block py-2 px-3 text-[20px] lg:w-full   w-36 text-black rounded md:border-0"
                >
                  Package
                </a>
              </li>

              <li>
                <a
                  href="/#contact-us"
                  className="block py-2 px-3 text-[20px] lg:w-full  w-36 text-black rounded md:border-0"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="tel:+1 716 406 7972"
                  className="p-2 flex items-center gap-2 text-[20px] lg:w-full bg-[#44CF6C]  w-56 text-white rounded md:border-0"
                >
                  <MdOutlinePermPhoneMsg /> +1 (425) 548-4872
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {isScrolled && (
        <div className="fixed bottom-10 right-10 z-50">
          <a
            href="https://wa.me/+8801845672696"
            target="_blank"
            rel="noopener noreferrer"
            className=" p-3 rounded-full shadow-lg text-black"
          >
            <FaWhatsapp
              size={50}
              className="p-2 text-[#25D366] bg-[#23131c] rounded-md"
            />
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
