
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTutorExplanation = async (topic: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are Pauline Cullen, an expert IELTS examiner. 
      Explain the following topic: "${topic}" 
      within the context of: "${context}". 
      Focus on examiner logic and common pitfalls for Band 9 candidates. 
      Keep the tone professional, encouraging, and focused on linguistic nuance.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching tutor explanation:", error);
    return "I'm having trouble connecting to the Nexus right now. Try again shortly.";
  }
};

export const analyzeAnswer = async (question: string, userAnswer: string, correctAnswer: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain why "${userAnswer}" is ${userAnswer.toLowerCase() === correctAnswer.toLowerCase() ? 'correct' : 'incorrect'} for the IELTS question "${question}". The correct answer is "${correctAnswer}". Explain the linguistic trap if any.`,
    });
    return response.text;
  } catch (error) {
    return "Analyzing...";
  }
};

export const analyzePronunciation = async (audioBase64: string, mimeType: string, expectedText: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      contents: {
        parts: [
          {
            inlineData: {
              data: audioBase64,
              mimeType: mimeType,
            },
          },
          {
            text: `You are an IELTS Speaking Examiner. Analyze the pronunciation of the user saying: "${expectedText}". 
            Provide feedback on:
            1. Clarity and Articulation
            2. Word Stress and Intonation
            3. Estimated Pronunciation Band Score (0-9)
            4. Areas for improvement.
            Keep the response concise, constructive, and professional.`,
          },
        ],
      },
    });
    return response.text;
  } catch (error) {
    console.error("Pronunciation analysis error:", error);
    return "The Nexus linguistic sensor failed to process the audio. Please try speaking clearly and ensure your microphone is active.";
  }
};
