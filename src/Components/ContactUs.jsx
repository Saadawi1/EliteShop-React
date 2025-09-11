import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";

export default function ContactUs() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vmagbjq", 
        "template_7qbqzwq", 
        form.current,
        "kUcaxeInmsZasW-lM" 
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          setStatus("Failed: " + JSON.stringify(error));
        }
      );
  };

  return <>
    <div
      id="hero"
      className="relative h-72 md:h-96 flex flex-col justify-center items-center text-center text-white bg-cover bg-center"
      style={{
        backgroundImage: "url('/path-to-your-image.jpg')", 
      }}
    >
      <div className="absolute inset-0 bg-orange-400/70"></div>

      <div className="relative space-y-2">
        <h1 className="text-3xl md:text-5xl font-bold animate-fade-in">
          Contact Us
        </h1>
        <p className="text-sm md:text-lg text-white  animate-slide-up">
          <Link to='/' className="hover:underline">
            Home
          </Link>{" "}&gt; Contact
        </p>
      </div>
    </div>
    <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-12">
      <div className="flex-1 space-y-8">
        <h3 className="text-2xl font-bold text-orange-500">Address</h3>
        <p>Cairo - Egypt</p>

        <h3 className="text-2xl font-bold text-orange-500">Phone</h3>
        <p>Mobile: (+20) 11-5879-6343</p>
        <p>Hotline: (+84) 456-6789</p>

        <h3 className="text-2xl font-bold text-orange-500">Working Hours</h3>
        <p>Monday-Friday: 9:00 - 22:00</p>
        <p>Saturday-Sunday: 9:00 - 21:00</p>
      </div>

      {/* Contact Form */}
      <div className="flex-1">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-4 bg-white p-8 rounded-2xl shadow-xl"
          >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          <input
            type="email"
            name="user_email"
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          <textarea
            name="message"
            placeholder="Message"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          <button
            type="submit"
            className="bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors duration-300 w-full md:w-auto"
            >
            Send Message
          </button>
        </form>
        {status && <p className="mt-3 text-green-600 font-medium">{status}</p>}
      </div>
    </section>
            </>
}
