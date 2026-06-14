import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:4001/user/login", userInfo)
      .then((res) => {
        console.log(res.data);
        if (res.data) {
          toast.success("Login Successfully");
          document.getElementById("my_modal_3").close();
          window.location.reload();
        }
        localStorage.setItem("user", JSON.stringify(res.data.user));
      })
      .catch((err) => {
        if (err.response) {
          console.log(err);
          toast.error("error: " + err.response.data.message);
        }
      });
  };
  return (
    <>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          {/* Close Button */}
          <button
            onClick={() => document.getElementById("my_modal_3").close()}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>

          <h3 className="font-bold text-2xl text-center">Login</h3>

          {/* Main Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div className="mt-5">
              <label className="block mb-2">Email</label>

              <input
                type="email"
                placeholder="Enter your Email"
                className="w-full px-4 py-2 border rounded-md outline-none"
                defaultValue=" "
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
            <div className="mt-4">
              <label className="block mb-2">Password</label>

              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full px-4 py-2 border rounded-md outline-none"
                defaultValue=""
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

            {/* Button */}
            <div className="mt-6 flex justify-between items-center">
              <button
                type="submit"
                className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300"
              >
                Login
              </button>

              <p className="text-sm">
                Not registered?{" "}
                <Link
                  to="/signup"
                  className="text-blue-500 cursor-pointer underline"
                >
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}

export default Login;
