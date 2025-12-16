import React from "react";

const LeftContent = () => {
  return (
    <div className="h-full flex flex-col justify-between w-1/3 text-white ">
      <div className="p-6">
        <h3 className="text-6xl mb-7 font-bold text-black dark:text-white">
          Heyy <br /> <span>Front-End</span> <br /> Developement
        </h3>
        <p className="text-black text-xl w-[95%] font-medium text-gray-500 ">
        I am a React.js Developer with over 2 years of experience in building responsive and user-friendly web applications. I have completed my Bachelor’s degree in Information Technology from the University of Sindh, Jamshoro
        </p>
      </div>
      <div className="text-black text-7xl dark:text-white">
        <i class="ri-arrow-right-up-line"></i>
      </div>
    </div>
  );
};

export default LeftContent;
