
import { GoogleGenAI } from "@google/genai";
import { ResumeData } from '../types';

// Fix: Per coding guidelines, assume API_KEY is set in the environment and remove checks.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateSummary = async (resumeData: ResumeData): Promise<string> => {
  // Fix: Per coding guidelines, assume API_KEY is set in the environment and remove checks.
  
  const { personalInfo, experience, skills } = resumeData;
  const latestRole = experience.length > 0 ? experience[0].role : 'professional';

  const prompt = `
    Based on the following resume information, write a compelling and professional summary of 3-4 sentences for a ${latestRole} position. 
    Highlight key skills and achievements. The tone should be confident and professional.

    **Personal Info:**
    Name: ${personalInfo.name}

    **Most Recent Experience:**
    ${experience.map(exp => `
      Role: ${exp.role} at ${exp.company}
      Description: ${exp.description.join(', ')}
    `).join('\n')}

    **Key Skills:**
    ${skills.join(', ')}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating summary with Gemini:", error);
    return "There was an error generating the summary. Please try again.";
  }
};
