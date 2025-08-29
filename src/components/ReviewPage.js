import React from 'react';
import Footer from './Footer';

const ReviewPage = ({ formData, onBack, onConfirm }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-white mb-2">
            Review Your Details
          </h1>
          <p className="text-center text-gray-300 mb-8">
            Please review all the information you've entered
          </p>
          
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl shadow-2xl p-8 backdrop-blur-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                  <p className="text-lg text-white">{formData.name}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Title/Position</label>
                  <p className="text-lg text-white">{formData.position}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Institute Name</label>
                  <p className="text-lg text-white">{formData.instituteName}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                  <p className="text-lg text-white">{formData.subject}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Act Applicable</label>
                  <p className="text-lg text-white">{formData.actApplicable}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
                  <p className="text-lg text-white whitespace-pre-line">{formData.address}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Scope of Work</label>
                  <p className="text-lg text-white whitespace-pre-line">{formData.scopeOfWork}</p>
                </div>
                
                <div className="border-b border-gray-600 pb-3">
                  <label className="block text-sm font-medium text-gray-300 mb-1">Timeline</label>
                  <p className="text-lg text-white whitespace-pre-line">{formData.timeline}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex gap-4 justify-center">
              <button 
                onClick={onBack}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
                Back to Edit
              </button>
              <button 
                onClick={onConfirm}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3"></path>
                </svg>
                Confirm & Download
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ReviewPage;