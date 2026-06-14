import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:4001/user/signup", userInfo)
      .then((res) => {
        console.log(res.data);
        if (res.data) {
          toast.success("signup successfully");
        }
        localStorage.setItem("user", JSON.stringify(res.data.user));
      })
      .catch((err) => {
        if (err.response) {
          console.log(err);
          toast.error("Error: " + err.response.data.message);
        }
      });
  };
  return (
    <>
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
          <h3 className="font-bold text-2xl text-center">Signup</h3>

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
              <label className="block mb-2">Password</label>

              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full px-4 py-2 border rounded-md outline-none bg-base-100 text-base-content"
                {...register("password", {
                  required: true,
                })}
              />
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            {/* Bottom Section */}
            <div className="mt-6 flex justify-between items-center">
              <button
                type="submit"
                className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300"
              >
                Signup
              </button>

              <div className="text-sm">
                <span>Have account? </span>

                <span
                  className="text-blue-500 underline cursor-pointer"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </span>
              </div>
            </div>
          </form>

          <Login />
        </div>
      </div>
    </>
  );
}

export default Signup;
