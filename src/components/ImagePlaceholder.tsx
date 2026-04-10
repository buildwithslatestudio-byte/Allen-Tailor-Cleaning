"use client";
import React from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";
import clsx from "clsx";

export default function ImagePlaceholder({ 
  className, text, delay = 0 
}: { 
  className?: string, text?: string, delay?: number 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className={clsx(
        "bg-gray-150 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center overflow-hidden relative group text-gray-400 hover:text-gold hover:border-gold transition-colors duration-300",
        className
      )}
    >
      <div className="absolute inset-0 bg-navy opacity-0 group-hover:opacity-5 transition-opacity duration-300 z-0"></div>
      <ImageIcon size={48} className="mb-2 z-10 transition-transform duration-300 group-hover:-translate-y-1" />
      <span className="font-serif italic text-sm z-10">{text || "Insert Image Here"}</span>
      
      {/* Helper text only visible on hover */}
      <span className="absolute bottom-4 text-xs tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 translate-y-2 group-hover:translate-y-0">
        Replace via Next/Image
      </span>
    </motion.div>
  );
}
