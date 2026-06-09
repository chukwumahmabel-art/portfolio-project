import React from "react";

function Contact() {
  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-purple-700 text-center mb-10">
          Contact Me
        </h2>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <p className="text-gray-700 text-center mb-8">
            I'm always open to learning opportunities, collaborations, and
            exciting projects. Feel free to reach out!
          </p>

          <div className="space-y-4 text-center">
            <p className="text-lg">
              <span className="font-bold text-purple-700">Email:</span>{" "}
              chukwumahmabel@gmail.com
            </p>

            <p className="text-lg">
              <span className="font-bold text-purple-700">Phone:</span>{" "}
              09131497825
            </p>

            <p className="text-lg">
              <span className="font-bold text-purple-700">Location:</span>{" "}
              Rivers State, Nigeria
            </p>
          </div>

          <form className="mt-8 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;