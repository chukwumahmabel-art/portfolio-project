import React from "react";
import WhatsappButton from "./WhatsappButton";

function Contact() {
return ( <section className="py-16 px-6"> <div className="max-w-4xl mx-auto"> <h2 className="text-4xl font-bold text-purple-700 text-center mb-10">
Contact Me </h2>

    <div className="bg-white p-8 rounded-xl shadow-lg text-center">
      <p className="text-lg text-gray-700 mb-6">
        Feel free to contact me through WhatsApp.
      </p>

      <WhatsappButton />
    </div>
  </div>
</section>

);
}

export default Contact;
