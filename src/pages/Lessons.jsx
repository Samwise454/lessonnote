
import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/lessonvault/api'

const schoolClasses = {
  Primary: [
    'Primary 1',
    'Primary 2',
    'Primary 3',
    'Primary 4',
    'Primary 5',
    'Primary 6',
  ],
  Secondary: [
    'JSS 1',
    'JSS 2',
    'JSS 3',
    'SS 1',
    'SS 2',
    'SS 3',
  ],
}

const Lessons = () => {
  const [schoolLevel, setSchoolLevel] = useState('Primary')
  const [selectedClass, setSelectedClass] = useState('Primary 1')
  const [selectedSubject, setSelectedSubject] = useState('All Subjects')
  const [searchTerm, setSearchTerm] = useState('')

  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch lesson notes from PHP API
  useEffect(() => {
    const controller = new AbortController()

    const fetchLessons = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(`${API_URL}/lessons.php`, {
          params: {
            school_level: schoolLevel,
            class_name: selectedClass,
            subject: selectedSubject === 'All Subjects' ? '' : selectedSubject,
            search: searchTerm,
          },
          signal: controller.signal,
        })

        if (response.data.success) {
          setLessons(response.data.data || [])
        } else {
          setLessons([])
          setError(response.data.message || 'Unable to fetch lesson notes.')
        }
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Unable to load lesson notes. Please try again.')
          setLessons([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchLessons()

    return () => controller.abort()
  }, [schoolLevel, selectedClass, selectedSubject, searchTerm])

  // Get available subjects from returned lesson records
  const subjects = useMemo(() => {
    return [
      'All Subjects',
      ...new Set(lessons.map((lesson) => lesson.subject).filter(Boolean)),
    ]
  }, [lessons])

  const handleLevelChange = (level) => {
    setSchoolLevel(level)
    setSelectedClass(schoolClasses[level][0])
    setSelectedSubject('All Subjects')
    setSearchTerm('')
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}
      <section className="bg-[#0B2854] text-white px-5 py-16 md:py-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block bg-emerald-500/20 text-emerald-300 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            LESSONVAULT RESOURCES
          </span>

          <h1 className="text-3xl md:text-5xl font-bold mb-5">
            Explore Lesson Notes
          </h1>

          <p className="text-slate-200 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Access quality lesson notes for Primary and Secondary
            schools. Find the right resources for your class and subject.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-5 py-12">

        {/* SCHOOL LEVEL SELECTOR */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">

          <button
            onClick={() => handleLevelChange('Primary')}
            className={`flex-1 max-w-sm p-5 rounded-2xl border-2 text-left transition-all ${
              schoolLevel === 'Primary'
                ? 'border-emerald-500 bg-emerald-50 shadow-md'
                : 'border-slate-200 bg-white hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl">
                📚
              </div>
              <div>
                <h2 className="font-bold text-lg text-[#0B2854]">
                  Primary School
                </h2>
                <p className="text-sm text-slate-500">
                  Primary 1 – Primary 6
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleLevelChange('Secondary')}
            className={`flex-1 max-w-sm p-5 rounded-2xl border-2 text-left transition-all ${
              schoolLevel === 'Secondary'
                ? 'border-emerald-500 bg-emerald-50 shadow-md'
                : 'border-slate-200 bg-white hover:border-emerald-300'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
                🎓
              </div>
              <div>
                <h2 className="font-bold text-lg text-[#0B2854]">
                  Secondary School
                </h2>
                <p className="text-sm text-slate-500">
                  JSS 1 – SS 3
                </p>
              </div>
            </div>
          </button>

        </div>

        {/* FILTER SECTION */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7 mb-10">

          <div className="flex flex-col md:flex-row md:items-end gap-5">

            {/* CLASS FILTER */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Select Class
              </label>

              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value)
                  setSelectedSubject('All Subjects')
                }}
                className="select select-bordered w-full bg-white"
              >
                {schoolClasses[schoolLevel].map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
            </div>

            {/* SUBJECT FILTER */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Select Subject
              </label>

              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="select select-bordered w-full bg-white"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>

            {/* SEARCH */}
            <div className="flex-[1.5]">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Search Lesson Notes
              </label>

              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by lesson title..."
                className="input input-bordered w-full bg-white"
              />
            </div>

          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0B2854]">
              {selectedClass} Lesson Notes
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Browse available resources for this class.
            </p>
          </div>

          <span className="text-sm font-medium text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full">
            {lessons.length} Resources
          </span>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-emerald-600"></span>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="alert alert-error rounded-xl">
            <span>{error}</span>
            <button
              onClick={() => setSearchTerm((value) => value)}
              className="btn btn-sm"
            >
              Retry
            </button>
          </div>
        )}

        {/* LESSON NOTES GRID */}
        {!loading && !error && lessons.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="card bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-shadow rounded-2xl"
              >
                <div className="card-body p-6">

                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-7 h-7 text-red-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 3v5h5M9 13h6M9 17h6"
                        />
                      </svg>
                    </div>

                    <span className="badge badge-success badge-outline">
                      PDF
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
                      {lesson.subject}
                    </p>

                    <h3 className="text-lg font-bold text-[#0B2854] mt-2">
                      {lesson.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                      {lesson.description || 'Quality teaching and learning resource.'}
                    </p>
                  </div>

                  <div className="divider my-1"></div>

                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>{lesson.class_name}</span>
                    <span>{lesson.file_size || 'PDF Document'}</span>
                  </div>

                  <div className="card-actions mt-4 flex-nowrap">
                    <a
                      href={lesson.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline border-[#0B2854] text-[#0B2854] hover:bg-[#0B2854] hover:text-white flex-1"
                    >
                      View PDF
                    </a>

                    <a
                      href={lesson.pdf_url}
                      download
                      className="btn bg-[#0B2854] text-white hover:bg-[#123B70] flex-1"
                    >
                      Download
                    </a>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && lessons.length === 0 && (
          <div className="text-center bg-white border border-slate-200 rounded-2xl py-16 px-5">
            <div className="text-5xl mb-4">📂</div>

            <h3 className="text-xl font-bold text-[#0B2854]">
              No Lesson Notes Found
            </h3>

            <p className="text-slate-500 mt-2 max-w-md mx-auto">
              There are currently no lesson notes matching your selection.
              Try another class, subject or search term.
            </p>
          </div>
        )}

      </section>
    </div>
  )
}

export default Lessons
