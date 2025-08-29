import React from 'react';
import Footer from './Footer';

const FormPage = ({ 
  formData, onInputChange, onNext, presets, showPresets, newPresetValues, 
  setNewPresetValues, addPreset, removePreset, selectPreset, togglePresets, isFormComplete,
  templateLoaded
}) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl shadow-2xl p-6 backdrop-blur-sm">
              <h2 className="text-4xl font-semibold text-white mb-6 flex items-center">
                <svg className="w-6 h-6 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Form Details
              </h2>

              {/* Template Status Section
              <div className="mb-6 p-4 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-700/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-blue-300 mb-1">Template Status</h3>
                    <p className="text-xs text-gray-400">Using template from: /public/templates/template.docx</p>
                  </div>
                  <div className="flex items-center">
                    {templateLoaded ? (
                      <div className="flex items-center text-green-400">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className="text-sm font-medium">Template Loaded</span>
                      </div>
                    ) : (
                      <div className="flex items-center text-red-400">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <span className="text-sm font-medium">Template Not Found</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Available placeholders: {"{"}{"}"}{"}name{"}{"}"}{"},"} {"{"}{"}"}{"}position{"}{"}"}{"},"} {"{"}{"}"}{"}instituteName{"}{"}"}{"},"} {"{"}{"}"}{"}address{"}{"}"}{"},"} {"{"}{"}"}{"}subject{"}{"}"}{"},"} {"{"}{"}"}{"}actApplicable{"}{"}"}{"},"} {"{"}{"}"}{"}scopeOfWork{"}{"}"}{"},"} {"{"}{"}"}{"}timeline{"}{"}"}{"},"} {"{"}{"}"}{"}currentDate{"}{"}"}{"}"}
                </div>
              </div>
               */}
              <div className="space-y-4">
                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">To (Name)</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={onInputChange}
                      className="w-full px-4 py-4 pr-10 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      placeholder="Enter full name"
                    />
                    <button
                      type="button"
                      onClick={() => togglePresets('to')}
                      className="absolute right-2 top-2 p-1 text-gray-400 hover:text-blue-400"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  </div>
                  {showPresets.to && (
                    <div className="mt-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={newPresetValues.to}
                          onChange={(e) => setNewPresetValues(prev => ({ ...prev, to: e.target.value }))}
                          placeholder="Add new preset"
                          className="flex-1 px-2 py-1 text-sm bg-gray-600 border border-gray-500 text-white rounded"
                        />
                        <button
                          type="button"
                          onClick={() => addPreset('to', newPresetValues.to)}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded hover:opacity-90"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {presets.to.map((preset, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-600 p-2 rounded border border-gray-500">
                            <button
                              type="button"
                              onClick={() => selectPreset('to', preset)}
                              className="flex-1 text-left text-sm text-white hover:text-blue-400"
                            >
                              {preset}
                            </button>
                            <button
                              type="button"
                              onClick={() => removePreset('to', index)}
                              className="text-red-400 hover:text-red-300 ml-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Title/Position</label>
                  <input 
                    type="text" 
                    name="position"
                    value={formData.position}
                    onChange={onInputChange}
                    className="w-full px-4 py-4 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    placeholder="Enter position or title"
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Institute Name</label>
                  <input 
                    type="text" 
                    name="instituteName"
                    value={formData.instituteName}
                    onChange={onInputChange}
                    className="w-full px-4 py-4 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    placeholder="Enter institute name"
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Address</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={onInputChange}
                    rows="3"
                    className="w-full px-4 py-4 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    placeholder="Enter complete address"
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Subject</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={onInputChange}
                      className="w-full px-3 py-2 pr-10 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      placeholder="Enter subject"
                    />
                    <button
                      type="button"
                      onClick={() => togglePresets('subject')}
                      className="absolute right-2 top-2 p-1 text-gray-400 hover:text-blue-400"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  </div>
                  {showPresets.subject && (
                    <div className="mt-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={newPresetValues.subject}
                          onChange={(e) => setNewPresetValues(prev => ({ ...prev, subject: e.target.value }))}
                          placeholder="Add new preset"
                          className="flex-1 px-2 py-1 text-sm bg-gray-600 border border-gray-500 text-white rounded"
                        />
                        <button
                          type="button"
                          onClick={() => addPreset('subject', newPresetValues.subject)}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded hover:opacity-90"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {presets.subject.map((preset, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-600 p-2 rounded border border-gray-500">
                            <button
                              type="button"
                              onClick={() => selectPreset('subject', preset)}
                              className="flex-1 text-left text-sm text-white hover:text-blue-400"
                            >
                              {preset}
                            </button>
                            <button
                              type="button"
                              onClick={() => removePreset('subject', index)}
                              className="text-red-400 hover:text-red-300 ml-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Act Applicable</label>
                  <input 
                    type="text" 
                    name="actApplicable"
                    value={formData.actApplicable}
                    onChange={onInputChange}
                    className="w-full px-4 py-4 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                    placeholder="Enter applicable act"
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Scope of Work</label>
                  <div className="relative">
                    <textarea 
                      name="scopeOfWork"
                      value={formData.scopeOfWork}
                      onChange={onInputChange}
                      rows="4"
                      className="w-full px-3 py-2 pr-10 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      placeholder="Enter detailed scope of work"
                    />
                    <button
                      type="button"
                      onClick={() => togglePresets('scopeOfWork')}
                      className="absolute right-2 top-2 p-1 text-gray-400 hover:text-blue-400"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  </div>
                  {showPresets.scopeOfWork && (
                    <div className="mt-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                      <div className="flex gap-2 mb-2">
                        <textarea
                          value={newPresetValues.scopeOfWork}
                          onChange={(e) => setNewPresetValues(prev => ({ ...prev, scopeOfWork: e.target.value }))}
                          placeholder="Add new preset"
                          rows="2"
                          className="flex-1 px-2 py-1 text-sm bg-gray-600 border border-gray-500 text-white rounded"
                        />
                        <button
                          type="button"
                          onClick={() => addPreset('scopeOfWork', newPresetValues.scopeOfWork)}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded hover:opacity-90 self-start"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {presets.scopeOfWork.map((preset, index) => (
                          <div key={index} className="flex items-start justify-between bg-gray-600 p-2 rounded border border-gray-500">
                            <button
                              type="button"
                              onClick={() => selectPreset('scopeOfWork', preset)}
                              className="flex-1 text-left text-sm text-white hover:text-blue-400 whitespace-pre-wrap"
                            >
                              {preset}
                            </button>
                            <button
                              type="button"
                              onClick={() => removePreset('scopeOfWork', index)}
                              className="text-red-400 hover:text-red-300 ml-2 flex-shrink-0"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-200 mb-2 capitalize">Timeline</label>
                  <div className="relative">
                    <textarea 
                      name="timeline"
                      value={formData.timeline}
                      onChange={onInputChange}
                      rows="3"
                      className="w-full px-3 py-2 pr-10 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      placeholder="Enter project timeline"
                    />
                    <button
                      type="button"
                      onClick={() => togglePresets('timeline')}
                      className="absolute right-2 top-2 p-1 text-gray-400 hover:text-blue-400"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                      </svg>
                    </button>
                  </div>
                  {showPresets.timeline && (
                    <div className="mt-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                      <div className="flex gap-2 mb-2">
                        <textarea
                          value={newPresetValues.timeline}
                          onChange={(e) => setNewPresetValues(prev => ({ ...prev, timeline: e.target.value }))}
                          placeholder="Add new preset"
                          rows="2"
                          className="flex-1 px-2 py-1 text-sm bg-gray-600 border border-gray-500 text-white rounded"
                        />
                        <button
                          type="button"
                          onClick={() => addPreset('timeline', newPresetValues.timeline)}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded hover:opacity-90 self-start"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-1 max-h-32 overflow-y-auto">
                        {presets.timeline.map((preset, index) => (
                          <div key={index} className="flex items-start justify-between bg-gray-600 p-2 rounded border border-gray-500">
                            <button
                              type="button"
                              onClick={() => selectPreset('timeline', preset)}
                              className="flex-1 text-left text-sm text-white hover:text-blue-400 whitespace-pre-wrap"
                            >
                              {preset}
                            </button>
                            <button
                              type="button"
                              onClick={() => removePreset('timeline', index)}
                              className="text-red-400 hover:text-red-300 ml-2 flex-shrink-0"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6">
                <button 
  onClick={onNext}
  disabled={!isFormComplete()}
  className={`w-full font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center ${
    isFormComplete()
      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 text-white' 
      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
  }`}
>
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
  </svg>
  Continue
</button>

              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FormPage;