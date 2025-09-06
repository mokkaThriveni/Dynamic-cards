import React from "react";

const CardComponent = ({ title, description, image }) => {
  return (
    <div
      className="bg-white border border-orange-200 rounded-2xl shadow-md 
                 hover:shadow-xl hover:-translate-y-1 transform transition 
                 duration-300 cursor-pointer 
                 overflow-hidden flex flex-col w-full"
    >
      
      <div className="w-full h-56 md:h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      
      <div className="p-5">
        <h2 className="text-xl font-semibold text-orange-600">{title}</h2>
        <p className="text-gray-700 text-base mt-2">{description}</p>
      </div>
    </div>
  );
};

export default CardComponent;
