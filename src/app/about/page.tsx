"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const aboutHeaderImage = "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1400";
const aboutBottomImage = "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=1400";

export default function About() {
  return (
    <div className="bg-white min-h-screen pb-24 overflow-hidden">
      <div className="bg-navy text-white relative py-24 px-4 text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <Image
            src={aboutHeaderImage}
            alt="Tailor workshop background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-6xl mb-6 tracking-wide"
          >
            Our Story
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-24 h-1 bg-gold mx-auto"
          ></motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="aspect-[3/4] relative z-10 shadow-2xl rounded-sm overflow-hidden"
            >
              <Image
                src="/images/eduardo.png"
                alt="Eduardo M., Owner of Allen Tailoring & Cleaners"
                fill
                className="object-cover object-top"
                priority
              />
            </motion.div>
            
            {/* Name badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 left-4 bg-navy text-white px-6 py-3 z-30 shadow-xl"
            >
              <p className="font-serif text-lg text-gold tracking-wide">Eduardo M.</p>
              <p className="text-xs uppercase tracking-widest text-gray-300">Owner &amp; Master Tailor</p>
            </motion.div>
            
            <div className="absolute -top-8 -left-8 w-1/2 aspect-square bg-gold/10 z-0 rounded-tl-full block"></div>
          </div>
          
          <motion.div 
            className="lg:col-span-7 lg:pl-12 space-y-8 relative z-10"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              show: { transition: { staggerChildren: 0.2 } }
            }}
          >
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl text-navy leading-tight">
              Meet Eduardo &amp; <br/><span className="text-gold italic">His Team</span>
            </motion.h2>
            
            <motion.div variants={fadeUp} className="prose prose-lg text-gray-600 max-w-none space-y-6">
              <p className="leading-relaxed">
                At Allen Tailoring &amp; Cleaners, tailoring is more than just a service. Located at 150 Allen St in the heart of New York, owner <strong className="font-semibold text-navy">Eduardo M.</strong> and his team have dedicated themselves to providing true classic bespoke tailoring with a modern sense of style.
              </p>
              <p className="leading-relaxed">
                There is a big difference between a seamstress who can simply perform an alteration and an experienced, skilled, and professionally trained tailor who can guide you on how a garment should fit your body. Eduardo and his team excel at the details and nuances of fashion items, from bridal gown alterations and custom veils to professional dry cleaning and leatherwear.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-background p-8 border-l-4 border-gold shadow-sm mt-8 relative">
              <span className="absolute top-4 right-6 font-serif text-6xl text-gold/20 leading-none">"</span>
              <p className="text-gray-700 text-xl leading-relaxed font-serif italic text-navy mb-4 relative z-10">
                Allen Tailoring has been altering tailored clothing for fashion connoisseurs who understand the difference between a great fit and a perfect one.
              </p>
              <p className="text-sm uppercase tracking-widest font-semibold text-gold">
                - Eduardo M., Owner
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Full width image banner at the bottom */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mt-32 max-w-7xl mx-auto px-4"
      >
        <div className="w-full h-64 md:h-96 shadow-lg overflow-hidden rounded-sm relative">
          <Image
            src={aboutBottomImage}
            alt="Tailoring team and workshop panorama"
            fill
            className="object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}
