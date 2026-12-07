import { useState, type ReactNode } from "react";
import "../index.css";
import { NavLink } from "react-router-dom";
import { MdClose, MdMenu } from "react-icons/md";

function PageLink(props: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={props.to}
      className="relative text-center inline-block after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:origin-center after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
    >
      {props.children}
    </NavLink>
  );
}

function NavBar() {
  const [menuVisible, setMenuVisible] = useState<boolean>(false);
  return (
    <div className="p-4 md:p-6 h-fit bg-bg-elevated rounded-xl grow-0 shrink sticky top-0 z-50 shadow transition-transform duration-300">
      <nav className="flex items-baseline justify-between ">
        <NavLink to="/">
          <img
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="Logo"
            className="h-10 w-10 inline-block mr-2"
          />
        </NavLink>
        <div className="md:collapse w-full"></div>
        <button
          className={`md:collapse text-text-primary text-2xl self-center-safe h-full px-4 duration-300 transition-transform ${menuVisible ? "rotate-90" : "rotate-0"}`}
          onClick={() => {
            setMenuVisible(!menuVisible);
          }}
        >
          {menuVisible ? <MdClose /> : <MdMenu />}
        </button>
        <div className="collapse md:visible flex md:flex-row font-mono md:text-2xl md:gap-x-8 text-text-primary">
          <PageLink to="/">Home</PageLink>
          <PageLink to="/projects">Projects</PageLink>
          <PageLink to="/resume">Resume</PageLink>
          <PageLink to="/about">About</PageLink>
          <PageLink to="/notes">Notes</PageLink>
          <PageLink to="/contact">Contact</PageLink>
        </div>
      </nav>
      <div
        className={`md:hidden grid transition-[grid-template-rows] duration-300 ${menuVisible ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
      >
        <div className="overflow-hidden flex flex-col font-mono text-lg text-text-primary">
          <PageLink to="/">Home</PageLink>
          <PageLink to="/projects">Projects</PageLink>
          <PageLink to="/resume">Resume</PageLink>
          <PageLink to="/about">About</PageLink>
          <PageLink to="/notes">Notes</PageLink>
          <PageLink to="/contact">Contact</PageLink>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
