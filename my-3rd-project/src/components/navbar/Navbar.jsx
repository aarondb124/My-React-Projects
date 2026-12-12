import React, { useState, useEffect } from 'react';
import './navbar.css';
import { AiOutlineHome, AiOutlineExperiment } from "react-icons/ai";
import { RiContactsBook2Fill } from "react-icons/ri";
import { MdHomeRepairService } from "react-icons/md";
import { IoMdContact } from "react-icons/io";


const Navbar = () => {
  const[activeNav, setActiveNav] = useState('#header');
  useEffect(() => {
    const sections = ['#header', '#about', '#Experience', '#services', '#contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      for (const id of sections) {
        const section = document.querySelector(id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return (
    <nav>
      <a 
        href="#header"
        data-tooltip="Home"
        aria-label="Home"
        onClick={() => setActiveNav('#header')} 
        className={activeNav === '#header' ? 'active' : ''}
      >
        <AiOutlineHome/>
      </a>
      <a 
        href="#about" 
        data-tooltip="About"
        aria-label="About"
        onClick={() => setActiveNav('#about')} 
        className={activeNav === '#about' ? 'active' : ''}
      >
        <RiContactsBook2Fill/>
      </a>
      <a 
        href="#Experience" 
        data-tooltip="Experience"
        aria-label="Experience"
        onClick={() => setActiveNav('#Experience')} 
        className={activeNav === '#Experience' ? 'active' : ''}
      >
        <AiOutlineExperiment/>
      </a>
      <a 
        href="#services" 
        data-tooltip="Services"
        aria-label="Services"
        onClick={() => setActiveNav('#services')} 
        className={activeNav === '#services' ? 'active' : ''}
      >
        <MdHomeRepairService/>
      </a>
      <a 
        href="#contact" 
        data-tooltip="Contact"
        aria-label="Contact"
        onClick={() => setActiveNav('#contact')} 
        className={activeNav === '#contact' ? 'active' : ''}
      >
        <IoMdContact/>
      </a>
    </nav>
  )
}

export default Navbar