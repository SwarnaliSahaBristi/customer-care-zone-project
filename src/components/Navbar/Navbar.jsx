import React from "react";
import Container from "../Container/Container";

const Navbar = () => {
  return (
    <Container>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl font-bold">CS — Ticket System</a>
        </div>
        <div className="flex text-center">
          <ul className="menu menu-horizontal px-1 gap-7">
            <li>Home</li>
            <li>FAQ</li>
            <li>Changelog</li>
            <li>Blog</li>
            <li>Download</li>
            <li>Contact</li>
          </ul>
          <button className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            + New Ticket
          </button>
        </div>
      </div>
    </Container>
  );
};

export default Navbar;
