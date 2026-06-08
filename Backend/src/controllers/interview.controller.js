const pdfParse = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service")
const interviewReportModel = require("../models/interview.report.model")

function getFallbackTitle(jobDescription) {
    const lines = jobDescription
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)

    const labelledTitle = lines
        .map((line) => line.match(/^(job\s*)?title\s*[:\-]\s*(.+)$/i)?.[2]?.trim())
        .find(Boolean)

    if (labelledTitle) {
        return labelledTitle.slice(0, 120)
    }

    return lines[0]?.slice(0, 120) || "Interview Plan"
}

function normalizeInterviewReport(report, jobDescription) {
    const normalizedReport = {
        title: report?.title?.trim() || getFallbackTitle(jobDescription),
        matchScore: Number.isFinite(report?.matchScore) ? report.matchScore : 0,
        technicalQuestions: Array.isArray(report?.technicalQuestions) ? report.technicalQuestions : [],
        behavioralQuestions: Array.isArray(report?.behavioralQuestions) ? report.behavioralQuestions : [],
        skillGaps: Array.isArray(report?.skillGaps) ? report.skillGaps : [],
        preparationPlan: Array.isArray(report?.preparationPlan) ? report.preparationPlan : []
    }

    if (
        normalizedReport.technicalQuestions.length === 0 ||
        normalizedReport.behavioralQuestions.length === 0 ||
        normalizedReport.skillGaps.length === 0 ||
        normalizedReport.preparationPlan.length === 0
    ) {
        throw new Error("AI returned an incomplete interview report. Please try again.")
    }

    return normalizedReport
}


async function generateInterViewReportController(req, res) {
    try {

    const { selfDescription, jobDescription } = req.body
    let resumeText = ""

    if (!jobDescription) {
        return res.status(400).json({
            message: "Job description is required."
        })
    }

    if (req.file) {
        const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
        resumeText = resumeContent.text
    }

    if (!resumeText && !selfDescription) {
        return res.status(400).json({
            message: "Please provide either a resume PDF or a self description."
        })
    }

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeText,
        selfDescription,
        jobDescription
    })
    const normalizedInterviewReport = normalizeInterviewReport(interViewReportByAi, jobDescription)

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeText,
        selfDescription,
        jobDescription,
        ...normalizedInterviewReport
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })
    } catch (err) {
        console.log("INTERVIEW REPORT GENERATION FAILED:", err.message)
        res.status(500).json({
            message: err.message || "Failed to generate interview report."
        })
    }

}


async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }
