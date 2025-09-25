import React from "react";
import twitterImg from "../../assets/fi_5969020.png";
import instaImg from "../../assets/fi_145807.png";
import facebookImg from "../../assets/Group.png";
import supportImg from "../../assets/Vector.png";
import Container from "../Container/Container";

const Footer = () => {
  return (
    <footer className="text-white bg-black">
      <Container>
        <div className="footer sm:footer-horizontal  lg:flex flex-wrap p-10 justify-around">
          <div>
            <h6 className="text-xl font-bold">CS — Ticket System</h6>
            <p className="w-[200px] lg:h-[80px] h-[170px]">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div>
            <h6 className="text-xl font-bold">Company</h6>
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Our Mission</a>
            <a className="link link-hover">Contact Saled</a>
          </div>
          <div>
            <h6 className="text-xl font-bold">Services</h6>
            <a className="link link-hover">Products & Services</a>
            <a className="link link-hover">Customer Stories</a>
            <a className="link link-hover">Download Apps</a>
          </div>
          <div>
            <h6 className="text-xl font-bold">Information</h6>
            <a className="link link-hover">Privacy Policy</a>
            <a className="link link-hover">Terms & Conditions</a>
            <a className="link link-hover">Join Us</a>
          </div>
          <div>
            <h6 className="text-xl font-bold">Social Links</h6>
            <div className="flex gap-2">
              <img src={twitterImg} alt="" />
              <a className="link link-hover">@CS — Ticket System</a>
            </div>
            <div className="flex gap-2">
              <img src={instaImg} alt="" />
              <a className="link link-hover">@CS — Ticket System</a>
            </div>
            <div className="flex gap-2">
              <img src={facebookImg} alt="" />
              <a className="link link-hover">@CS — Ticket System</a>
            </div>
            <div className="flex gap-2">
              <img src={supportImg} alt="" />
              <a className="link link-hover">support@cst.com</a>
            </div>
          </div>
        </div>
        <div className="text-center p-10">
          <p>© 2025 CS — Ticket System. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
