import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import FormPage from './components/FormPage';
import ReviewPage from './components/ReviewPage';
import Docxtemplater from 'docxtemplater';
import PizZip from 'pizzip';
import { saveAs } from 'file-saver';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    instituteName: '',
    address: '',
    subject: '',
    actApplicable: '',
    scopeOfWork: '',
    timeline: ''
  });

  const [templateBuffer, setTemplateBuffer] = useState(null);
  const [templateLoaded, setTemplateLoaded] = useState(false);
  const [generatedDocument, setGeneratedDocument] = useState('');
  const [currentPage, setCurrentPage] = useState('landing');

  const [presets, setPresets] = useState({
    to: [],
    subject: [],
    scopeOfWork: [],
    timeline: []
  });
  
  const [showPresets, setShowPresets] = useState({
    to: false,
    subject: false,
    scopeOfWork: false,
    timeline: false
  });
  
  const [newPresetValues, setNewPresetValues] = useState({
    to: '',
    subject: '',
    scopeOfWork: '',
    timeline: ''
  });

  // ✅ Run once on mount → load template + presets
  useEffect(() => {
    const loadTemplate = async () => {
      try {
        const response = await fetch('/templates/template.docx');
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          setTemplateBuffer(arrayBuffer);
          setTemplateLoaded(true);
        } else {
          console.error('Template file not found at /templates/template.docx');
          setTemplateLoaded(false);
        }
      } catch (error) {
        console.error('Error loading template:', error);
        setTemplateLoaded(false);
      }
    };

    loadTemplate();

    const saved = localStorage.getItem('documentPresets');
    if (saved) {
      setPresets(JSON.parse(saved));
    }
  }, []); // empty dependency → run only once

  // ✅ Run whenever form data changes → regenerate preview
  useEffect(() => {
    generateDocument();
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateDocument = () => {
    let result = `
To: {name}
Position: {position}
Institute: {instituteName}

Address:
{address}

Subject: {subject}

Act Applicable: {actApplicable}

Scope of Work:
{scopeOfWork}

Timeline:
{timeline}

Date: {currentDate}

This document serves as a formal communication regarding the above-mentioned details.

Best regards,
Authorized Department`;

    const dataToUse = {
      name: formData.name || '[Name]',
      position: formData.position || '[Position/Title]',
      instituteName: formData.instituteName || '[Institute Name]',
      address: formData.address || '[Address]',
      subject: formData.subject || '[Subject]',
      actApplicable: formData.actApplicable || '[Act Applicable]',
      scopeOfWork: formData.scopeOfWork || '[Scope of Work]',
      timeline: formData.timeline || '[Timeline]',
      currentDate: new Date().toLocaleDateString()
    };

    Object.keys(dataToUse).forEach(key => {
      const placeholder = new RegExp(`{${key}}`, 'g');
      result = result.replace(placeholder, dataToUse[key]);
    });

    setGeneratedDocument(result);
  };

  const downloadDocumentAsDocx = async () => {
    if (!templateBuffer || !templateLoaded) {
      alert('Template not loaded. Please make sure template.docx exists in public/templates/ folder');
      return;
    }

    try {
      const zip = new PizZip(templateBuffer);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
        delimiters: { start: '{', end: '}' }
      });

      doc.setData({
        ...formData,
        currentDate: new Date().toLocaleDateString()
      });

      doc.render();

      const out = doc.getZip().generate({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      saveAs(out, "letter-of-engagement.docx");

    } catch (error) {
      console.error('Template error:', error);
      alert('Error generating document. Please check your template placeholders.');
    }
  };

  const downloadDocument = () => {
    const blob = new Blob([generatedDocument], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'letter-of-engagement.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedDocument);
      alert('Document copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const savePresets = (newPresets) => {
    setPresets(newPresets);
    localStorage.setItem('documentPresets', JSON.stringify(newPresets));
  };

  const addPreset = (field, value) => {
    if (value.trim() && !presets[field].includes(value.trim())) {
      const newPresets = {
        ...presets,
        [field]: [...presets[field], value.trim()]
      };
      savePresets(newPresets);
      setNewPresetValues(prev => ({ ...prev, [field]: '' }));
    }
  };

  const removePreset = (field, index) => {
    const newPresets = {
      ...presets,
      [field]: presets[field].filter((_, i) => i !== index)
    };
    savePresets(newPresets);
  };

  const selectPreset = (field, value) => {
    if (field === 'to') {
      setFormData(prev => ({ ...prev, name: value }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
    setShowPresets(prev => ({ ...prev, [field]: false }));
  };

  const togglePresets = (field) => {
    setShowPresets(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const isFormComplete = () => {
    return Object.values(formData).every(value => value.trim() !== '');
  };

  const handleNext = () => {
    if (isFormComplete()) {
      setCurrentPage('review');
    } else {
      alert('Please fill in all fields before proceeding.');
    }
  };

  const handleBack = () => setCurrentPage('form');
  const handleStart = () => setCurrentPage('form');

  const handleConfirm = () => {
    downloadDocumentAsDocx();
    alert('Document downloaded successfully!');
    setFormData({
      name: '',
      position: '',
      instituteName: '',
      address: '',
      subject: '',
      actApplicable: '',
      scopeOfWork: '',
      timeline: ''
    });
    setCurrentPage('landing');
  };

  return (
    <div className="App">
      {currentPage === 'landing' && <LandingPage onStart={handleStart} />}
      {currentPage === 'form' && (
        <FormPage 
          formData={formData}
          onInputChange={handleInputChange}
          generatedDocument={generatedDocument}
          onNext={handleNext}
          onDownload={downloadDocument}
          onCopy={copyToClipboard}
          isFormComplete={isFormComplete}
          presets={presets}
          showPresets={showPresets}
          newPresetValues={newPresetValues}
          setNewPresetValues={setNewPresetValues}
          addPreset={addPreset}
          removePreset={removePreset}
          selectPreset={selectPreset}
          togglePresets={togglePresets}
        />
      )}
      {currentPage === 'review' && (
        <ReviewPage 
          formData={formData} 
          onBack={handleBack} 
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}

export default App;
