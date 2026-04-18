import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ContactUs = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_test123",      // your service ID
        "template_test123",     // your template ID
        formRef.current,
        "public_test123"        // your public key
      )
      .then(
        () => {
          setStatus("Message sent successfully ✅");
          formRef.current.reset();
        },
        () => {
          setStatus("Something went wrong ❌");
        }
      );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#222]">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        autoComplete="off"
        className="w-[40vw] h-[70vh] bg-[#222] p-8 rounded-xl shadow-xl
                   animate-slideUp flex flex-col gap-10"
      >
        <h2 className="text-2xl font-semibold text-center text-white">
          Contact Us
        </h2>

        <input
          type="hidden"
          name="to_email"
          value="abdullah.asim.2012.july@gmail.com"
        />

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="px-4 py-3 text-white border rounded-lg outline-none
                     focus:ring-2 focus:ring-white focus:bg-[#444] transition"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="px-4 py-3 text-white border rounded-lg outline-none
                     focus:ring-2 focus:ring-white focus:bg-[#444] transition"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
          className="px-4 py-3 text-white border rounded-lg outline-none h-28 resize-none
                     focus:ring-2 focus:ring-white focus:bg-[#444] transition"
        />

        <button
          type="submit"
          className="bg-[#555] cursor-pointer text-white py-3 rounded-lg font-medium
                     hover:bg-[#777] hover:scale-[1.02]
                     active:scale-95 transition-all"
        >
          Send Message
        </button>

        {status && (
          <p className="text-center text-sm text-gray-400">
            {status}
          </p>
        )}
      </form>

      <style>
        {`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-slideUp {
            animation: slideUp 0.8s ease forwards;
          }
        `}
      </style>
    </div>
  );
};

export default ContactUs;
