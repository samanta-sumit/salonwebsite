import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sophia Martinez',
      service: 'Bridal Package',
      text: 'I felt like an absolute princess on my wedding day. The team understood exactly what I wanted and made it happen beautifully. Everyone kept asking who did my hair and makeup!',
      rating: 5,
    },
    {
      name: 'Amara Johnson',
      service: 'Hair Transformation',
      text: 'After years of the same style, I finally took the leap. My stylist was so patient and listened to all my concerns. I left feeling like a completely new person—confident and radiant.',
      rating: 5,
    },
    {
      name: 'Isabella Chen',
      service: 'Skincare Treatment',
      text: 'The facial treatment was pure heaven. My skin hasn\'t looked this good in years, and the whole experience was so relaxing. This is my monthly ritual now, and I wouldn\'t miss it.',
      rating: 5,
    },
    {
      name: 'Priya Kapoor',
      service: 'Makeup Session',
      text: 'I never knew how to do my makeup properly until I had a session here. They taught me techniques that work for my features, and now I feel so much more put-together every day.',
      rating: 5,
    },
    {
      name: 'Emma Laurent',
      service: 'Nail Art',
      text: 'The attention to detail is incredible. My nails always last for weeks without chipping, and the designs are absolutely stunning. I get compliments everywhere I go!',
      rating: 5,
    },
    {
      name: 'Maya Okonkwo',
      service: 'Full Salon Day',
      text: 'I treated myself to a full day at the salon for my birthday, and it was the best decision. From start to finish, I felt pampered, listened to, and cared for. Worth every penny.',
      rating: 5,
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
            What Our Clients Say
          </h2>
          <p 
            className="text-lg text-[#6B6B6B] max-w-2xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            Real experiences from real women who trust us with their beauty journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-sm shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4A574] text-[#D4A574]" />
                ))}
              </div>
              <p 
                className="text-[#6B6B6B] leading-relaxed mb-6"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: '0.9375rem' }}
              >
                "{testimonial.text}"
              </p>
              <div>
                <p 
                  className="text-[#2C2C2C] mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: '1.125rem' }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-[#D4A574] text-sm"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
                >
                  {testimonial.service}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
