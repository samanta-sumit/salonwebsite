import { Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 
              className="text-3xl mb-4 text-[#D4A574]"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
            >
              Elegance
            </h3>
            <p 
              className="text-white/70 leading-relaxed"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: '0.9375rem' }}
            >
              Your sanctuary of beauty and wellness. Where every visit is a celebration of you.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="text-lg mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
            >
              Quick Links
            </h4>
            <ul 
              className="space-y-2"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
            >
              <li>
                <a href="#services" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 
              className="text-lg mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
            >
              Opening Hours
            </h4>
            <p 
              className="text-white/70 mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: '0.9375rem' }}
            >
              Monday - Friday: 9:00 AM - 7:00 PM
              <br />
              Saturday: 10:00 AM - 6:00 PM
              <br />
              Sunday: Closed
            </p>
            
            <div className="flex gap-4 mt-6">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4A574] transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4A574] transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4A574] transition-colors"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>

        <div 
          className="pt-8 border-t border-white/10 text-center text-white/60 text-sm"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
        >
          <p>© 2026 Elegance Salon. All rights reserved. Crafted with care for beauty enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
}
