import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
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
        <NavLink to="/auth/my-tip">My Tip</NavLink>
      </li>
      {/* {user ? (
        <div className="flex items-center gap-4 relative group"> */}
          {/* Profile photo with tooltip on hover */}
          {/* <div className="relative group">
            <img
              src={user.photoURL || "/User.jpg"}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-purple-500 cursor-pointer"
              title={user.displayName}
            /> */}
            {/* Tooltip */}
            {/* <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-purple-900 text-white text-xs px-3 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition duration-200 z-10">
              {user.displayName}
            </div>
          </div> */}

          {/* Logout button */}
          {/* <button
            onClick={handleLogOut}
            className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-1 rounded-xl"
          >
            Logout
          </button>
        </div>
      ) : (
        <Link
          to="/auth/login"
          className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-1 rounded"
        >
          Login
        </Link>
      )} */}
    </>
  );
  return (
    <div className="rounded-xl navbar bg-gradient-to-r from-green-200 via-green-600 to-green-900 shadow-md">
      <div className="navbar-start">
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
      <div className="navbar-end">
        {/* {user ? (
          <Link to="/dashboard" className="btn bg-purple-600 text-white border-0 hover:bg-purple-700 rounded-xl ml-4">
            Dashboard
          </Link>
        ) : (
          <Link
            to="/auth/signup"
            className="btn bg-purple-600 text-white border-0 hover:bg-purple-700 rounded-xl"
          >
            Signup
          </Link>
        )} */}
      </div>
    </div>
  );
};

export default Navbar;
