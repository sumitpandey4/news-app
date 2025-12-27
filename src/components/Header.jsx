import React from "react";
import Searchbar from "./Searchbar";

function Header() {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
         <p className="btn btn-ghost text-xl">Public Lens</p>
          </div>
        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="navbar-end">
               <Searchbar />
          
        </div>
      </div>
    </div>
  );
}

export default Header;
