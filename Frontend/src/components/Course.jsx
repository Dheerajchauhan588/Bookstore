import React from "react";
import Cards from "./Cards";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function Course() {
  const [book, setBook] = useState([]);
  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");

        setBook(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getBook();
  }, []);
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
        <div className="mt-15 items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500"> Here! :)</span>
          </h1>
          <p className="mt-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
            sapiente eligendi repudiandae! Dolore voluptas nisi architecto
            numquam consectetur suscipit ipsa, eligendi ea nam, quibusdam, earum
            maiores cum perspiciatis aliquam possimus!
          </p>
          <Link to="/">
            <button className="mt-3 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
              back
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {book.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Course;
