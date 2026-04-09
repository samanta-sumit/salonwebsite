import { motion } from 'motion/react';
import { Award, Shield, Users } from 'lucide-react';

export function TrustStrip() {
  const highlights = [
    { icon: Award, text: 'Premium Products Used' },
    { icon: Shield, text: 'Certified Experts' },
    { icon: Users, text: '1000+ Happy Clients' },
  ];

  return (
    <section className="py-12 bg-white border-y border-[#E5D5C3]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <item.icon className="w-8 h-8 text-[#D4A574]" strokeWidth={1.5} />
              <p 
                className="text-[#2C2C2C] tracking-wide"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
              >
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
