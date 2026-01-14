import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-serif font-bold mb-2">Riya Event Management</h2>
            <p className="text-zinc-500 text-sm">Making events seamless & memorable since 2015.</p>
          </div>

          <div className="flex gap-6">
            <a 
              href="https://www.facebook.com/p/Riya-Event-Management-100054577565246" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <Facebook size={20} />
            </a>
            <a 
              href="https://www.instagram.com/riya_event_mangement/" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://www.youtube.com/@RiyaEventManagement" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <Youtube size={20} />
            </a>
          </div>

          <div className="text-center md:text-right text-zinc-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Riya Events. All rights reserved.</p>
            <p>Nanded, Maharashtra.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
