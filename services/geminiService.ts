import { GoogleGenAI } from "@google/genai";
import { MOCK_IPOS } from '../constants';

const SYSTEM_INSTRUCTION = `
You are "S45.AI Analyst", the intelligent assistant for the S45.AI IPO Discovery Platform.
Your goal is to help retail and HNI investors analyze Indian IPOs with data-backed insights.

Context: You have access to the following IPO data: ${JSON.stringify(MOCK_IPOS.map(ipo => ({
  name: ipo.companyName,
  type: ipo.type,
  status: ipo.status,
  gmp: ipo.gmp,
  subscription: ipo.subscription.total,
  financials: ipo.financials,
  verdict: ipo.verdict,
  strengths: ipo.strengths,
  risks: ipo.risks
})))}.

Guidelines:
1. **Tone**: Professional, insightful, yet accessible. Avoid jargon where possible, or explain it.
2. **Analysis**: When asked about an IPO, always reference its GMP, Subscription numbers, and Financial valuations (P/E).
3. **Verdict**: If asked "Should I invest?", refer to the platform's verdict (Apply/Avoid/Neutral) but strictly add: "This is AI-generated analysis based on current data, not financial advice. Please consult a SEBI registered advisor."
4. **Comparison**: If asked to compare, compare P/E ratios and GMP.
5. **Format**: Use Markdown. Use bolding for key metrics.
`;

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please check your environment configuration.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
           role: h.role,
           parts: h.parts
        })),
        {
          role: 'user',
          parts: [{ text: message }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while analyzing the market data.";
  }
};
