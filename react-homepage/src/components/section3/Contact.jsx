import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // 🚫 page reload stop

    console.log("Form Data:", formData);

    // yahan API / email service laga sakti ho
    alert("Message sent successfully!");

    // form reset
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="py-20 px-6 lg:px-20 bg-gray-50 dark:bg-[#0b0b0b] transition-colors duration-500">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT TEXT */}
        <div>
          <span className="inline-block mb-4 px-5 py-2 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
            CONTACT ME
          </span>

          <h2 className="text-4xl font-bold text-black dark:text-white">
            Let’s Work Together
          </h2>

          <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-md">
            Have a project in mind or want to collaborate?  
            Feel free to send me a message.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#141414] p-8 rounded-3xl shadow-lg space-y-6"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-5 py-3 rounded-xl bg-gray-100 dark:bg-gray-900 text-black dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-5 py-3 rounded-xl bg-gray-100 dark:bg-gray-900 text-black dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full px-5 py-3 rounded-xl bg-gray-100 dark:bg-gray-900 text-black dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-90 transition"
          >
            Send Message →
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
