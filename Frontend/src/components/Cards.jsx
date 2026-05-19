import React from "react";

function Cards({ item }) {
  return (
    <div className="p-2">
      <div
        className="
    card bg-base-100 text-base-content
    shadow-xl border border-transparent
    hover:scale-105
    hover:border-pink-500
    transition-all duration-300
  "
      >
        <figure>
          <img
            src={item.image}
            alt={item.name}
            className="h-48 w-full object-cover"
          />
        </figure>

        <div className="card-body">
          <h2 className="card-title">{item.name}</h2>

          <p>{item.title}</p>

          <div className="flex justify-between items-center mt-3">
            <p className="text-green-500 font-bold">₹ {item.price}</p>

            <button className="btn btn-secondary btn-sm">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;
