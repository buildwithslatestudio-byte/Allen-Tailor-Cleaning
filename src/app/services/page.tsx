"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, Ruler, Shirt, Star, Wind, Wrench } from "lucide-react";

const serviceHeaderImage = "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=1400";
const serviceImages: Record<string, string> = {
  "Custom Suits": "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Alterations & Mending": "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Wedding Dresses": "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Dress & Skirt Tailoring": "https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Dry Cleaning": "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "Leatherwear & Uniforms": "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Services() {
  const services = [
    {
      title: "Custom Suits",
      description: "Bespoke tailoring to create the perfect suit that fits your unique body and personal style. Eduardo and his team guide you on how a garment should truly fit — not just alter it.",
      icon: <Shirt size={32} className="text-gold" />,
      imageText: "Custom Suit Fitting",
    },
    {
      title: "Alterations & Mending",
      description: "From hemming pants and adjusting waists to clothing mending and repair. We handle dress shirts, blouses, jeans, outerwear, skirts, and more — with precision.",
      icon: <Scissors size={32} className="text-gold" />,
      imageText: "Hemming & Adjustments",
    },
    {
      title: "Wedding Dresses",
      description: "Eduardo and his team have worked on countless bridal gown alterations and custom veils. Let us make your special day flawless with a perfect fit for the bride, groom, and wedding party.",
      icon: <Star size={32} className="text-gold" />,
      imageText: "Bridal Gown Alterations",
    },
    {
      title: "Dress & Skirt Tailoring",
      description: "Delicate adjustments for evening gowns, cocktail dresses, skirts, and everyday wear — preserving the integrity and intent of the original design.",
      icon: <Ruler size={32} className="text-gold" />,
      imageText: "Evening Gown Care",
    },
    {
      title: "Dry Cleaning",
      description: "Professional dry cleaning for all garment types. We also offer carpet and upholstery stain treatment. Trusted by New Yorkers for quality garment care.",
      icon: <Wind size={32} className="text-gold" />,
      imageText: "Professional Dry Cleaning",
    },
    {
      title: "Leatherwear & Uniforms",
      description: "Specialized tailoring and alterations for leatherwear and uniforms. We understand the unique requirements of these garments and handle them with expert care.",
      icon: <Wrench size={32} className="text-gold" />,
      imageText: "Leather & Uniform Work",
    },
  ];

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="bg-navy text-white relative py-24 px-4 text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <Image
            src={serviceHeaderImage}
            alt="Tailoring services background"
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
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 max-w-2xl mx-auto text-lg font-light"
          >
            Expert tailoring, alterations, and professional dry cleaning — all under one roof at 150 Allen St, New York.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {services.map((service, idx) => (
            <motion.div 
              variants={fadeUp}
              key={idx} 
              className="bg-white shadow-lg border border-gray-100 overflow-hidden group rounded-sm flex flex-col h-full"
            >
              <div className="h-64 relative overflow-hidden shrink-0">
                <Image
                  src={serviceImages[service.title]}
                  alt={service.imageText}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-0 right-0 p-4">
                  <div className="w-14 h-14 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>
              </div>
              
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="font-serif text-3xl text-navy mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-grow text-lg">{service.description}</p>
                <div className="mt-auto">
                  <Link href="/contact" className="inline-flex items-center space-x-2 text-sm font-semibold uppercase tracking-widest text-navy border-b-2 border-gold pb-1 hover:text-gold transition-all duration-300 group-hover:pl-2">
                    <span>Inquire Now</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Finishing Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto mt-32 px-4 text-center"
      >
        <h2 className="font-serif text-4xl text-navy mb-6">Need Something Special?</h2>
        <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
          There is a big difference between a seamstress who can simply perform an alteration and an experienced, skilled tailor who can guide you. Eduardo and his team have accommodated the most unique requests.
        </p>
        <Link href="/contact" className="bg-gold text-navy px-10 py-4 font-bold uppercase tracking-widest shadow-xl hover:bg-gold-hover hover:-translate-y-1 transition-all duration-300 inline-block">
          Contact The Team
        </Link>
      </motion.div>
    </div>
  );
}
