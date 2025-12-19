import OpenAI from "openai";
import type {
  GrantRequirements,
  Question,
  Answer,
  CompanyContext,
} from "@/types";

export class OpenAIService {
  private client: OpenAI;

  constructor() {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "VITE_OPENAI_API_KEY environment variable is not set. Please add it to your .env file."
      );
    }
    this.client = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true, // Required for client-side usage
    });
  }

  async extractCompanyInfoFromWebsite(
    websiteUrl: string
  ): Promise<CompanyContext> {
    try {
      // First, fetch the website content
      const websiteContent = await this.fetchWebsiteContent(websiteUrl);

      // Then use GPT-4o to extract structured information
      const prompt = `Analyze the following website content and extract company information for a grant application.

Website URL: ${websiteUrl}

Website Content:
${websiteContent}

Extract the following information:
1. Organization Name
2. Mission Statement (clear, concise statement of purpose)
3. Target Audience / Beneficiaries (who they serve)
4. Past Accomplishments & Impact (key achievements, metrics, success stories)
5. Project Description (if there's a current project or focus area)
6. Team & Key Personnel (background, advisors, board members)
7. Budget Information (if available - funding raised, budget ranges, financial info)
8. Additional Context (any other relevant information)

If information is not available on the website, use "Not found on website" for that field.

Respond in JSON format:
{
  "organizationName": "string",
  "mission": "string",
  "targetAudience": "string",
  "pastAccomplishments": "string",
  "projectDescription": "string",
  "teamInfo": "string",
  "budget": "string",
  "additionalInfo": "string"
}`;

      const response = await this.client.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content:
              "You are an expert at extracting structured company information from websites for grant applications. Be thorough and accurate.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No response from OpenAI");
      }

      const extracted = JSON.parse(content);
      return extracted as CompanyContext;
    } catch (error) {
      console.error("Error extracting company info:", error);
      if (error instanceof Error) {
        throw new Error(
          `Failed to extract company information: ${error.message}`
        );
      }
      throw new Error("Failed to extract company information from website");
    }
  }

  private async fetchWebsiteContent(url: string): Promise<string> {
    try {
      // Use a CORS proxy or direct fetch
      // Note: In production, this should go through a backend service
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch website: ${response.statusText}`);
      }

      const html = await response.text();

      // Basic HTML cleaning - extract text content
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;

      // Remove script and style elements
      const scripts = tempDiv.getElementsByTagName("script");
      const styles = tempDiv.getElementsByTagName("style");
      Array.from(scripts).forEach((script) => script.remove());
      Array.from(styles).forEach((style) => style.remove());

      // Get text content and clean it up
      let text = tempDiv.textContent || tempDiv.innerText || "";
      text = text.replace(/\s+/g, " ").trim();

      // Limit to first 8000 characters to stay within token limits
      return text.substring(0, 8000);
    } catch (error) {
      // If direct fetch fails due to CORS, try using GPT-4o with browsing capability
      console.warn(
        "Direct fetch failed, using AI analysis of URL instead:",
        error
      );

      // Fallback: Ask GPT-4o to analyze the URL directly
      const response = await this.client.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content:
              "You are helping extract company information for grant applications. When given a URL, provide as much detail as possible about the organization based on the URL and common knowledge.",
          },
          {
            role: "user",
            content: `Please visit ${url} and provide a comprehensive summary of the company including their mission, team, accomplishments, and any other relevant information for a grant application.`,
          },
        ],
        temperature: 0.5,
      });

      return (
        response.choices[0].message.content || "Unable to fetch website content"
      );
    }
  }

  async analyzeGrantDocument(pdfText: string): Promise<{
    requirements: GrantRequirements;
    questions: Question[];
  }> {
    const prompt = `Analyze the following grant document and extract key information:

${pdfText}

CRITICAL: Look for the exact questions the grant is asking applicants to answer. These are often numbered or bulleted questions like "1. Describe your project..." or "Question 3: What is your budget?"

Please provide:
1. A title for the grant
2. A brief description of the grant
3. Key sections that need to be addressed
4. Evaluation criteria
5. Any deadlines mentioned
6. **MOST IMPORTANT**: Extract the EXACT questions from the grant application (with their original numbering/labels and any word limits)

Then, generate additional context questions that will help us write better answers to the grant's questions.

Respond in JSON format:
{
  "requirements": {
    "title": "string",
    "description": "string",
    "sections": ["string"],
    "criteria": ["string"],
    "deadline": "string or null",
    "exactQuestions": [
      {
        "number": "1" or "Q1" or "Question 1",
        "question": "The exact question text from the grant",
        "wordLimit": 500 (if specified, otherwise null),
        "context": "Any additional context or instructions for this question"
      }
    ]
  },
  "questions": [
    {
      "id": "unique-id",
      "text": "Context question to help write better answers?",
      "type": "text|textarea|select|multiselect|date|number",
      "required": true|false,
      "options": ["optional", "for", "select"],
      "placeholder": "optional placeholder",
      "helperText": "optional helper text"
    }
  ]
}`;

    try {
      const response = await this.client!.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content:
              "You are an expert grant writer and analyzer. You help organizations understand grant requirements and create winning proposals.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No response from OpenAI");
      }

      const parsed = JSON.parse(content);
      return parsed;
    } catch (error) {
      console.error("Error analyzing grant document:", error);
      throw new Error(
        "Failed to analyze grant document. Please check your API key and try again."
      );
    }
  }

  async generateGrantDraft(
    grantRequirements: GrantRequirements,
    questions: Question[],
    answers: Record<string, Answer>,
    companyContext?: CompanyContext | null
  ): Promise<string> {
    // Format answers for the prompt
    const formattedAnswers = questions
      .map((q) => {
        const answer = answers[q.id];
        if (!answer) return null;
        return `Q: ${q.text}\nA: ${JSON.stringify(answer.value)}`;
      })
      .filter(Boolean)
      .join("\n\n");

    const companyInfo = companyContext
      ? `
ORGANIZATION INFORMATION:
- Organization: ${companyContext.organizationName}
- Mission: ${companyContext.mission}
- Target Audience: ${companyContext.targetAudience || "Not provided"}
- Past Accomplishments: ${companyContext.pastAccomplishments || "Not provided"}
- Project Description: ${companyContext.projectDescription}
- Team Info: ${companyContext.teamInfo || "Not provided"}
- Budget: ${companyContext.budget || "Not provided"}
- Additional Context: ${companyContext.additionalInfo || "Not provided"}
`
      : "";

    const exactQuestionsSection =
      grantRequirements.exactQuestions &&
      grantRequirements.exactQuestions.length > 0
        ? `
EXACT GRANT QUESTIONS TO ANSWER:
${grantRequirements.exactQuestions
  .map(
    (q) => `
${q.number}. ${q.question}
${q.wordLimit ? `   Word Limit: ${q.wordLimit} words` : ""}
${q.context ? `   Context: ${q.context}` : ""}
`
  )
  .join("\n")}
`
        : "";

    const prompt = `Create READY-TO-SUBMIT answers for this grant application.

GRANT INFORMATION:
Title: ${grantRequirements.title}
Description: ${grantRequirements.description}
${grantRequirements.deadline ? `Deadline: ${grantRequirements.deadline}` : ""}

${companyInfo}

${exactQuestionsSection}

ADDITIONAL CONTEXT FROM APPLICANT:
${formattedAnswers}

INSTRUCTIONS:
1. For each exact grant question, write a complete, polished answer that can be copy-pasted directly into the application
2. Stay within word limits if specified
3. Use the organization information and applicant responses to craft compelling, specific answers
4. Write in a professional, persuasive tone
5. Format as Markdown with clear question numbers/labels matching the grant exactly
6. Make each answer complete and standalone - ready to submit immediately

Format like this:
# Grant Application: [Title]

## Question 1: [Exact question text]
[Your complete, polished answer here...]

## Question 2: [Exact question text]
[Your complete, polished answer here...]

Make it professional, compelling, and ready to submit!`;

    try {
      const response = await this.client!.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content:
              "You are an expert grant writer who creates compelling, professional grant proposals that win funding. You write clearly, persuasively, and follow all formatting guidelines.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.8,
        max_tokens: 4000,
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No response from OpenAI");
      }

      return content;
    } catch (error) {
      console.error("Error generating grant draft:", error);
      throw new Error("Failed to generate grant draft. Please try again.");
    }
  }
}

export const openAIService = new OpenAIService();
