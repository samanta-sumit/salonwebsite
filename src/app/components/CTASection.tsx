import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#D4A574] to-[#C99563] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            Because You Deserve to Feel
            <br />
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Beautiful Every Day</span>
          </h2>
          <p 
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            Take the first step toward your most confident self. Book your appointment today and experience the difference.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-[#D4A574] rounded-sm flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
              style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: '0.5px' }}
            >
              <Calendar size={20} />
              Book Your Appointment Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
