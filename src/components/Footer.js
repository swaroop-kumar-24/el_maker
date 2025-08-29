import React from 'react';

const Footer = () => (
  <footer className="bg-gradient-to-r from-gray-800 to-gray-900 border-t border-gray-700 text-white py-12 mt-auto w-full">
    <div className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Letter of Engagement Generator</h2>
        <div className="mb-4 text-base text-gray-300">Professional Document Generation Made Simple</div>
        <div className="text-sm flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-gray-400">
          <span>© {new Date().getFullYear()} Letter of Engagement Generator. All rights reserved.</span>
          <span className="hidden md:inline text-gray-600">|</span>
          <a href="#contact" className="text-blue-400 hover:text-cyan-400 transition-colors duration-200">Contact Us</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;