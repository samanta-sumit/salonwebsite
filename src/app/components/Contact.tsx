import { motion } from 'motion/react';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (frontend only)
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We\'ll get back to you shortly.');
    setFormData({ name: '', phone: '', message: '' });
  };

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
            Get in Touch
          </h2>
          <p 
            className="text-lg text-[#6B6B6B] max-w-2xl mx-auto"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            We'd love to hear from you. Reach out and let's start your beauty journey together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 
                className="text-2xl text-[#2C2C2C] mb-6"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
              >
                Contact Information
              </h3>
              
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EDE4] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-[#D4A574]" />
                  </div>
                  <div>
                    <p 
                      className="text-[#2C2C2C] mb-1"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                    >
                      Phone
                    </p>
                    <p 
                      className="text-[#6B6B6B]"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
                    >
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EDE4] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#D4A574]" />
                  </div>
                  <div>
                    <p 
                      className="text-[#2C2C2C] mb-1"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                    >
                      Email
                    </p>
                    <p 
                      className="text-[#6B6B6B]"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
                    >
                      hello@luxurysalon.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F5EDE4] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#D4A574]" />
                  </div>
                  <div>
                    <p 
                      className="text-[#2C2C2C] mb-1"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                    >
                      Location
                    </p>
                    <p 
                      className="text-[#6B6B6B]"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
                    >
                      123 Elegance Avenue, Suite 200
                      <br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <motion.a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-sm shadow-md hover:shadow-lg transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-[#2C2C2C] mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-[#E5D5C3] rounded-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label 
                  htmlFor="phone" 
                  className="block text-[#2C2C2C] mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-[#E5D5C3] rounded-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className="block text-[#2C2C2C] mb-2"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                >
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border border-[#E5D5C3] rounded-sm focus:outline-none focus:border-[#D4A574] transition-colors resize-none"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  placeholder="Tell us about your beauty needs..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 bg-[#D4A574] text-white rounded-sm shadow-md hover:shadow-lg transition-all"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, letterSpacing: '0.5px' }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
