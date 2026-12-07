import React from "react";
import { ArrowUpRight,Phone, Mail, MapPin } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube
} from "react-icons/fa";

export function SiteNavbar({ onHome }) {
  return (
    <header className="vk-site-header">
      <div className="vk-topline"><span>CELEBRATE LIFE. WE'LL PLAN THE DETAILS.</span><span><Phone size={13}/> +91 8072223638</span></div>
      <div className="vk-nav-wrap">
        <button className="vk-brand" onClick={onHome} aria-label="VK Fest Hub home">
          <span className="vk-brand-mark">VK</span>
          <span><strong>VK FEST HUB</strong><small>COMPLETE A TO Z SERVICES</small></span>
        </button>
        <nav className="vk-nav-links">
          <a href="#home" onClick={onHome}>Home</a><a href="#services" onClick={onHome}>Services</a><a href="#vendors">Vendors</a><a href="#about">About</a>
        </nav>
        <a className="vk-nav-cta" href="tel:+918072223638">Let's Plan <ArrowUpRight size={16}/></a>
      </div>
    </header>
  );
}

export function SiteFooter({ onHome }) {
  return (
    <footer className="vk-site-footer">
      <div className="vk-footer-main">
        <div className="vk-footer-brand">
          <button className="vk-brand vk-brand-footer" onClick={onHome}><span className="vk-brand-mark">VK</span><span><strong>VK FEST HUB</strong><small>COMPLETE A TO Z SERVICES</small></span></button>
          <p>Thoughtful planning, trusted vendors and beautiful moments — all in one place.</p>
         <div className="vk-socials">

  <a href="https://www.instagram.com/"
     target="_blank"
     rel="noreferrer"
     aria-label="Instagram">
    <FaInstagram />
  </a>

  <a href="https://www.facebook.com/"
     target="_blank"
     rel="noreferrer"
     aria-label="Facebook">
    <FaFacebookF />
  </a>

  <a href="https://www.youtube.com/"
     target="_blank"
     rel="noreferrer"
     aria-label="YouTube">
    <FaYoutube />
  </a>

</div>
        </div>
        <div><h4>Explore</h4><a href="#services" onClick={onHome}>Our Services</a><a href="#vendors">Sweet Vendors</a><a href="#about">About VK Fest Hub</a></div>
        <div><h4>Plan with us</h4><a href="tel:+919876543210">Vendor Enquiries</a><a href="mailto:hello@vkfesthub.example">Get in Touch</a><a href="#quote">Request a Quote</a></div>
        <div><h4>Visit / Contact</h4><p><MapPin size={14}/> Coimbatore, Tamil Nadu</p><p><Phone size={14}/> +91 8072223638</p><p><Mail size={14}/> vkfirst@gmail.com</p></div>
      </div>
      <div className="vk-footer-bottom"><span>© {new Date().getFullYear()} VK Fest Hub. All rights reserved.</span><span>Made for moments that matter.</span></div>
    </footer>
  );
}
