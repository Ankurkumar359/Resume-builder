const OpenAI = require("openai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const puppeteer = require("puppeteer");

const client = new OpenAI({
    apiKey: "EMPTY",
    baseURL: process.env.VLLM_BASE_URL || "http://localhost:8000/v1",
});

const MODEL = process.env.VLLM_MODEL || "Qwen/Qwen3-8B";

const interviewReportSchema = z.object({
    matchScore: z.number(),

    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string(),
        })
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string(),
        })
    ),

    skillGaps: z.array(
        z.object({
            skill: z.string(),
            severity: z.enum(["low", "medium", "high"]),
        })
    ),

    preparationPlan: z.array(
        z.object({
            day: z.number(),
            focus: z.string(),
            tasks: z.array(z.string()),
        })
    ),

    title: z.string(),
});

async function generateStructured(prompt, schema) {
    const response = await client.chat.completions.create({
        model: MODEL,

        messages: [
            {
                role: "system",
                content:
                    "You are an expert career coach and resume writer. Return valid JSON only.",
            },
            {
                role: "user",
                content: prompt,
            },
        ],

        temperature: 0.3,

        extra_body: {
            guided_json: zodToJsonSchema(schema),
        },
    });

    const content =
        response.choices[0].message.content;

    const parsed = JSON.parse(content);

    return schema.parse(parsed);
}

async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription,
}) {
    const prompt = `
Generate an interview report.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Analyze the candidate thoroughly and generate:
1. Match score
2. Technical questions
3. Behavioral questions
4. Skill gaps
5. Day-wise preparation plan
`;

    return generateStructured(
        prompt,
        interviewReportSchema
    );
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: true,
    });

    const page = await browser.newPage();

    await page.setContent(htmlContent, {
        waitUntil: "networkidle0",
    });

    const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,

        margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm",
        },
    });

    await browser.close();

    return pdfBuffer;
}

const resumePdfSchema = z.object({
    html: z.string(),
});

async function generateResumePdf({
    resume,
    selfDescription,
    jobDescription,
}) {
    const prompt = `
Generate a professional ATS-friendly resume.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Requirements:
- Return complete HTML.
- Professional design.
- ATS friendly.
- 1-2 pages.
- Highlight relevant skills.
- Tailor resume for the target role.
- Human sounding content.
`;

    const result = await generateStructured(
        prompt,
        resumePdfSchema
    );

    return generatePdfFromHtml(result.html);
}

module.exports = {
    generateInterviewReport,
    generateResumePdf,
};