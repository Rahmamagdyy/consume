import React, { Component } from 'react';
import './Header.css';
const Header = () => {
    return ( 
<> 

<div className="container">
    <div className="canvas">

      <div className="background-texture">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="crumple">
              <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="5" />
              <feDisplacementMap in="SourceGraphic" scale="15" />
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="#f5f5f5" filter="url(#crumple)" />
        </svg>
      </div>

      <div className="logo">
        &amp;
      </div>

      <div className="contact-wrapper">
        <div className="contact-inner">
          <div className="contact-button">
            CONTACT
          </div>
          <div className="arrow-pointer">
            <svg viewBox="0 0 100 100" className="arrow-svg">
              <path d="M 50 10 Q 60 20 50 30 Q 40 40 50 50 L 50 70 M 45 65 L 50 70 L 55 65" 
                    stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
              <circle cx="50" cy="85" r="8" fill="black"/>
            </svg>
          </div>
        </div>
        <div className="contact-text">
          <div className="contact-subtext">For a good time, email:</div>
          <div className="contact-email">info@consumeandcreate.co</div>
        </div>
      </div>

      <div className="main-text-container">
        <div className="main-text-center">
          <h1 className="main-heading">
            <div className="measure-word">
              MEASURE
              <svg className="lightning-bolt" viewBox="0 0 100 100">
                <path d="M 50 10 L 30 50 L 50 50 L 40 90 L 70 40 L 50 40 Z" 
                      fill="white" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </h1>
          <h1 className="main-heading heading-spacing">
            TWICE,
          </h1>
          <h1 className="main-heading heading-spacing">
            CUT ONCE
          </h1>
        </div>
      </div>

      <div className="circle-character" id="circleChar">
        <svg width="120" height="140" viewBox="0 0 120 140">

          <circle cx="60" cy="50" r="40" fill="white" stroke="black" stroke-width="3"/>
          
          <circle cx="50" cy="42" r="4" fill="black"/>
          <circle cx="50" cy="45" r="2" fill="black"/>
          <circle cx="50" cy="48" r="2" fill="black"/>
          
          <circle cx="70" cy="42" r="4" fill="black"/>
          <circle cx="70" cy="45" r="2" fill="black"/>
          <circle cx="70" cy="48" r="2" fill="black"/>
          
          <path d="M 45 58 Q 60 68 75 58" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
          
          <g>
            <path d="M 25 55 Q 20 50 22 45" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
            <circle cx="22" cy="45" r="3" fill="white" stroke="black" stroke-width="2"/>
            <line x1="20" y1="40" x2="18" y2="35" stroke="black" stroke-width="2" stroke-linecap="round"/>
            <line x1="24" y1="40" x2="26" y2="35" stroke="black" stroke-width="2" stroke-linecap="round"/>
          </g>
          
          <g>
            <path d="M 95 60 Q 105 60 108 55" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
            <circle cx="108" cy="55" r="3" fill="white" stroke="black" stroke-width="2"/>
            <path d="M 108 50 Q 110 48 112 50" stroke="black" stroke-width="2" fill="none"/>
          </g>
          
          <g>
            <path d="M 50 88 L 45 115" stroke="black" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="45" cy="120" rx="12" ry="6" fill="black"/>
          </g>
          
          <g>
            <path d="M 70 88 L 75 115" stroke="black" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="75" cy="120" rx="12" ry="6" fill="black"/>
          </g>
        </svg>
      </div>

      
      <div className="dino-character" id="dinoChar">
        <svg width="160" height="180" viewBox="0 0 160 180">
          
          <ellipse cx="80" cy="90" rx="45" ry="50" fill="white" stroke="black" stroke-width="3"/>
          
         
          <ellipse cx="70" cy="45" rx="28" ry="30" fill="white" stroke="black" stroke-width="3"/>
          
        
          <path d="M 55 40 Q 35 45 40 55 Q 45 50 55 50 Z" fill="white" stroke="black" stroke-width="3"/>
          
        
          <path d="M 42 50 L 38 53 M 45 50 L 41 53 M 48 50 L 44 53 M 51 50 L 47 53" 
                stroke="black" stroke-width="2" stroke-linecap="round"/>
          
         
          <circle cx="72" cy="38" r="8" fill="white" stroke="black" stroke-width="2"/>
          <circle cx="74" cy="38" r="4" fill="black"/>
          
          <path d="M 65 20 L 68 30 M 72 18 L 73 28 M 78 20 L 76 30" 
                stroke="black" stroke-width="3" stroke-linecap="round"/>
          
          <g>
            <path d="M 50 75 Q 30 80 25 75" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 25 75 L 22 78 M 25 75 L 28 78 M 25 75 L 25 80" 
                  stroke="black" stroke-width="2" stroke-linecap="round"/>
          </g>
          
          <g>
            <path d="M 105 85 Q 125 88 130 82" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 130 82 L 127 85 M 130 82 L 133 85 M 130 82 L 130 87" 
                  stroke="black" stroke-width="2" stroke-linecap="round"/>
          </g>
          
          <g>
            <path d="M 60 130 L 55 160" stroke="black" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="55" cy="165" rx="10" ry="5" fill="black"/>
          </g>
          
          <g>
            <path d="M 85 130 L 85 160" stroke="black" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="85" cy="165" rx="10" ry="5" fill="black"/>
          </g>
          
          <path d="M 115 95 Q 140 85 155 90" stroke="black" stroke-width="3" fill="none" stroke-linecap="round"/>
          
          <g transform="rotate(-25 150 95)">
            <rect x="145" y="85" width="30" height="8" fill="white" stroke="black" stroke-width="2"/>
            <line x1="150" y1="85" x2="150" y2="93" stroke="black" stroke-width="1"/>
            <line x1="155" y1="85" x2="155" y2="93" stroke="black" stroke-width="1"/>
            <line x1="160" y1="85" x2="160" y2="93" stroke="black" stroke-width="1"/>
            <line x1="165" y1="85" x2="165" y2="93" stroke="black" stroke-width="1"/>
            <line x1="170" y1="85" x2="170" y2="93" stroke="black" stroke-width="1"/>
            <line x1="135" y1="80" x2="130" y2="75" stroke="black" stroke-width="2" stroke-linecap="round"/>
            <line x1="137" y1="75" x2="132" y2="68" stroke="black" stroke-width="2" stroke-linecap="round"/>
            <line x1="140" y1="73" x2="138" y2="65" stroke="black" stroke-width="2" stroke-linecap="round"/>
          </g>
        </svg>
      </div>
    </div>
  </div>
</>


     );
}
 
export default Header;


