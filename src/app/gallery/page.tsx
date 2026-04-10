"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Gallery() {
  const galleryHeaderImage = "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=1400";
  const placeHolders = [
    {
      title: "Bespoke Suit Detail",
      span: "col-span-1 md:col-span-2 row-span-2 h-[500px]",
      text: "Full bespoke suit portrait",
      image: "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
      title: "Sleeve Adjustment",
      span: "col-span-1 h-[240px]",
      text: "Close-up alteration work",
      image: "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Fabric Selection",
      span: "col-span-1 h-[240px]",
      text: "Premium fabric rolls",
      image: "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Wedding Dress Hemming",
      span: "col-span-1 md:col-span-2 h-[400px]",
      text: "Bridal gown alteration",
      image: "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
      title: "Master Pattern",
      span: "col-span-1 h-[400px]",
      text: "Tailoring patterns on table",
      image: "https://images.pexels.com/photos/3768005/pexels-photo-3768005.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Finishing Touches",
      span: "col-span-1 h-[400px]",
      text: "Thread and needle detail",
      image: "D:\Slate Studio\Projects\Allen-Tailor-Cleaning\public\images\finishing_touches.jpg"
    },
    {
      title: "The Fitting Room",
      span: "col-span-1 md:col-span-2 h-[300px]",
      text: "Client fitting session",
      image: "https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="bg-navy text-white relative py-32 px-4 text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <Image
            src={galleryHeaderImage}
            alt="Tailoring gallery background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl mb-8 tracking-wide"
          >
            A Glimpse into <span className="text-gold italic">Our Craft</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-lg md:text-xl font-light"
          >
            Explore the meticulous detail, the premium fabrics, and the dedicated environment where your garments are brought to life.
          </motion.p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto"
        >
          {placeHolders.map((item, idx) => (
            <motion.div 
              variants={fadeScale}
              key={idx} 
              className={`relative group overflow-hidden bg-gray-50 rounded-sm shadow-md hover:shadow-xl transition-all duration-500 ${item.span}`}
            >
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.text}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 pointer-events-none">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-gold font-serif text-2xl drop-shadow-md">{item.title}</span>
                  <div className="w-12 h-1 bg-white mt-3 opacity-50"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-20"
      >
        <p className="text-gray-500 font-serif italic mb-6 text-xl">"Fashion is what you're offered four times a year by designers. And style is what you choose."</p>
      </motion.div>
    </div>
  );
}
