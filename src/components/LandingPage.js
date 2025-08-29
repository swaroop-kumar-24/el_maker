import React from 'react';
import Footer from './Footer';

const LandingPage = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-10 py-8 flex items-center justify-between text-white">
          <h1 className="text-2xl font-bold tracking-wide">Engagement Letter Generator</h1>
          <nav className="space-x-7 text-lg">
            <a href="#features" className="hover:underline">Features</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#start" onClick={onStart} className="hover:underline">Get Started</a>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-12 py-12 flex-1">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-white mb-8">
            ENGAGEMENT LETTER
            <span className="block text-4xl text-blue-400 mt-4">Generator</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Create professional letters of engagement quickly and efficiently with our intuitive form-based generator. Customize templates, save presets, and generate documents in seconds.
          </p>
          
          <div className="mb-16">
            <button 
              onClick={onStart}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg transition-all duration-200 flex items-center mx-auto hover:scale-105"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
              Start Generating Now
            </button>
          </div>
          
          <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                title: "Smart Templates",
                description: "Pre-built professional templates that you can customize to match your organization's needs and branding.",
                color: "bg-gradient-to-br from-blue-900 to-blue-800 text-blue-400"
              },
              {
                icon: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
                title: "Save Presets",
                description: "Store frequently used information like names, subjects, and work scopes for quick access and consistent documentation.",
                color: "bg-gradient-to-br from-green-900 to-green-800 text-green-400"
              },
              {
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                title: "Instant Generation",
                description: "Generate professional documents instantly with real-time preview and immediate download capabilities.",
                color: "bg-gradient-to-br from-purple-900 to-purple-800 text-purple-400"
              },
              {
                icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
                title: "Custom Editor",
                description: "Full template customization with placeholder support, allowing you to create documents that fit your exact requirements.",
                color: "bg-gradient-to-br from-orange-900 to-orange-800 text-orange-400"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl shadow-2xl p-6 hover:shadow-blue-500/10 hover:border-gray-600 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon}></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
          
          <div id="about" className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-10 text-white shadow-2xl shadow-blue-500/20">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Create Your Letter?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Start generating professional letters of engagement in just a few clicks
            </p>
            <button 
              onClick={onStart}
              className="bg-gray-800 border border-gray-700 text-blue-400 font-bold py-4 px-8 rounded-xl text-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 flex items-center mx-auto hover:scale-105 hover:bg-gray-700"
            >
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
              Start Generating
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LandingPage;
