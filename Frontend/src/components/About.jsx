import React from "react";
import Banner from "../assets/Banner.png";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  return (
    <>
      <Navbar />
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-16">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            About <span className="text-pink-500">Us</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Welcome to our BookStore website 🚀
          </p>
        </div>

        {/* Content */}
        <div className="mt-16 grid md:grid-cols-2 gap-10 items-center">
          {/* Left Side Image */}
          <div>
            <img src={Banner} alt="About" className="rounded-2xl shadow-lg" />
          </div>

          {/* Right Side Content */}
          <div>
            <h2 className="text-3xl font-bold mb-4">
              We Provide Best Books For You
            </h2>

            <p className="text-gray-500 leading-7">
              Our bookstore is designed to help students and readers find the
              best books easily. We provide high quality educational and
              programming books with a modern and user-friendly experience.
            </p>

            <div className="mt-6 space-y-4">
              <div className="p-4 border rounded-xl shadow-sm hover:shadow-md duration-300">
                <h3 className="font-bold text-xl">📚 Huge Collection</h3>
                <p className="text-gray-500">
                  Explore thousands of books from different categories.
                </p>
              </div>

              <div className="p-4 border rounded-xl shadow-sm hover:shadow-md duration-300">
                <h3 className="font-bold text-xl">⚡ Fast Access</h3>
                <p className="text-gray-500">
                  Quickly search and access your favorite books anytime.
                </p>
              </div>

              <div className="p-4 border rounded-xl shadow-sm hover:shadow-md duration-300">
                <h3 className="font-bold text-xl">🎯 Easy To Use</h3>
                <p className="text-gray-500">
                  Clean and modern UI for a smooth reading experience.
                </p>
              </div>
            </div>

            {/* Button */}
            <button className="mt-8 bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-700 duration-300">
              Explore More
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;
