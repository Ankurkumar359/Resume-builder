import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useInterview } from '../hooks/useinterview.js'
import { useParams } from 'react-router'
import LogoutButton from '../../auth/component/logout-button.jsx'

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>) },
    { id: 'roadmap', label: 'Road Map', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>) },
]

const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    const bodyRef = useRef()

    useEffect(() => {
        const body = bodyRef.current

        if (!body) return

        // Smoothly animate height and opacity over a gentle curve
        gsap.to(body, {
            height: open ? "auto" : 0,
            opacity: open ? 1 : 0,
            duration: 0.45,         // Nudged slightly up for a more luxurious feel
            ease: "power3.out",     // Using power3 for a cleaner deceleration profile
        })
    }, [open])

    return (
        <div className="question-card lime-card-hover w-full overflow-hidden rounded-xl border border-lime-300/20 bg-black/75">
            <div
                className="flex cursor-pointer select-none items-start gap-4 p-4 transition-colors hover:bg-lime-300/5"
                onClick={() => setOpen((value) => !value)}
            >
                <span className="mt-0.5 shrink-0 rounded bg-lime-300 px-2 py-1 font-mono text-xs font-bold text-black">
                    Q{index + 1}
                </span>
                <p className="flex-1 text-sm font-semibold leading-relaxed text-white md:text-base">
                    {item.question}
                </p>
                <span className={`mt-1 shrink-0 transform text-lime-300 transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                </span>
            </div>

            {/* FIX: Removed 'h-0' and 'opacity-0'.
              Using inline styles to hide it initially, allowing GSAP full layout control.
            */}
            <div
                ref={bodyRef}
                style={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-lime-300/15 bg-white/[0.03] text-sm"
            >
                {/* Keep padding inside an inner wrapper block so height: 0 doesn't glitch */}
                <div className="flex flex-col gap-4 p-4">
                    <div className="space-y-1">
                        <span className="inline-block rounded bg-white px-2 py-0.5 text-xs font-bold uppercase text-black">
                            Intention
                        </span>
                        <p className="pl-1 leading-relaxed text-zinc-300">
                            {item.intention}
                        </p>
                    </div>
                    <div className="space-y-1">
                        <span className="inline-block rounded bg-lime-300 px-2 py-0.5 text-xs font-bold uppercase text-black">
                            Model Answer
                        </span>
                        <p className="whitespace-pre-line pl-1 font-medium leading-relaxed text-zinc-100">
                            {item.answer}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className="roadmap-day group relative border-l-2 border-lime-300/25 pb-8 pl-6 last:border-transparent md:pl-8">
        <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-black bg-lime-300 transition-transform group-hover:scale-125" />

        <div className="lime-card-hover rounded-xl border border-lime-300/20 bg-black/75 p-5">
            <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-lime-300 px-2.5 py-0.5 text-xs font-bold text-black">
                    Day {day.day}
                </span>
                <h3 className="text-base font-bold text-white md:text-lg">
                    {day.focus}
                </h3>
            </div>
            <ul className="space-y-2.5">
                {day.tasks.map((task, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300" />
                        <span>{task}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()
    const pageRef = useRef()

    useEffect(() => {
        if (!report) {
            return
        }

        const ctx = gsap.context(() => {
            gsap.from(".report-sidebar", { x: -32, opacity: 0, duration: 0.7, ease: "power3.out" })
            gsap.from(".report-aside", { x: 32, opacity: 0, duration: 0.7, ease: "power3.out", delay: 0.08 })
            gsap.from(".report-heading", { y: 20, opacity: 0, duration: 0.55, ease: "power2.out", delay: 0.12 })
            gsap.from(".question-card, .roadmap-day", {
                y: 24,
                opacity: 0,
                duration: 0.52,
                stagger: 0.055,
                ease: "power2.out",
                delay: 0.18,
            })
            gsap.from(".score-ring", { scale: 0.82, opacity: 0, duration: 0.7, ease: "back.out(1.8)", delay: 0.25 })
        }, pageRef)

        return () => ctx.revert()
    }, [report, activeNav])

    if (loading || !report) {
        return (
            <main className="animated-shell flex min-h-screen items-center justify-center">
                <h1 className="text-xl font-bold text-lime-200 animate-pulse">
                    Loading your interview plan...
                </h1>
            </main>
        )
    }

    const isHigh = report.matchScore >= 80
    const isMid = report.matchScore >= 60
    const scoreRingStyle = {
        '--score-color': isHigh ? '#bef264' : isMid ? '#ffffff' : '#f87171',
        '--score-track': isHigh ? 'rgba(190, 242, 100, 0.12)' : isMid ? 'rgba(255, 255, 255, 0.12)' : 'rgba(248, 113, 113, 0.12)',
        '--score-fill': `${Math.max(0, Math.min(100, report.matchScore))}%`,
    }

    return (
        <div ref={pageRef} className="animated-shell min-h-screen text-white">
            <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-stretch lg:flex-row">
                <nav className="report-sidebar flex w-full shrink-0 flex-row items-center gap-4 overflow-x-auto border-b border-lime-300/20 bg-black/80 p-4 lg:w-64 lg:flex-col lg:items-stretch lg:overflow-x-visible lg:border-b-0 lg:border-r">
                    <div className="flex w-full shrink-0 flex-row gap-1 lg:flex-col lg:shrink">
                        <p className="mb-3 hidden px-3 text-xs font-bold uppercase tracking-wider text-zinc-500 lg:block">
                            Sections
                        </p>
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeNav === item.id

                            return (
                                <button
                                    key={item.id}
                                    className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-all lg:w-full ${
                                        isActive
                                            ? 'bg-lime-300 text-black'
                                            : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                    onClick={() => setActiveNav(item.id)}
                                >
                                    <span className={isActive ? 'text-black' : 'text-lime-300'}>{item.icon}</span>
                                    {item.label}
                                </button>
                            )
                        })}
                    </div>

                    <button
                        onClick={() => getResumePdf(interviewId)}
                        className="lime-button mt-0 inline-flex w-auto shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-all lg:mt-auto lg:w-full"
                    >
                        <svg className="mr-2 h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z"></path></svg>
                        Download Resume
                    </button>
                </nav>

                <main className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto p-6 md:p-8 lg:mx-0">
                    <div className="report-heading mb-5 flex justify-end">
                        <LogoutButton />
                    </div>
                    {activeNav === 'technical' && (
                        <section className="space-y-6">
                            <div className="report-heading flex items-center justify-between border-b border-lime-300/20 pb-4">
                                <h2 className="text-xl font-bold md:text-2xl">Technical Questions</h2>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                                    {report.technicalQuestions.length} questions
                                </span>
                            </div>
                            <div className="space-y-3">
                                {report.technicalQuestions.map((question, index) => (
                                    <QuestionCard key={index} item={question} index={index} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section className="space-y-6">
                            <div className="report-heading flex items-center justify-between border-b border-lime-300/20 pb-4">
                                <h2 className="text-xl font-bold md:text-2xl">Behavioral Questions</h2>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                                    {report.behavioralQuestions.length} questions
                                </span>
                            </div>
                            <div className="space-y-3">
                                {report.behavioralQuestions.map((question, index) => (
                                    <QuestionCard key={index} item={question} index={index} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section className="space-y-6">
                            <div className="report-heading flex items-center justify-between border-b border-lime-300/20 pb-4">
                                <h2 className="text-xl font-bold md:text-2xl">Preparation Road Map</h2>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                                    {report.preparationPlan.length}-day plan
                                </span>
                            </div>
                            <div className="mt-4 pl-2">
                                {report.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                <aside className="report-aside flex w-full shrink-0 flex-col gap-8 border-t border-lime-300/20 bg-black/80 p-6 md:p-8 sm:flex-row lg:w-72 lg:flex-col lg:border-l lg:border-t-0">
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                            Match Score
                        </p>
                        <div
                            style={scoreRingStyle}
                            className="score-ring relative flex h-32 w-32 select-none flex-col items-center justify-center rounded-full"
                        >
                            <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--score-color)_var(--score-fill),var(--score-track)_0)] shadow-[0_0_36px_rgba(190,242,100,0.18)]" />
                            <div className="absolute inset-3 rounded-full border border-white/10 bg-black" />
                            <div className="relative z-10 flex items-baseline justify-center font-extrabold leading-none text-white">
                                <span className="text-3xl md:text-4xl">{report.matchScore}</span>
                                <span className="ml-0.5 text-sm text-lime-300">%</span>
                            </div>
                        </div>
                        <p className="mt-3 text-xs font-medium text-zinc-400">
                            {isHigh ? 'Strong match for this role' : isMid ? 'Good baseline alignment' : 'Requires dynamic adjustments'}
                        </p>
                    </div>

                    <div className="hidden h-[1px] w-full bg-lime-300/20 lg:block" />
                    <div className="hidden w-[1px] self-stretch bg-lime-300/20 sm:block lg:hidden" />

                    <div className="flex-1 lg:w-full">
                        <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-zinc-500 sm:text-left lg:text-center">
                            Skill Gaps
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 sm:justify-start lg:justify-center">
                            {report.skillGaps.map((gap, index) => {
                                const isHighSeverity = gap.severity === 'high' || gap.severity === 'critical'
                                const isMidSeverity = gap.severity === 'medium' || gap.severity === 'mid'
                                const tagColor = isHighSeverity
                                    ? 'bg-red-500/15 text-red-200 border-red-400/35'
                                    : isMidSeverity
                                    ? 'bg-lime-300/15 text-lime-100 border-lime-300/35'
                                    : 'bg-white/10 text-white border-white/20'

                                return (
                                    <span
                                        key={index}
                                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${tagColor}`}
                                    >
                                        {gap.skill}
                                    </span>
                                )
                            })}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default Interview
