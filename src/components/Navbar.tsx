"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import clsx from "clsx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed w-full bg-background/90 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="font-serif text-2xl font-bold text-navy tracking-wide">
              ALLEN <span className="text-gold">TAILORING</span> <span className="text-navy text-lg font-normal">&amp; CLEANERS</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-foreground hover:text-gold transition-colors text-sm uppercase tracking-widest font-medium"
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="tel:+12124752454"
              className="flex items-center space-x-2 bg-navy text-white px-5 py-2 hover:bg-navy-light transition-colors"
            >
              <Phone size={16} />
              <span className="text-sm font-semibold tracking-wider">BOOK NOW</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "md:hidden absolute w-full bg-background border-b border-gray-200 transition-all duration-300 ease-in-out",
          isOpen ? "max-h-64 opacity-100 py-4" : "max-h-0 opacity-0 overflow-hidden"
        )}
      >
        <div className="flex flex-col px-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-foreground hover:text-gold text-lg tracking-wide uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
