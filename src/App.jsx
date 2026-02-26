import React, { useState } from 'react';
import CoverLetterForm from './CoverLetterForm';
import CoverLetterOutput from './CoverLetterOutput';

function App() {
  const [coverLetter, setCoverLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Cover Letter Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your skills and job description into a professional, tailored cover letter in seconds.
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <CoverLetterForm 
              setCoverLetter={setCoverLetter} 
              setIsGenerating={setIsGenerating}
            />
            
            {isGenerating && (
              <div className="mt-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            )}
            
            {coverLetter && !isGenerating && (
              <CoverLetterOutput coverLetter={coverLetter} />
            )}
          </div>

          <footer className="mt-8 text-center text-sm text-gray-500">
            <p>© 2026 AI Cover Letter Generator. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;