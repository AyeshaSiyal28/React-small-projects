import { Moon, Sun } from "lucide-react";
import React from "react";
import { useTheme } from "../../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="flex items-center justify-between py-8 px-18">
      <h4 className="bg-black text-white py-2 px-6 rounded-full uppercase dark:bg-amber-200 dark:text-black">
        React Portfolio
      </h4>
      <button className="bg-gray-200 py-2 px-6 rounded-full uppercase text-sm tracking-widest">
        Front-End Developer
      </button>
      <button onClick={toggleTheme} className="dark:bg-white py-1 px-1 rounded">
        {theme === "dark" ? <Sun /> : <Moon />}
      </button>
    </div>
  );
};

export default Navbar;
