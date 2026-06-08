import { useState, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react' // 1. Import the official hook
import { useInterview } from '../hooks/useinterview.js'
import { useNavigate } from 'react-router'
import LogoutButton from '../../auth/component/logout-button.jsx'

const MAX_RESUME_SIZE = 3 * 1024 * 1024

const Home = () => {
    const { loading, generateReport, reports = [] } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeFile, setResumeFile] = useState(null)
    const [resumeError, setResumeError] = useState("")
    const resumeInputRef = useRef()
    const pageRef = useRef()
    const navigate = useNavigate()

    // 2. Official useGSAP hook architecture (handles initialization & cleanup automatically)
    useGSAP(() => {
        gsap.from(".home-kicker", { y: -10, opacity: 0, duration: 0.5, ease: "power2.out" })
        gsap.from(".home-title", { y: 24, opacity: 0, duration: 0.75, ease: "power3.out", delay: 0.08 })
        
        gsap.from(".home-panel", {
            y: 34,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            delay: 0.18,
        })
        
        gsap.from(".recent-report", {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
            delay: 0.35,
        })
    }, { dependencies: [reports.length], scope: pageRef }) // Configuration payload object

    const handleResumeFile = (file) => {
        setResumeError("")

        if (!file) {
            setResumeFile(null)
            return
        }

        const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")

        if (!isPdf) {
            setResumeFile(null)
            if (resumeInputRef.current) {
                resumeInputRef.current.value = ""
            }
            setResumeError("Please upload a PDF file.")
            return
        }

        if (file.size > MAX_RESUME_SIZE) {
            setResumeFile(null)
            if (resumeInputRef.current) {
                resumeInputRef.current.value = ""
            }
            setResumeError("PDF must be 3MB or smaller.")
            return
        }

        setResumeFile(file)
    }

    const handleResumeDrop = (event) => {
        event.preventDefault()
        handleResumeFile(event.dataTransfer.files?.[0])
    }

    const handleGenerateReport = async () => {
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (data?._id) {
            navigate(`/interview/${data._id}`)
        }
    }

    if (loading) {
        return (
            <main className="animated-shell flex min-h-screen items-center justify-center">
                <h1 className="text-2xl font-bold text-lime-200 animate-pulse">
                    Loading your interview plan...
                </h1>
            </main>
        )
    }

    return (
        <div ref={pageRef} className="animated-shell min-h-screen text-white flex flex-col justify-between p-4 md:p-8">
            <div className="home-panel mx-auto mb-5 flex w-full max-w-6xl justify-end">
                <LogoutButton />
            </div>
            
            {/* Page Header */}
            <header className="max-w-4xl mx-auto text-center mb-8">
                <p className="home-kicker mb-3 text-xs font-bold uppercase text-lime-300">
                    AI interview studio
                </p>
                <h1 className="home-title text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
                    Create Your Custom <span className="text-lime-300">Interview Plan</span>
                </h1>
                <p className="home-title text-zinc-300 text-sm md:text-base">
                    Let our AI analyze the job requirements and your unique profile to build a winning strategy.
                </p>
            </header>

            {/* Main Card */}
            <div className="home-panel glass-panel max-w-6xl mx-auto w-full rounded-2xl overflow-hidden flex flex-col">
                
                {/* Card Body */}
                <div className="flex flex-col lg:flex-row p-6 md:p-8 gap-8 items-stretch">

                    {/* Left Panel - Job Description */}
                    <div className="flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <span className="text-lime-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                </span>
                                <h2 className="text-lg font-bold text-white">Target Job Description</h2>
                            </div>
                            <span className="px-2 py-0.5 text-xs font-semibold rounded bg-white text-black">
                                Required
                            </span>
                        </div>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="lime-focus w-full flex-1 min-h-[250px] p-4 rounded-xl border border-zinc-700 bg-black/70 text-white placeholder:text-zinc-500 outline-none resize-none text-sm transition-all"
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className="text-right text-xs text-zinc-400 mt-2">
                            {jobDescription.length} / 5000 chars
                        </div>
                    </div>

                    {/* Vertical/Horizontal Divider */}
                    <div className="hidden lg:block w-[1px] bg-lime-300/20 self-stretch" />
                    <div className="block lg:hidden h-[1px] bg-lime-300/20 w-full" />

                    {/* Right Panel - Profile */}
                    <div className="flex-1 flex flex-col gap-5">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-lime-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2 className="text-lg font-bold text-white">Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold flex items-center justify-between text-zinc-100">
                                Upload Resume
                                <span className="px-2 py-0.5 text-xs font-semibold rounded bg-lime-300 text-black">
                                    Best Results
                                </span>
                            </label>
                            <label
                                htmlFor="resume"
                                onDragOver={(event) => event.preventDefault()}
                                onDrop={handleResumeDrop}
                                className="lime-card-hover flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 rounded-xl p-6 text-center cursor-pointer bg-black/45 group"
                            >
                                <span className="text-zinc-400 group-hover:text-lime-300 transition-colors mb-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className="max-w-full break-words text-sm font-medium text-zinc-100">
                                    {resumeFile ? resumeFile.name : "Click to upload or drag & drop"}
                                </p>
                                <p className="text-xs text-zinc-400 mt-1">
                                    {resumeFile ? `${(resumeFile.size / 1024 / 1024).toFixed(2)} MB selected` : "PDF (Max 3MB)"}
                                </p>
                                <input
                                    ref={resumeInputRef}
                                    hidden
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept="application/pdf,.pdf"
                                    onChange={(event) => handleResumeFile(event.target.files?.[0])}
                                />
                            </label>
                            {resumeError && (
                                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                                    {resumeError}
                                </p>
                            )}
                        </div>

                        {/* OR Divider */}
                        <div className="relative flex items-center justify-center my-1">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-lime-300/20"></div>
                            </div>
                            <span className="relative px-3 bg-black text-xs font-bold text-zinc-400 tracking-wider">OR</span>
                        </div>

                        {/* Quick Self-Description */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-zinc-100" htmlFor="selfDescription">Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                id="selfDescription"
                                name="selfDescription"
                                className="lime-focus w-full h-24 p-3 rounded-xl border border-zinc-700 bg-black/70 text-white placeholder:text-zinc-500 outline-none resize-none text-sm transition-all"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className="flex gap-3 bg-lime-300/10 border border-lime-300/25 p-3 rounded-xl text-xs text-lime-100">
                            <span className="shrink-0 mt-0.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" /></svg>
                            </span>
                            <p>Either a <strong className="font-semibold">Resume</strong> or a <strong className="font-semibold">Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </div>
                </div>

                {/* Card Footer */}
                <div className="border-t border-lime-300/20 bg-black/40 px-6 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                        AI-Powered Strategy Generation &bull; Approx 30s
                    </span>
                    <button
                        onClick={handleGenerateReport}
                        className="lime-button w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-sm px-6 py-2.5 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-lime-300 focus:ring-offset-2 focus:ring-offset-black"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className="home-panel max-w-6xl mx-auto w-full mt-12 mb-8">
                    <h2 className="text-xl font-bold mb-4 text-white">My Recent Interview Plans</h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {reports.map(report => (
                            <li 
                                key={report._id} 
                                onClick={() => navigate(`/interview/${report._id}`)}
                                className="recent-report lime-card-hover bg-black/75 border border-lime-300/20 rounded-xl p-5 cursor-pointer"
                            >
                                <h3 className="font-bold text-white line-clamp-1 mb-1">
                                    {report.title || 'Untitled Position'}
                                </h3>
                                <p className="text-xs text-zinc-400 mb-3">
                                    Generated on {new Date(report.createdAt).toLocaleDateString()}
                                </p>
                                <p className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                                    report.matchScore >= 80 
                                        ? 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400' 
                                        : report.matchScore >= 60 
                                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950/40 dark:text-yellow-400' 
                                        : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400'
                                }`}>
                                    Match Score: {report.matchScore}%
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Page Footer */}
            <footer className="home-panel max-w-md mx-auto w-full flex justify-center gap-6 text-xs text-zinc-500 mt-12 border-t border-lime-300/15 pt-4">
                <a href="#" className="hover:text-lime-300 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-lime-300 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-lime-300 transition-colors">Help Center</a>
            </footer>
        </div>
    )
}

export default Home