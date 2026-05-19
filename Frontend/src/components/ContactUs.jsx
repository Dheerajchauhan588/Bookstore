import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import Navbar from "../components/Navbar";

function ContactUs() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <>
      <Navbar />
      <div className="flex h-screen items-center justify-center bg-base-200">
        {/* Signup Box */}
        <div className="relative border shadow-md p-6 rounded-md bg-base-100 text-base-content w-100">
          {/* Close Button */}
          <Link to="/">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </Link>

          {/* Heading */}
          <h3 className="font-bold text-2xl text-center">Contact Us</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Name */}
            <div className="mt-5">
              <label className="block mb-2">Name</label>

              <input
                type="text"
                placeholder="Enter your fullname"
                className="w-full px-4 py-2 border rounded-md outline-none bg-base-100 text-base-content"
                {...register("fullname", {
                  required: true,
                })}
              />
              {errors.fullname && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            {/* Email */}
            <div className="mt-5">
              <label className="block mb-2">Email</label>

              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full px-4 py-2 border rounded-md outline-none bg-base-100 text-base-content"
                {...register("email", {
                  required: true,
                })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            {/* Password */}
            <div className="mt-5">
              <label className="block mb-2">Message</label>

              <input
                type="Message"
                placeholder="Type your message"
                className="w-full px-4 py-2 border rounded-md outline-none bg-base-100 text-base-content"
                {...register("message", {
                  required: true,
                })}
              />
              {errors.message && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            {/* Bottom Section */}
            <div className="mt-6 flex justify-between items-center">
              <button
                type="submit"
                className="bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-500 duration-300"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
