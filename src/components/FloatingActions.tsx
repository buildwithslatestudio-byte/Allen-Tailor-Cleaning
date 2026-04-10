"use client";
import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/12124752454"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center cursor-pointer"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>

      {/* Sticky Call Button (Mobile) */}
      <motion.a
        href="tel:+12124752454"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="md:hidden bg-gold text-navy p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center cursor-pointer"
        aria-label="Call Now"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
