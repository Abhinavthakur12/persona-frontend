import React from 'react';
import { motion } from 'framer-motion';
import { FaYoutube, FaLinkedin, FaGlobe } from 'react-icons/fa';
import { SiChai } from 'react-icons/si';

const Sidebar = ({ onClose }) => {
  const stats = [
    { label: 'YouTube (English)', value: '1.03M', icon: FaYoutube, color: 'text-red-600' },
    { label: 'Chai aur Code', value: '844K', icon: SiChai, color: 'text-chai' },
    { label: 'LinkedIn', value: '473K', icon: FaLinkedin, color: 'text-blue-600' },
    { label: 'Countries Visited', value: '45+', icon: FaGlobe, color: 'text-green-600' },
  ];

  const cohorts = [
    'Web Development',
    'GenAI with Python',
    'Data Science',
    'JavaScript Advanced'
  ];

  return (
    <div className="h-full w-full bg-white border-r border-slate-200 shadow-lg flex flex-col">
      {/* Header - removed sticky and fixed positioning */}
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-gradient-to-r from-chai/10 to-code/10">
        <h2 className="font-bold text-lg text-slate-800 flex items-center">
          <span className="w-2 h-2 bg-chai rounded-full mr-2"></span>
          About Hitesh
        </h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-slate-200 rounded-lg transition-colors md:hidden"
        >
          <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content - made it scrollable */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile */}
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center space-x-3 mb-3">
            <img 
              src="https://yt3.googleusercontent.com/6tLBV-DRVemxhmanuezR5HkHshX2g7Y46Rq8cysyO1V-nd2SaQ2Fi8cdgVM-n6v_8XZ5BEimxXI=s160-c-k-c0x00ffffff-no-rj" 
              alt="Hitesh Choudhary"
              className="w-16 h-16 rounded-full border-3 border-chai flex-shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-bold text-slate-800 truncate">Hitesh Choudhary</h3>
              <p className="text-sm text-slate-600 truncate">Tech Educator · Founder</p>
              <p className="text-xs text-slate-500 truncate">chaicode.com</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Making tech simple! Teaching HTML, CSS, JavaScript, MERN, and more in Hinglish.
          </p>
        </div>

        {/* Stats */}
        <div className="p-4 border-b border-slate-200">
          <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-3">Statistics</h4>
          <div className="space-y-3">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-2 min-w-0">
                  <stat.icon className={`w-4 h-4 ${stat.color} flex-shrink-0`} />
                  <span className="text-sm text-slate-600 truncate">{stat.label}</span>
                </div>
                <span className="font-semibold text-slate-800 flex-shrink-0 ml-2">{stat.value}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cohorts */}
        <div className="p-4 border-b border-slate-200">
          <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-3">Active Cohorts</h4>
          <div className="space-y-2">
            {cohorts.map((cohort, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-chai rounded-full flex-shrink-0"></span>
                <span className="text-sm text-slate-600 truncate">{cohort}</span>
              </div>
            ))}
          </div>
          <a 
            href="https://chaicode.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm text-chai hover:text-chai/80 font-medium"
          >
            Join a cohort →
          </a>
        </div>

        {/* Social Links */}
        <div className="p-4">
          <h4 className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-3">Connect</h4>
          <div className="flex space-x-3">
            <a href="https://youtube.com/@hiteshchoudhary" target="_blank" rel="noopener noreferrer" 
               className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
              <FaYoutube className="w-5 h-5" />
            </a>
            <a href="https://youtube.com/@chaiaurcode" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-amber-50 text-chai rounded-lg hover:bg-amber-100 transition-colors">
              <SiChai className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/hiteshchoudhary" target="_blank" rel="noopener noreferrer"
               className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;