import React from "react";
import { useState } from "react";
import Portfolio from "../components/portfolio/Portfolio";
import Snake1 from "./games/snakegame/Snake1";
import "../components/swipper.css";
import { GiSnake } from "react-icons/gi";
import { IoArrowBackCircleSharp } from "react-icons/io5";

const Swiper = () => {
  const [active, setActive] = useState("Portfolio");

  const name = active === "Portfolio" ? "Wanna See My Works" : "Let's Play";
  const What = active === "Portfolio" ? "Projects" : "Snake Game";

  return (
    <section id="swiper" className='swiperr'>
      <h5 id="id1">{name}</h5>
      <h2>
        <a href="#portfolio">&lt;{What}&#47;&gt;</a>
      </h2>
      
      <div className="swiper_tabs" role="tablist" aria-label="Projects and Games Switcher">
        <button
          type="button"
          className={`tab_btn ${active === "Portfolio" ? "active" : ""}`}
          onClick={() => setActive("Portfolio")}
        >
          <IoArrowBackCircleSharp className="tab_icon" />
          <span>Projects</span>
        </button>

        <button
          type="button"
          className={`tab_btn ${active === "snakegame" ? "active" : ""}`}
          onClick={() => setActive("snakegame")}
        >
          <GiSnake className="tab_icon" />
          <span>Snake Game</span>
        </button>
      </div>

      {active === "Portfolio" && <Portfolio />}
      {active === "snakegame" && <Snake1 />}
    </section>
  );
};

export default Swiper;
