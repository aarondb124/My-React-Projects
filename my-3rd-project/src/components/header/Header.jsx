import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "./Header.css";
import CTA from "./CTA";
import Me from "../../assets/pp.png";
import HeaderSocials from "./HeaderSocials";
import { FaCloudMoon } from "react-icons/fa";
import { FaSun } from "react-icons/fa";
import { use } from "react";

/** Header component for displaying the hero section */
const Header = () => {
  const [theme, setTheme] = useState("light-theme");

  /** Array of roles to display in the header */
  const roles = [
    "<Frontend Developer/>",
    "<React UI Builder/>",
    "<Web Designer/>",
    "<IT & System Enthusiast/>"
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [roles.length]);

  const handleNextRole = () => {
    setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
  };

/** Function to toggle between light and dark themes */

  const toggleTheme = () => {
    if (theme === "dark-theme") {
      setTheme("light-theme");
    } else {
      setTheme("dark-theme");
    }
  };

  const icon = theme === "light-theme" ? <FaCloudMoon /> : <FaSun />;

  const mode = theme === "light-theme" ? "Night Mode" : "Day Mode";

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <header id="header">
      <div className="container header_container">
        <button
          type="button"
          className="change_theme"
          onClick={toggleTheme}
          aria-label={
            theme === "light-theme"
              ? "Switch to dark mode"
              : "Switch to light mode"
          }
        >
          <span className="theme_icon">{icon}</span>
          <span className="theme_label">{mode}</span>
        </button>
        <h5 className="hello">Hello I'm</h5>
        <h1 className="name">Aaron Debakor</h1>
        <h5
          key={roleIndex}
          className="text-light role_text"
          onClick={handleNextRole}
          title="Click to see next role"
        >
          {roles[roleIndex]}
        </h5>
        <CTA />
        <HeaderSocials />

        <div className="me">
          <img src={Me} alt="me" />
        </div>
        <div className="scroll">
          <a href="#contact">Scroll Down</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
