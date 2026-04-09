import { motion } from 'motion/react';

export function About() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-block px-4 py-1 bg-[#F5EDE4] text-[#D4A574] rounded-full mb-6"
                 style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500, fontSize: '0.875rem', letterSpacing: '1px' }}
            >
              OUR STORY
            </div>
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl text-[#2C2C2C] mb-6 leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
            >
              Where Passion Meets
              <br />
              <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Perfection</span>
            </h2>
            <div className="space-y-5 text-[#6B6B6B] leading-relaxed"
                 style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: '1.0625rem' }}
            >
              <p>
                For over a decade, we've been dedicated to one simple philosophy: every woman deserves to feel absolutely beautiful. It's not just about the services we offer—it's about the experience we create, the confidence we inspire, and the relationships we build.
              </p>
              <p>
                Our team of certified beauty experts brings together years of international training, artistic vision, and genuine care for each client who walks through our doors. We believe beauty is personal, which is why we take the time to understand your unique style, lifestyle, and goals.
              </p>
              <p>
                From the moment you arrive, you'll feel the difference. Warm hospitality, meticulous attention to detail, and a serene atmosphere designed to help you unwind and embrace a moment of self-care you truly deserve.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1774029787812-6758a99eca67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwc2Fsb24lMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzU1OTAyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Elegant Salon Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#D4A574]/20 rounded-sm -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
