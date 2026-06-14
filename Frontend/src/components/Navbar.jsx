import React, { useEffect, useState } from "react";
import Login from "./Login";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AutherProvider";
import Logout from "./Logout";

function Navbar() {
  const [authUser, setAuthUser] = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const element = document.documentElement;

  // Theme Change
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Sticky Navbar
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = (
    <>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/course">Course</Link>
      </li>
      <li>
        <Link to="/contact">Contact</Link>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
    </>
  );

  return (
    <div
      className={`
max-w-screen-2xl container mx-auto md:px-20 px-4
sticky top-0 z-50 transition-all duration-300 ease-in-out
${sticky ? "bg-base-100 shadow-sm" : "bg-base-100"}
text-base-content
`}
    >
      <div className="max-lg:collapse bg-transparent w-full">
        <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />

        <label
          htmlFor="navbar-1-toggle"
          className="fixed inset-0 hidden max-lg:peer-checked:block"
        ></label>

        <div className="navbar">
          {/* LEFT */}
          <div className="navbar-start">
            <label
              htmlFor="navbar-1-toggle"
              className="btn btn-ghost lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>

            <div className="text-2xl font-bold cursor-pointer">bookStore</div>
          </div>

          {/* RIGHT */}
          <div className="navbar-end space-x-3">
            {/* MENU */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">{navItems}</ul>
            </div>

            {/* SEARCH */}
            <div className="hidden md:block">
              <input
                type="text"
                placeholder="Search"
                className="input input-bordered w-56"
              />
            </div>

            {/* THEME BUTTON */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              {theme === "light" ? (
                // Moon
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12.79A9 9 0 1111.21 3
                    7 7 0 0021 12.79z"
                  />
                </svg>
              ) : (
                // Sun
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.657 5.657l1.414 1.414M6.343 6.343 4.929 4.929m14.142 0-1.414 1.414M6.343 17.657l-1.414 1.414"
                  />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              )}
            </button>

            {/* LOGIN */}

            {authUser ? (
              <Logout />
            ) : (
              <>
                <a
                  className="
        bg-white dark:text-white
        text-black dark:bg-black
        p-2 rounded-md m-2 cursor-pointer"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </a>

                <Login />
              </>
            )}
          </div>
        </div>

        {/* MOBILE MENU */}
        <div className="collapse-content lg:hidden z-1">
          <ul className="menu">{navItems}</ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
