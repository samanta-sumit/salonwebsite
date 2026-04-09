import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1730148138836-f7c562610be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWxvbiUyMHdvbWFuJTIwaGFpciUyMHN0eWxpbmd8ZW58MXx8fHwxNzc1NTkwMjU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury Salon Experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-[#FAF8F5]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            Elevate Your Beauty
            <br />
            <span style={{ fontWeight: 300, fontStyle: 'italic' }}>Experience</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            Where artistry meets elegance. Discover personalized beauty services crafted to enhance your natural radiance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#D4A574] text-white rounded-sm flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, letterSpacing: '0.5px' }}
            >
              <Calendar size={20} />
              Book Your Appointment
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/95 text-[#2C2C2C] rounded-sm transition-all shadow-lg hover:shadow-xl backdrop-blur-sm"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, letterSpacing: '0.5px' }}
            >
              Explore Services
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/70 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
