import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Music, Utensils, Flower2, Mic2, Star } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'decor',
    title: 'Flower & Wedding Decoration',
    description: 'Specialized flower decorations for weddings and functions. Breathtaking floral arrangements, stage setups, and thematic designs.',
    icon: Flower2,
    price: 'Starts ₹40,000/hr (Floral)',
    image: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?q=80&w=1170&auto=format&fit=crop'
  },
  {
    id: 'photo',
    title: 'Photography & Cinema',
    description: 'Capturing moments that last forever. Cinematic wedding films, pre-wedding shoots, and candid photography.',
    icon: Camera,
    price: 'Approx ₹40,000/day',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'planning',
    title: 'Full Event Planning',
    description: 'End-to-end management for weddings, corporate events, and parties. We handle the stress, you enjoy the moment.',
    icon: Star,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 'catering',
    title: 'Catering Services',
    description: 'Delicious culinary experiences tailored to your taste. Traditional Maharashtrian to global cuisines.',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'sound',
    title: 'Sound & Entertainment',
    description: 'Professional DJ, sound systems, and live entertainment to keep your guests grooving.',
    icon: Music,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'anchor',
    title: 'Anchoring & Hosting',
    description: 'Engaging hosts to manage the flow of your event and keep the audience entertained.',
    icon: Mic2,
    image: 'https://images.unsplash.com/photo-1571929711205-14aae07834ef?q=80&w=1741&auto=format&fit=crop'
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-serif mb-4"
          >
            Our <span className="text-rose-600">Premium Services</span>
          </motion.h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions for weddings, parties, and corporate events.
            Designed to be "Sulabh v Anandmay" (Easy & Joyful).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center mb-4 text-white shadow-lg">
                    <service.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {service.description}
                  </p>
                  {service.price && (
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-rose-200 border border-white/20">
                      {service.price}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
