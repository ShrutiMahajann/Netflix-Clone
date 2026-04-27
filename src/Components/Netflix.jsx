import React from "react";
import './Netflix.css';
import NetflixBg from '../assets/NetflixBg.jpg';
import NetflixLogo from '../assets/NetflixLogo.png';
import translate from '../assets/translate.png';
import Dhurandhar from '../assets/Dhurandhar.jpg'
import Translated from '../assets/Translated.jpg'
import Bridgeton from '../assets/Bridgeton.jpg'
import XoKitty from '../assets/XoKitty.png'
import OnePiece from '../assets/OnePiece.jpg'
import NightAgent from '../assets/NightAgent.png'
import BonAppetit from '../assets/BonAppetit.jpg'
import Mardanni from '../assets/Mardanni3.png'
import Border2 from '../assets/Border2.jpg'
import KapilSharma from '../assets/KapilSharma.png'
import tv from '../assets/tv.png'
import download from '../assets/download.png'
import kid from '../assets/kid.png'
import movie from '../assets/movie.png'
import plus from '../assets/plus.png'

export default function Netflix() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="netflix-container">

        <img src={NetflixBg} className="bg-img" alt="background" />

        <div className="netflix-overlay">

          {/* HEADER */}
          <div className="netflix-header">

            <img src={NetflixLogo} className="netflix-logo" alt="logo" />

            <div className="netflix-topbtn">

              <div className="language">
                <img src={translate} className="lang-icon" alt="icon" />

                <select id="language">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div className="netflix-login">
                <button>Sign In</button>
              </div>

            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="netflix-heading">
            <h1>Unlimited movies,<br />shows and more</h1><br/>
            <p id="starts">Starts at ₹149. Cancel at any time.</p><br/>
            <p id="ready">Ready to watch? Enter your email to create or restart your membership.</p><br/>

            <div className="emailbox-netflix">
              <input type="email" placeholder="Email address" />
              <button>Get Started &gt;</button>
            </div>
          </div>

        </div>
      </div>

      {/* TRENDING SECTION */}
      <div className="trending-section">

        <h2>Trending Now</h2>

        <div className="movie-row">

          <div className="movie-card">
            <span>1</span>
            <img src={Dhurandhar} alt="Dhurandhar" />
          </div>

          <div className="movie-card">
            <span>2</span>
            <img src={Border2} alt="Border2" />
          </div>

          <div className="movie-card">
            <span>3</span>
            <img src={Bridgeton} alt="Bridgeton" />
          </div>

          <div className="movie-card">
            <span>4</span>
            <img src={Translated} alt="Translated" />
          </div>

          <div className="movie-card">
            <span>5</span>
            <img src={NightAgent} alt="NightAgent" />
          </div>

          <div className="movie-card">
            <span>6</span>
            <img src={BonAppetit} alt="BonAppetit" />
          </div>

          <div className="movie-card">
            <span>7</span>
            <img src={XoKitty} alt="XoKitty" />
          </div>

          <div className="movie-card">
            <span>8</span>
            <img src={Mardanni} alt="Mardanni" />
          </div>

          <div className="movie-card">
            <span>9</span>
            <img src={OnePiece} alt="OnePiece" />
          </div>

          <div className="movie-card">
            <span>10</span>
            <img src={KapilSharma} alt="KapilSharma" />
          </div>


        </div>
       {/* More reasons to join */}
<div className="more-section">
  <h2 className="section-title">More Reasons To Join</h2>

  <div className="more-container">
    <div className="more-card">
      <h3>Enjoy on Your TV</h3>
      <p>
        Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.
      </p>
      <img src={tv} alt={tv} width={80} className="more-img"></img>
    </div>

    <div className="more-card">
      <h3>Download your shows to watch offline</h3>
      <p>
        Save your favourites easily and always have something to watch.
      </p>
      <img src={download} alt={download} width={80} className="more-img1"></img>
    </div>

    <div className="more-card">
      <h3>Watch everywhere</h3>
      <p>
        Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
      </p>
      <img src={movie} alt={movie} width={80} className="more-img"></img>
    </div>

    <div className="more-card">
      <h3>Create profiles for kids</h3>
      <p>
        Send kids on adventures with their favourite characters in a space made just for them — free with your membership.
      </p>
      <img src={kid} alt={kid} width={80} className="more-img2"></img>
    </div>
  </div>
</div>
</div>

<div className="que-section">
  <h2>Frequently Asked Questions</h2>

  <div className="question">
    <p>What is Netflix?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
  <div className="question">
    <p>How much does Netflix cost?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
  <div className="question">
    <p>Where can i watch?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
  <div className="question">
    <p>How do i cancel?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
  <div className="question">
    <p>What can i watch on netflix?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
  <div className="question">
    <p>Is Netflix good for kids?</p>
    <img src={plus} alt="plus" className="plus-sign" />
  </div>
</div>
<div className="membership">
  <div className="create-membership">
    <p>Ready to watch? Enter your email to create or restart your membership.</p>
  </div>
  <div className="email-holder">
    <input type="email" placeholder="Email address" />
    <button>Get Started &gt;</button>
  </div>
</div>
<div className="customer-care">
  <div className="customer-num">
     <p>Questions? Call</p>
     <p id="netflix-cc">000-800-919-1743</p>
  </div>
    <div className="footer-content">
      <ul>
        <li>FAQ</li>
        <li>Investor Relations</li>
        <li>Privact</li>
        <li>Speed Test</li>
      </ul>
      <ul>
        <li>Help Centre</li>
        <li>Jobs</li>
        <li>Cookie Prefernces</li>
        <li>Legal Notices</li>
      </ul>
  
      <ul>
        <li>Account</li>
        <li>Ways to Watch</li>
        <li>Corporate Infotmation</li>
        <li>Only on Netflix</li>
      </ul>    
   
      <ul>
       <li>Media Centre</li>
       <li>Terms of Use</li>
       <li>Contact Us</li>
      </ul>
    </div>
    <div className="footer-content1">
      <p>Netflix India</p>
      <p id="captcha">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
    </div>
  </div>
    </>
  );
}