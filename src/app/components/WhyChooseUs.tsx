import { motion } from 'motion/react';
import { Sparkles, Heart, Shield, Users2 } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Sparkles,
      title: 'Personalized Consultation',
      description: 'Every service begins with understanding your vision. We listen, advise, and create a customized plan just for you.',
    },
    {
      icon: Shield,
      title: 'Hygiene & Safety First',
      description: 'Your wellbeing is our priority. We maintain the highest standards of cleanliness and use only premium, trusted products.',
    },
    {
      icon: Users2,
      title: 'Certified Experts',
      description: 'Our team is trained by industry leaders and stays current with the latest techniques and trends in beauty.',
    },
    {
      icon: Heart,
      title: 'Relaxing Atmosphere',
      description: 'Step into a sanctuary designed for tranquility. Soft lighting, soothing music, and attentive care at every moment.',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-[#F5EDE4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl text-[#2C2C2C] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
          >
            The Signature Experience
          </h2>
          <p 
            className="text-lg text-[#6B6B6B] max-w-2xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            What makes us different? It's the care we put into every detail
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-white p-8 lg:p-10 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-[#D4A574]/10 rounded-full flex items-center justify-center mb-6">
                <reason.icon className="w-7 h-7 text-[#D4A574]" strokeWidth={1.5} />
              </div>
              <h3 
                className="text-2xl text-[#2C2C2C] mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
              >
                {reason.title}
              </h3>
              <p 
                className="text-[#6B6B6B] leading-relaxed"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
              >
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
