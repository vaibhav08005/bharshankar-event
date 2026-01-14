import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell 
} from 'recharts';
import { Award, Clock, Users, Heart } from 'lucide-react';

const data = [
  { name: 'Weddings', value: 450 },
  { name: 'Corporate', value: 120 },
  { name: 'Parties', value: 300 },
  { name: 'Decor', value: 550 },
];

const COLORS = ['#e11d48', '#f59e0b', '#10b981', '#6366f1'];

const AboutStats: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-rose-500 font-bold uppercase tracking-wider mb-2">About Riya Events</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
              Turning Ideas into <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">
                Reality Since 2015
              </span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Based in Nanded, Maharashtra, Riya Event Management is your trusted partner for creating seamless, joyful ("Sulabh v Anandmay"), and memorable experiences. 
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over 11 years of experience, we specialize in everything from intimate weddings to grand corporate galas. Our 24/7 availability and client-first approach have earned us a 4.7-star rating and the trust of hundreds of families.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md text-rose-500">
                  <Award size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Excellence</h5>
                  <p className="text-sm text-gray-500">Award-winning service quality</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md text-amber-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">24/7 Support</h5>
                  <p className="text-sm text-gray-500">Always available for you</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md text-emerald-500">
                  <Users size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Expert Team</h5>
                  <p className="text-sm text-gray-500">Professional planners</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-md text-indigo-500">
                  <Heart size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">Budget Friendly</h5>
                  <p className="text-sm text-gray-500">Best value for money</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Chart / Stats Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Event Portfolio</h3>
            <p className="text-gray-500 mb-8">A snapshot of happiness delivered across categories.</p>
            
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280', fontSize: 12 }} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f9fafb' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={1500}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-gray-500 border-t pt-4">
              <span>Total Events: 1400+</span>
              <span>Satisfaction: 4.7/5 ⭐</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutStats;
