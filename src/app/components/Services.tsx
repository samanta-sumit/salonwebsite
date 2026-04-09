import { motion } from 'motion/react';

export function Services() {
  const services = [
    {
      title: 'Hair Styling',
      description: 'From precision cuts to vibrant color transformations, our stylists create looks that turn heads and boost confidence.',
      image: 'https://images.unsplash.com/photo-1554519934-e32b1629d9ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwY29sb3Jpc3QlMjBiYWxheWFnZSUyMHNhbG9ufGVufDF8fHx8MTc3NTU5MDI1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Skin Care',
      description: 'Indulge in luxurious facials and treatments designed to rejuvenate, nourish, and reveal your natural glow.',
      image: 'https://images.unsplash.com/photo-1622336889416-8d790ad807d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHNraW5jYXJlJTIwdHJlYXRtZW50fGVufDF8fHx8MTc3NTU5MDI1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Makeup Artistry',
      description: 'Whether it\'s your everyday elegance or a special occasion, we enhance your features with flawless, long-lasting makeup.',
      image: 'https://images.unsplash.com/photo-1653130029149-9109b115ab9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWtldXAlMjBhcnRpc3QlMjBiZWF1dHl8ZW58MXx8fHwxNzc1NTEzNDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Bridal Services',
      description: 'Your wedding day deserves perfection. We create timeless bridal looks that make you feel radiant and camera-ready.',
      image: 'https://images.unsplash.com/photo-1648671094996-62ef2a6a1cf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkYWwlMjBtYWtldXAlMjB3ZWRkaW5nJTIwYmVhdXR5fGVufDF8fHx8MTc3NTU1NzcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Nail Art',
      description: 'Sophisticated manicures and artistic nail designs that add the perfect finishing touch to your polished look.',
      image: 'https://images.unsplash.com/photo-1673985402265-46c4d2e53982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1hbmljdXJlJTIwbmFpbCUyMGFydHxlbnwxfHx8fDE3NzU1OTAyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
      title: 'Spa Treatments',
      description: 'Escape into relaxation with our signature spa treatments that soothe your body and refresh your spirit.',
      image: 'https://images.unsplash.com/photo-1740297165018-1431d45d8f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBmYWNpYWwlMjBza2luY2FyZSUyMHJlbGF4aW5nfGVufDF8fHx8MTc3NTU5MDI1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-[#FAF8F5]">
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
            Our Services
          </h2>
          <p 
            className="text-lg text-[#6B6B6B] max-w-2xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            Curated experiences designed to bring out your most beautiful self
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-sm mb-5 aspect-[3/4]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 
                className="text-2xl text-[#2C2C2C] mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
              >
                {service.title}
              </h3>
              <p 
                className="text-[#6B6B6B] leading-relaxed"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
              >
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
