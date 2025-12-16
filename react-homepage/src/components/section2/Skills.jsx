import { FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaGitAlt } from "react-icons/fa";
import { SiJavascript, SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "React.js", icon: <FaReact />, level: "Advanced" },
  { name: "JavaScript", icon: <SiJavascript />, level: "Advanced" },
  { name: "HTML5", icon: <FaHtml5 />, level: "Expert" },
  { name: "CSS3", icon: <FaCss3Alt />, level: "Expert" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, level: "Advanced" },
  { name: "Bootstrap", icon: <FaBootstrap />, level: "Advanced" },
  { name: "Git & GitHub", icon: <FaGitAlt />, level: "Intermediate" },
];

const Skills = () => {
  return (
    <section className="py-20 px-6 lg:px-20 bg-white dark:bg-[#0b0b0b] transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="inline-block mb-4 px-5 py-2 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            MY SKILLS
          </span>

          <h2 className="text-4xl font-bold text-black dark:text-white leading-tight">
            Technologies I <br /> Work With
          </h2>

          <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-md">
            I specialize in building modern, responsive and user-friendly web
            applications using the latest front-end technologies.
          </p>
        </div>

        {/* RIGHT SKILLS GRID */}
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gray-50 dark:bg-[#141414] border border-gray-200 dark:border-gray-800 
              hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl text-black dark:text-white group-hover:text-indigo-500 transition">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {skill.level}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
