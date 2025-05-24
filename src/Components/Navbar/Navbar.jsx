import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import "./Navbar.css";
import { AuthContext } from "../../Provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [showDropdown, setShowDropdown] = useState(false);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogOut = () => {
    logOut()
      .then(() => {
        console.log("Logged out successfully");
      })
      .catch((error) => console.error(error));
  };
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/explore-gardeners">Explore Gardeners</NavLink>
      </li>
      <li>
        <NavLink to="/browse-tips">Browse Tips</NavLink>
      </li>
      <li>
        <NavLink to="/auth/garden-tip">Share A Garden Tip</NavLink>
      </li>
      <li>
        <NavLink to="/auth/my-tip">My Tips</NavLink>
      </li>

      {user ? (
        <div className="relative">
          <div onClick={toggleDropdown} className="cursor-pointer group">
            <img
              src={user.photoURL || "/User.jpg"}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-white"
              title={user.displayName}
            />
          </div>

          {/* Tooltip on hover */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-green-900 text-white text-xs px-3 py-1 rounded shadow-lg group-hover:opacity-100 opacity-0 transition duration-200 z-10">
            {user.displayName}
          </div>

          {/* Dropdown logout menu */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-28 bg-white shadow-md rounded-md z-20">
              <button
                onClick={() => {
                  handleLogOut();
                  setShowDropdown(false);
                }}
                className="w-full px-4 py-2 text-sm text-green-600 hover:bg-gray-100 text-left"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link
          to="/auth/login"
          className="bg-green-700 hover:bg-green-800 text-white px-4 py-1 rounded"
        >
          Login
        </Link>
      )}
    </>
  );
  return (
    <div className="rounded-xl navbar bg-gradient-to-r from-green-200 via-green-600 to-green-900 shadow-md border-2 border-white">
      <div className="flex flex-1 items-center justify-center lg:navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost text-white lg:hidden"
          >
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
            className="menu menu-sm dropdown-content bg-green-600 text-white rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/">
          <img
            className="w-[200px] cursor-pointer"
            src="/Logo.png"
            alt="logo"
          />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu flex items-center menu-horizontal px-1 space-x-2 text-white">
          {links}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
