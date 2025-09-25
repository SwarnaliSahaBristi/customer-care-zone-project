import React from "react";
import Container from "../Container/Container";

const Navbar = () => {
  return (
    <Container>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>Home</li>
            <li>FAQ</li>
            <li>Changelog</li>
            <li>Blog</li>
            <li>Download</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="flex-1">
          <a className="btn btn-ghost text-xl font-bold">CS — Ticket System</a>
        </div>
        <div className="flex">
          <div className="hidden lg:flex text-center">
            <ul className="menu menu-horizontal px-1 gap-7">
              <li>Home</li>
              <li>FAQ</li>
              <li>Changelog</li>
              <li>Blog</li>
              <li>Download</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <button className="btn text-white bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
              + New Ticket
            </button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Navbar;
