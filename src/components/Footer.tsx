import Link from "next/link";
import { Phone, MapPin, Clock, Star } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-12 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl tracking-wide text-gold">ALLEN TAILORING<br/><span className="text-base font-normal tracking-widest">& CLEANERS</span></h3>
            <p className="text-gray-300 text-sm">
              Expert tailoring, alterations, and professional dry cleaning.
              Serving New York City with craftsmanship since day one.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="font-bold text-gray-300 hover:text-gold transition-colors">
                IG
              </a>
              <a href="https://www.yelp.com/biz/allen-tailoring-and-cleaners-new-york" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gold transition-colors flex items-center space-x-1">
                <Star size={20} fill="currentColor" />
                <span className="text-xs">3.1 on Yelp</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-4 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Custom Suits</li>
              <li className="text-gray-300 text-sm">Alterations & Mending</li>
              <li className="text-gray-300 text-sm">Wedding Dresses</li>
              <li className="text-gray-300 text-sm">Dress Tailoring</li>
              <li className="text-gray-300 text-sm">Dry Cleaning</li>
              <li className="text-gray-300 text-sm">Leatherwear</li>
              <li className="text-gray-300 text-sm">Uniforms</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-gold mb-4 uppercase tracking-widest">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-300 text-sm">
                <MapPin size={18} className="text-gold flex-shrink-0 mt-0.5" />
                <span>150 Allen St<br/>New York, NY 10002<br/>United States</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300 text-sm">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a href="tel:+12124752454" className="hover:text-white transition-colors">+1 212-475-2454</a>
              </li>
              <li className="flex items-start space-x-3 text-gray-300 text-sm">
                <Clock size={18} className="text-gold flex-shrink-0 mt-0.5" />
                <span>Open Daily<br/>9:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Allen Tailoring & Cleaners. All rights reserved.</p>
          <p className="mt-2 md:mt-0 opacity-70">
            Website by <span className="text-gold">Slate Studio</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
