import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';

export function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1759134248487-e8baaf31e33e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBzYWxvbiUyMHRyYW5zZm9ybWF0aW9uJTIwaGFpcnN0eWxlfGVufDF8fHx8MTc3NTU5MDI1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Hair Transformation',
    },
    {
      url: 'https://images.unsplash.com/photo-1527632911563-ee5b6d53465b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwYmVhdXR5JTIwcHJvZHVjdHMlMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzc1NTkwMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Premium Beauty Products',
    },
    {
      url: 'https://images.unsplash.com/photo-1730148138836-f7c562610be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWxvbiUyMHdvbWFuJTIwaGFpciUyMHN0eWxpbmd8ZW58MXx8fHwxNzc1NTkwMjU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Professional Hair Styling',
    },
    {
      url: 'https://images.unsplash.com/photo-1653130029149-9109b115ab9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWtldXAlMjBhcnRpc3QlMjBiZWF1dHl8ZW58MXx8fHwxNzc1NTEzNDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Makeup Artistry',
    },
    {
      url: 'https://images.unsplash.com/photo-1648671094996-62ef2a6a1cf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkYWwlMjBtYWtldXAlMjB3ZWRkaW5nJTIwYmVhdXR5fGVufDF8fHx8MTc3NTU1NzcyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Bridal Beauty',
    },
    {
      url: 'https://images.unsplash.com/photo-1673985402265-46c4d2e53982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1hbmljdXJlJTIwbmFpbCUyMGFydHxlbnwxfHx8fDE3NzU1OTAyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Nail Art Excellence',
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-white">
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
            Our Gallery
          </h2>
          <p 
            className="text-lg text-[#6B6B6B] max-w-2xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            A glimpse into the artistry and transformations we create every day
          </p>
        </motion.div>

        <Masonry columnsCount={3} gutter="1.5rem">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="overflow-hidden rounded-sm cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}
