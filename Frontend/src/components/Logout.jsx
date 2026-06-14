import React from "react";
import { useAuth } from "../context/AutherProvider";
import toast from "react-hot-toast";

function Logout() {
  const [authUser, setAuthUser] = useAuth();

  const handleLogout = () => {
    try {
      localStorage.removeItem("user");

      setAuthUser(undefined);

      toast.succes("Logout successfully");
      window.localStorage.reload();
    } catch (error) {
      toast.success("Error: " + error.message);
    }
  };

  return (
    <div>
      <button
        onClick={handleLogout}
        className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
}

export default Logout;
