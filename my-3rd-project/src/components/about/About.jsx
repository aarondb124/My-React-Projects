import React from 'react';

import './about.css';
import Me from '../../assets/About-Me.jpeg'
import { RiAwardFill } from 'react-icons/ri'
import { FiUsers } from 'react-icons/fi'
import { VscFolderActive } from 'react-icons/vsc'

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
 
  useEffect(() => {
    AOS.init();
  }, [])


  return (
    <section id='about' >
       
       <h5>Get to know</h5>
       <h2>&lt;About Me&#47;&gt;</h2>

       <div className="container about_container"
       data-aos="fade-right"
       data-aos-duration="800"
       data-aos-offset="250"
       data-aos-easing="ease-in-sine"
       >
        <div className="about_me">
          <div className="about_me-image">
            <img src={Me} alt="About" />
          </div>
        </div>

        <div className="about_content"
        data-aos="fade-left"
        data-aos-duration="800"
        data-aos-offset="250"
        data-aos-easing="ease-in-sine"
        >
          <div className="about_cards" >
            
            <a 
            href='#Experience'
            className='about_card'
            data-aos="fade-left"
            data-aos-duration="700"
           
            data-aos-easing="ease-in-sine"
            >
                  < RiAwardFill className='about_icon' />
              <h5>Experiences</h5>
              <small>2+ Experiences</small>
            </a>

            <a 
            href='#testimonials'
            className='about_card'
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-offset="400"
            data-aos-easing="ease-in-sine"
            
            >
                  < FiUsers className='about_icon' />
              <h5>Clients</h5>
              <small>20+</small>
            </a>

            <a
            href='#portfolio'
            className='about_card'
            data-aos="fade-left"
            data-aos-duration="900"
            data-aos-offset="400"
            data-aos-easing="ease-in-sine"
            >
                  < VscFolderActive className='about_icon' />
              <h5>Projects</h5>
              <small>10+ Completed</small>
            </a>
          </div>
          <p>
          Result-driven Computer Science graduate with hands-on experience in software development, technical client support, and data management. Adept at problem-solving and front-end development and cross-functional communication. Seeking to leverage my technical foundation and professional experience to contribute effectively to organizational growth.
          </p>
          <a href="#contact" className='btn btn-primary'>Let's Talk</a>
        </div>
       </div>
    </section>
  )
}

export default About