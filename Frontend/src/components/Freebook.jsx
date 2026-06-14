import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import SlickSlider from "react-slick";
const Slider = SlickSlider.default || SlickSlider;
import Cards from "./Cards";
import axios from "axios";

function Freebook() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        setBooks(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getBook();
  }, []);
  const filterData = books.filter(
    (data) => data.price?.toLowerCase() === "free",
  );

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
        <div>
          {" "}
          <h1 className="font-bold text-xl pb-2 text-center underline">
            Free offered Books{" "}
          </h1>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias
            dolores doloremque placeat est velit enim maiores recusandae
            provident animi, ipsam adipisci quibusdam modi.
          </p>
        </div>
      </div>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
        <Slider {...settings} key={filterData.length}>
          {filterData.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </Slider>
      </div>
    </>
  );
}

export default Freebook;
