import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gray-900">
              Let's Plan Your <br/>
              <span className="text-rose-600">Dream Event</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Reach out to us 24/7. Whether it's a grand wedding or an intimate birthday party, Riya Event Management is here to serve you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Visit Us</h4>
                  <p className="text-gray-600">Opposite Bhagya Nagar Police Station,</p>
                  <p className="text-gray-600">Taroda Road, Nanded-431605,</p>
                  <p className="text-gray-600">Maharashtra, India.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Call Us</h4>
                  <p className="text-gray-600 flex flex-col gap-1">
                    <a href="tel:+918888330747" className="hover:text-rose-600 transition-colors">+91 8888330747 (General)</a>
                    <a href="tel:+919376717777" className="hover:text-rose-600 transition-colors">+91 9376717777 (Bookings)</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">Working Hours</h4>
                  <p className="text-gray-600">Open 24 Hours</p>
                  <p className="text-green-600 font-medium text-sm">Available for urgent inquiries</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div id="inquiry-form" className="bg-gray-50 rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Send Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                    placeholder="+91 9999999999"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-gray-700">Service Interested In</label>
                <select 
                  id="service" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option>Wedding Decoration</option>
                  <option>Photography/Videography</option>
                  <option>Corporate Event</option>
                  <option>Birthday Party</option>
                  <option>Catering</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your event date and requirements..."
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Get Quote
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;