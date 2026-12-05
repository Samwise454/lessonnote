
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/lessonvault/api'

const Viewlesson = () => {
  const { id } = useParams()

  const [pdfUrl, setPdfUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDesktop, setIsDesktop] = useState(false)

  // Desktop-only screen check
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')

    const checkScreen = () => setIsDesktop(mediaQuery.matches)

    checkScreen()
    mediaQuery.addEventListener('change', checkScreen)

    return () => mediaQuery.removeEventListener('change', checkScreen)
  }, [])

  // Fetch protected PDF
  useEffect(() => {
    if (!isDesktop || !id) return

    let objectUrl

    const fetchPDF = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(
          `${API_URL}/view_lesson.php`,
          {
            params: { id },
            responseType: 'blob',
            withCredentials: true,
          }
        )

        const contentType = response.headers['content-type'] || ''

        if (!contentType.includes('application/pdf')) {
          throw new Error('Invalid PDF response.')
        }

        const pdfBlob = new Blob([response.data], {
          type: 'application/pdf',
        })

        objectUrl = URL.createObjectURL(pdfBlob)
        setPdfUrl(objectUrl)

      } catch (err) {
        setError(
          err.response?.status === 401
            ? 'Please log in to access this lesson note.'
            : err.response?.status === 404
            ? 'Lesson note not found.'
            : 'Unable to load this lesson note. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchPDF()

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [id, isDesktop])

  // Discourage right-click and common save shortcuts
  useEffect(() => {
    const preventContextMenu = (e) => e.preventDefault()

    const preventSave = (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        ['s', 'u'].includes(e.key.toLowerCase())
      ) {
        e.preventDefault()
      }
    }

    document.addEventListener('contextmenu', preventContextMenu)
    document.addEventListener('keydown', preventSave)

    return () => {
      document.removeEventListener('contextmenu', preventContextMenu)
      document.removeEventListener('keydown', preventSave)
    }
  }, [])

  // Open browser print dialog
  const handlePrint = () => {
    const pdfFrame = document.getElementById('lesson-pdf')

    if (pdfFrame?.contentWindow) {
      pdfFrame.contentWindow.focus()
      pdfFrame.contentWindow.print()
    }
  }

  // MOBILE AND TABLET RESTRICTION
  if (!isDesktop) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
          <div className="text-5xl mb-5">💻</div>

          <h2 className="text-2xl font-bold text-[#0B2854] mb-3">
            Desktop Access Required
          </h2>

          <p className="text-slate-600 leading-relaxed mb-6">
            LessonVault PDF viewing is currently available on
            desktop and laptop computers only. Please use a
            computer to view this lesson note.
          </p>

          <Link
            to="/lessons"
            className="btn bg-[#0B2854] text-white hover:bg-[#123B70]"
          >
            Back to Lesson Notes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* HEADER */}
      <header className="bg-[#0B2854] text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          <Link to="/lessons" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="LessonVault"
              className="w-36 h-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              disabled={!pdfUrl}
              className="btn bg-emerald-500 text-white border-none hover:bg-emerald-600 disabled:opacity-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"
                />
              </svg>
              Print Lesson Note
            </button>

            <Link
              to="/lessons"
              className="btn btn-ghost text-white hover:bg-white/10"
            >
              Back
            </Link>
          </div>
        </div>
      </header>

      {/* PDF VIEWER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">

        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
            <span className="loading loading-spinner loading-lg text-emerald-600"></span>
            <p className="text-slate-600 font-medium">
              Loading lesson note...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="min-h-[70vh] flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-sm p-10 text-center max-w-lg">
              <div className="text-4xl mb-4">⚠️</div>

              <h2 className="text-xl font-bold text-[#0B2854] mb-3">
                Unable to Display Lesson
              </h2>

              <p className="text-slate-600 mb-6">{error}</p>

              <Link
                to="/lessons"
                className="btn bg-[#0B2854] text-white hover:bg-[#123B70]"
              >
                Return to Lessons
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && pdfUrl && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <iframe
              id="lesson-pdf"
              src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=1`}
              title="Lesson Note PDF"
              className="w-full h-[calc(100vh-125px)] border-0"
              onContextMenu={(e) => e.preventDefault()}
            />
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="text-center text-sm text-slate-500 py-4">
        © {new Date().getFullYear()} LessonVault. Quality Resources. Better Teaching.
      </footer>

    </div>
  )
}

export default Viewlesson
