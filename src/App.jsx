"use client"

import { useState } from "react"
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Download, User, Mail, Phone, GraduationCap, Briefcase, Code } from "lucide-react"
import { CVPDF } from "./CVPDF";

export default function CVBuilder() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: "",
    skills: "",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            CV Builder Pro
          </h1>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Create your professional CV in minutes
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Personal Information
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      type="email"
                      name="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      type="tel"
                      name="phone"
                      placeholder="+234 800 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Education
                </h2>
              </div>

              <textarea
                className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                name="education"
                rows={4}
                placeholder={`Bachelor of Science in Computer Science\nUniversity of Technology, 2020-2024\nGPA: 3.8/4.0`}
                value={formData.education}
                onChange={handleChange}
              />
            </div>

            {/* Experience */}
            <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Work Experience
                </h2>
              </div>

              <textarea
                className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                name="experience"
                rows={5}
                placeholder={`Software Developer | Tech Company (2022-Present)\n• Built web apps using React and Node.js\n• Collaborated with teams\n• Improved app performance by 40%`}
                value={formData.experience}
                onChange={handleChange}
              />
            </div>

            {/* Skills */}
            <div className="bg-white/70 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Code className="w-5 h-5 text-orange-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Skills
                </h2>
              </div>

              <textarea
                className="w-full px-4 py-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                name="skills"
                rows={4}
                placeholder={`• JavaScript, Python, React\n• Node.js, Express, MongoDB\n• Git, Docker, AWS\n• Problem-solving & Communication`}
                value={formData.skills}
                onChange={handleChange}
              />
            </div>

            {/* Download Button */}
            <PDFDownloadLink
              document={<CVPDF formData={formData} />}
              fileName={`${formData.name || 'my'}-cv.pdf`}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-6 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              {({ loading }) => (
                <>
                  <Download className="w-5 h-5" />
                  {loading ? 'Generating PDF...' : 'Download CV'}
                </>
              )}
            </PDFDownloadLink>
          </div>

          {/* Preview */}
          <div className="xl:sticky xl:top-24 xl:h-fit">
            <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200">
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Live Preview
                </h3>
              </div>

              <div id="cv-preview" className="bg-white p-8 min-h-[600px]">
                <div className="border-b-2 border-slate-200 pb-6 mb-6">
                  <h1 className="text-3xl font-bold text-slate-800 mb-2">
                    {formData.name || "Your Name"}
                  </h1>
                  <div className="flex flex-wrap gap-4 text-slate-600">
                    {formData.email && (
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{formData.email}</span>
                      </div>
                    )}
                    {formData.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{formData.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {formData.education && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <GraduationCap className="w-5 h-5 text-blue-600" />
                      <h2 className="text-xl font-bold text-slate-800">Education</h2>
                    </div>
                    <p className="pl-7 text-slate-700 whitespace-pre-line leading-relaxed">
                      {formData.education}
                    </p>
                  </div>
                )}

                {formData.experience && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      <h2 className="text-xl font-bold text-slate-800">Work Experience</h2>
                    </div>
                    <p className="pl-7 text-slate-700 whitespace-pre-line leading-relaxed">
                      {formData.experience}
                    </p>
                  </div>
                )}

                {formData.skills && (
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Code className="w-5 h-5 text-orange-600" />
                      <h2 className="text-xl font-bold text-slate-800">Skills</h2>
                    </div>
                    <p className="pl-7 text-slate-700 whitespace-pre-line leading-relaxed">
                      {formData.skills}
                    </p>
                  </div>
                )}

                {!formData.name &&
                  !formData.email &&
                  !formData.phone &&
                  !formData.education &&
                  !formData.experience &&
                  !formData.skills && (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <User className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-500 text-lg">
                        Start filling out the form to see your CV preview
                      </p>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
