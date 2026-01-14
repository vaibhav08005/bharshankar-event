import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const reviews: Testimonial[] = [
  {
    id: 1,
    name: "Amit Deshmukh",
    role: "Wedding Client",
    content: "Absolutely the best in Nanded! They managed my sister's wedding within budget and the decoration was royal. The team is very punctual.",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patil",
    role: "Birthday Party",
    content: "Bharshankar Events made my daughter's first birthday magical. The theme execution was perfect. Highly recommended for their 'sulabh v anandmay' service.",
    rating: 5
  },
  {
    id: 3,
    name: "Rahul Sharma",
    role: "Corporate Event",
    content: "Professional, timely, and great value for money. The flower decorations were fresh and beautiful. 5 stars well deserved!",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-rose-50 to-orange-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Client Love</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex text-amber-400">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={20} />)}
            </div>
            <span className="font-bold text-gray-700">5.0/5 Average Rating</span>
          </div>
          <p className="text-gray-600">Trusted by 214+ Happy Families on Justdial & Google</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 text-rose-100 w-12 h-12" />
              <div className="flex text-amber-400 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} fill="currentColor" size={16} />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-400 to-orange-400 flex items-center justify-center text-white font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <span className="text-xs text-rose-500 font-medium uppercase">{review.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
