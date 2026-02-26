import React, { useState } from 'react';

const CoverLetterForm = ({ setCoverLetter, setIsGenerating }) => {
  const [formData, setFormData] = useState({
    name: '',
    jobRole: '',
    company: '',
    skills: '',
    experience: '',
    jobDescription: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateMockCoverLetter = (data) => {
    const date = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    return `${date}

Dear Hiring Manager at ${data.company || '[Company Name]'},

RE: Application for ${data.jobRole || '[Job Role]'} Position

I am writing to express my enthusiastic interest in the ${data.jobRole || '[Job Role]'} position at ${data.company || '[Company Name]'}. With my background in ${data.skils || 'various technologies'} and ${data.experience || 'relevant experience'}, I am confident in my ability to contribute effectively to your team.

Throughout my career, I have developed strong skills in ${data.skills || 'key areas'} that align perfectly with the requirements of this role. ${data.experience ? `With ${data.experience} of experience, I have` : 'I have'} consistently delivered high-quality results and exceeded expectations in previous positions.

After reviewing the job description, I was particularly excited to see that you're looking for someone who can bring value to your team. My background in ${data.skills || 'relevant technologies'} has prepared me well to tackle the challenges of this role and make immediate contributions to ${data.company || 'your organization'}.

I am particularly drawn to ${data.company || 'your company'} because of your reputation for innovation and excellence in the industry. I would welcome the opportunity to discuss how my skills and experience align with your team's needs.

Thank you for considering my application. I look forward to the possibility of discussing this opportunity further.

Best regards,
${data.name || '[Your Name]'}
[Your Phone Number]
[Your Email Address]
[Your LinkedIn Profile]`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setCoverLetter('');
    
    setTimeout(() => {
      const generatedLetter = generateMockCoverLetter(formData);
      setCoverLetter(generatedLetter);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="Enter your Name"
          />
        </div>

        <div>
          <label htmlFor="jobRole" className="block text-sm font-medium text-gray-700 mb-2">
            Job Role *
          </label>
          <input
            type="text"
            id="jobRole"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="Enter your Job Role"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="Enter your Company Name"
          />
        </div>

        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
            Years of Experience
          </label>
          <select
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          >
            <option value="">Select experience</option>
            <option value="Entry level (0-2 years)">Entry level (0-2 years)</option>
            <option value="Mid level (3-5 years)">Mid level (3-5 years)</option>
            <option value="Senior level (6+ years)">Senior level (6+ years)</option>
            <option value="Lead/Manager (8+ years)">Lead/Manager (8+ years)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
          Key Skills *
        </label>
        <textarea
          id="skills"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          required
          rows="3"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="React, Node.js, Python, Project Management, etc."
        />
      </div>

      <div>
        <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-2">
          Job Description (Paste the full description) *
        </label>
        <textarea
          id="jobDescription"
          name="jobDescription"
          value={formData.jobDescription}
          onChange={handleChange}
          required
          rows="6"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          placeholder="Paste the complete job description here..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-orange-400 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
      >
        Generate Cover Letter
      </button>
    </form>
  );
};

export default CoverLetterForm;