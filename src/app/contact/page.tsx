"use client";
import React, { useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;
    setStatus("sending");

    // Replace these strings with real EmailJS keys when ready
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setStatus("success");
          formRef.current?.reset();
      }, (error) => {
          setStatus("error");
          console.log(error.text);
      });
  };

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="bg-navy text-white py-20 px-4 text-center">
        <h1 className="font-serif text-5xl mb-4">Contact Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Schedule a fitting, drop off for dry cleaning, or ask a question. We look forward to hearing from you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="font-serif text-3xl text-navy mb-8">Get In Touch</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white shadow-sm border border-gray-100 rounded-full text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-navy text-lg mb-1">Visit Our Shop</h4>
                  <p className="text-gray-600">150 Allen St<br />New York, NY 10002<br />United States</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white shadow-sm border border-gray-100 rounded-full text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-navy text-lg mb-1">Call Us</h4>
                  <p className="text-gray-600">
                    <a href="tel:+12124752454" className="hover:text-gold transition-colors">+1 212-475-2454</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white shadow-sm border border-gray-100 rounded-full text-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-navy text-lg mb-1">Business Hours</h4>
                  <p className="text-gray-600">Open Daily: 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="mt-12 h-64 bg-gray-200 shadow-inner rounded-sm overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.6334658097725!2d-73.99120402340578!3d40.72058097139151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598375e11d01%3A0xc3f8eec4a07d6a59!2s150%20Allen%20St%2C%20New%20York%2C%20NY%2010002!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Allen Tailor Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 shadow-lg border-t-4 border-gold">
            <h3 className="font-serif text-2xl text-navy mb-6">Send a Message</h3>
            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              <div>
                <label htmlFor="user_name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  name="user_name" 
                  id="user_name" 
                  required
                  className="w-full border-b-2 border-gray-200 px-4 py-3 bg-background focus:border-gold outline-none transition-colors"
                  placeholder="Your Full Name"
                />
              </div>
              <div>
                <label htmlFor="user_email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="user_email" 
                  id="user_email" 
                  required
                  className="w-full border-b-2 border-gray-200 px-4 py-3 bg-background focus:border-gold outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  name="message" 
                  id="message" 
                  rows={5} 
                  required
                  className="w-full border-b-2 border-gray-200 px-4 py-3 bg-background focus:border-gold outline-none transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={status === "sending"}
                className="w-full bg-navy text-white font-bold uppercase tracking-widest py-4 hover:bg-navy-light transition-colors disabled:opacity-70"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-green-600 text-center text-sm font-medium mt-4">Message sent successfully! We will get back to you soon.</p>
              )}
              {status === "error" && (
                <p className="text-red-500 text-center text-sm font-medium mt-4">Failed to send message. Please ensure EmailJS constants are configured.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
