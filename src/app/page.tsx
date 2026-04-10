"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Scissors, ShieldCheck, Clock, Star, Phone } from "lucide-react";

// Verified Pexels images — tailoring/suit/fabric specific
const servicePreviewImages = [
  "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1200", // tailor measuring suit
  "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200", // dry cleaning rack
  "https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1200", // wedding dress
];

const heroImage = "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1400";
const shopInteriorImage = "https://images.pexels.com/photos/6626903/pexels-photo-6626903.jpeg?auto=compress&cs=tinysrgb&w=1200";
const bannerFabricImage = "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=1400";

// Animation Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

export default function Home() {
  const features = [
    {
      title: "Master Craftsmanship",
      description: "Decades of experience in bespoke tailoring.",
      icon: <Scissors size={32} className="text-gold" />,
    },
    {
      title: "Premium Quality",
      description: "We source only the finest fabrics and materials.",
      icon: <ShieldCheck size={32} className="text-gold" />,
    },
    {
      title: "Timely Delivery",
      description: "Quick turnarounds without compromising perfection.",
      icon: <Clock size={32} className="text-gold" />,
    },
  ];

  const testimonials = [
    {
      name: "Yelp Reviewer",
      review: "Eduardo and his team worked on my bridal gown alterations and also made a custom veil for me to go with it. Absolutely incredible work.",
    },
    {
      name: "Yelp Reviewer",
      review: "It's hard to find tailors that understand the details and nuances of fashion items, but they excel at the details and intent of designs.",
    },
    {
      name: "Yelp Reviewer",
      review: "My go-to, have been coming here for years. Good work, good prices, and great service.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center bg-navy text-white overflow-hidden">
        {/* Dynamic Background */}
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={heroImage}
            alt="Tailoring workspace and fabric background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent z-10 pointer-events-none"></div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.h1 
            className="font-serif text-5xl md:text-7xl mb-6 tracking-wide leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Expert <span className="text-gold italic relative inline-block">
              tailoring
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-2 left-0 w-full h-[2px] bg-gold origin-left"
              ></motion.span>
            </span> &amp; dry cleaning
          </motion.h1>
          <motion.p 
            className="text-lg md:text-2xl mb-12 font-light text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Classic bespoke tailoring with a modern sense of style — plus professional dry cleaning. In the heart of New York since day one.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/services" className="bg-gold text-navy font-medium px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold-hover hover:-translate-y-1 transition-all duration-300 rounded-sm shadow-xl w-full sm:w-auto">
              Our Services
            </Link>
            <Link href="/contact" className="border border-gold text-gold font-medium px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold hover:text-navy hover:-translate-y-1 transition-all duration-300 rounded-sm w-full sm:w-auto backdrop-blur-sm bg-navy/20">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro block with Image */}
      <section className="py-24 px-4 bg-background overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" 
              whileInView="show" 
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-2 lg:order-1"
            >
              <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl text-navy mb-6">
                Tailoring &amp; Cleaning, Done Right
              </motion.h2>
              <motion.div variants={fadeUp} className="w-24 h-1 bg-gold mb-8"></motion.div>
              <motion.p variants={fadeUp} className="text-gray-600 text-lg leading-relaxed mb-6">
                At Allen Tailoring &amp; Cleaners, we believe there's a big difference between a seamstress who performs an alteration and an experienced, professionally trained tailor who guides you on how a garment should truly fit. Owner Eduardo M. and his team bring that expertise to every client — from bridal gown alterations to everyday dry cleaning.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link href="/about" className="inline-flex items-center space-x-2 text-navy uppercase tracking-wider text-sm font-semibold hover:text-gold transition-colors mt-4">
                  <span>Read our story</span>
                  <span>&rarr;</span>
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 h-[400px] md:h-[500px] w-full relative overflow-hidden rounded-xl shadow-2xl"
            >
              <Image
                src={shopInteriorImage}
                alt="Tailor shop interior"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 px-4 bg-white border-y border-gray-100 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-navy">Expert Services</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">From bridal gown alterations to professional dry cleaning — all under one roof.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {['Custom Suits & Alterations', 'Dry Cleaning', 'Wedding Dresses'].map((service, index) => (
              <motion.div 
                variants={fadeUp}
                key={index} 
                className="bg-background shadow-md border border-gray-100 flex flex-col group hover:-translate-y-2 transition-transform duration-500 overflow-hidden"
              >
                <div className="h-48 w-full shrink-0 overflow-hidden relative">
                  <Image
                    src={servicePreviewImages[index]}
                    alt={`${service} preview`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 text-center flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-navy mb-4 group-hover:text-gold transition-colors">{service}</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                      {index === 1
                        ? "Professional garment care — suits, dresses, leatherwear, and carpet & upholstery stain treatment."
                        : "Expert craftsmanship with precision fittings and premium fabrics, guided by Eduardo and his team."}
                    </p>
                  </div>
                  <Link href="/services" className="text-gold uppercase tracking-widest text-xs font-semibold hover:underline inline-block mt-auto">
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.6 }}
             className="text-center mt-16"
          >
            <Link href="/services" className="px-8 py-4 border border-navy text-navy uppercase tracking-wider text-sm font-semibold hover:bg-navy hover:text-white transition-all duration-300">
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-navy text-white relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4">Why Choose Us</h2>
            <div className="w-16 h-1 bg-white/20 mx-auto"></div>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {features.map((feature, idx) => (
              <motion.div variants={fadeUp} key={idx} className="flex flex-col items-center text-center group">
                <div className="mb-6 p-5 rounded-full bg-navy-light shadow-2xl border border-white/5 group-hover:scale-110 group-hover:border-gold/30 transition-all duration-500 relative">
                  <div className="absolute inset-0 rounded-full bg-gold/10 scale-0 group-hover:scale-100 transition-transform duration-500"></div>
                  <div className="relative z-10">{feature.icon}</div>
                </div>
                <h3 className="font-serif text-xl mb-3 text-white tracking-wide">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image Banner Break */}
      <section className="h-[40vh] w-full relative overflow-hidden">
         <div className="absolute inset-0">
           <Image
             src={bannerFabricImage}
             alt="Tailoring fabric and pattern banner"
             fill
             className="object-cover"
             priority
           />
         </div>
         <div className="absolute inset-0 bg-navy/40 flex items-center justify-center p-4">
            <h2 className="font-serif text-3xl md:text-5xl text-white text-center italic tracking-wide max-w-3xl drop-shadow-lg">
              "The finest clothing made is a person's own skin, but, of course, society demands something more than this."
            </h2>
         </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-background overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-navy">Client Stories</h2>
            <div className="flex justify-center mt-6">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Star className="text-gold fill-gold w-5 h-5 mx-1 drop-shadow-sm" />
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testi, idx) => (
              <motion.div variants={fadeUp} key={idx} className="bg-white p-10 shadow-lg border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 relative group">
                <div className="absolute top-0 left-0 w-1 h-0 bg-gold group-hover:h-full transition-all duration-500"></div>
                <p className="italic text-gray-600 mb-8 leading-relaxed text-lg relative z-10">"{testi.review}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-gold font-serif font-bold text-xl shadow-inner shrink-0">
                    Y
                  </div>
                  <div>
                    <span className="font-semibold text-navy text-sm uppercase tracking-wide">{testi.name}</span>
                    <p className="text-xs text-gold mt-0.5">via Yelp</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-24 px-4 bg-gold text-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Ready to perfect your look?</h2>
          <p className="mb-12 text-navy/80 text-lg md:text-xl font-medium">Visit us at 150 Allen St, New York. Open daily 9:00 AM – 6:00 PM.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+12124752454" 
              className="bg-navy text-white px-8 py-5 font-bold uppercase tracking-wide hover:bg-navy-light transition-colors rounded shadow-lg flex items-center justify-center space-x-3 w-full sm:w-auto"
            >
              <Phone size={22} />
              <span>Call Us Now</span>
            </motion.a>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link href="/contact" className="block w-full sm:w-auto bg-transparent border-2 border-navy text-navy px-8 py-5 font-bold uppercase tracking-wide hover:bg-navy hover:text-white transition-colors rounded">
                Get Directions
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
