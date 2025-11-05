import React, { useRef } from "react";
import emailjs from "emailjs-com";
import bgvideo from "../assets/form-bg.mp4";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_zkz46ro", // from EmailJS dashboard
        "template_ewod44m", // from EmailJS dashboard
        form.current,
        "TlJMlM0OfxxaWAOc0" // from EmailJS dashboard
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("✅ Message sent successfully!");
        },
        (error) => {
          console.log(error.text);
          alert("❌ Failed to send message.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20"
    >
      <video
        src={bgvideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover blur-xs"
      />
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
      <form
        ref={form}
        onSubmit={sendEmail}
        className="bg-white/10 p-8 rounded-2xl backdrop-blur-md max-w-md w-full space-y-4 shadow-lg"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          className="w-full px-4 py-2 rounded-md bg-black/40 text-white placeholder-gray-400 border border-white/10"
          required
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          className="w-full px-4 py-2 rounded-md bg-black/40 text-white placeholder-gray-400 border border-white/10"
          required
        />
        <textarea
          name="message"
          rows="4"
          placeholder="Your Message"
          className="w-full px-4 py-2 rounded-md bg-black/40 text-white placeholder-gray-400 border border-white/10"
          required
        ></textarea>
        <button
          type="submit"
          className="w-full py-2 bg-linear-to-r from-fuchsia-500 to-cyan-400 rounded-md font-semibold"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
