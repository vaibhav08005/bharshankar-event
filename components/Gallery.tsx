import React from 'react';
import { motion } from 'framer-motion';

const images = [
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1736155983520-a0f7d5949d39?q=80&w=1169&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1556125574-d7f27ec36a06?q=80&w=1170&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541445976433-f466f228a409?q=80&w=1170&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1530023367847-a683933f4172?q=80&w=1974&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop',
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">
              Captured <span className="text-rose-500">Moments</span>
            </h2>
            <p className="text-zinc-400 max-w-lg">
              A glimpse into the magical worlds we've created in Nanded and beyond. From floral masterpieces to candid smiles.
            </p>
          </div>
          <div className="hidden md:block">
            <a 
              href="https://www.instagram.com/riya_event_mangement/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-rose-400 hover:text-rose-300 underline underline-offset-4 transition-colors"
            >
              See more on Instagram
            </a>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="break-inside-avoid relative group overflow-hidden rounded-xl"
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif italic text-xl">View Details</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="md:hidden mt-8 text-center">
             <a 
              href="https://www.instagram.com/riya_event_mangement/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-rose-400 font-medium"
            >
              See more on Instagram
            </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
