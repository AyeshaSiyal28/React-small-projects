import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#0b0b0b] border-t border-gray-200 dark:border-gray-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-14">

        {/* TOP */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div>
            <h3 className="text-2xl font-bold text-black dark:text-white">
              React Portfolio
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-sm">
              Front-End Developer focused on building clean, modern and
              user-friendly web interfaces.
            </p>
          </div>

          {/* RIGHT SOCIALS */}
          <div className="flex md:justify-end gap-4">
            <a
              href="https://github.com/AyeshaSiyal28"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 
              text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ayeshasiyal11028/"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 
              text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:aayeshaali937@gmail.com"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 
              text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px bg-gray-200 dark:bg-gray-800"></div>

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} React Portfolio. All rights reserved.
          </p>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Built with ❤️ using React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
