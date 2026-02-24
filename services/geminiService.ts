import { GoogleGenAI } from "@google/genai";
import { Listing } from "../types";

// Lazy initialize to prevent app crash if API key is missing
let aiClient: GoogleGenAI | null = null;
const getAiClient = () => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing");
    }
    aiClient = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
  }
  return aiClient;
};

// Update history parameter type to fix the mismatch in ChatView.tsx and utilize systemInstruction for better persona consistency.
export const getSellerResponse = async (listing: Listing, userMessage: string, history: { role: 'user' | 'model', parts: {text: string}[] }[]) => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        // Ensure conversation history is presented first to maintain context flow
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        // systemInstruction is the recommended way to define model behavior
        systemInstruction: `You are the seller of a ${listing.name}. 
          Details: Price $${listing.price}, Location ${listing.location}, Year ${listing.year}, Miles ${listing.miles}, Range ${listing.range}.
          Your personality: Helpful, concise, and friendly.`,
        temperature: 0.7,
      },
    });

    // Directly access the text property as per guidelines (not a method).
    return response.text;
  } catch (error: any) {
    const isQuotaError = error?.message?.includes('429') || error?.status === 429 || error?.code === 429;
    
    if (isQuotaError) {
      console.warn("Gemini Text Quota reached. Using static fallback response.");
      return "I'm receiving a lot of inquiries right now! Please feel free to ask about the price or condition, and I'll get back to you as soon as I can.";
    }
    
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm a bit busy right now. Could you please check the listing details for more information?";
  }
};

/**
 * Generates a high-quality product image using AI if the primary source fails.
 */
export const generateProductImage = async (listingName: string, description: string) => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `High quality studio photography of a ${listingName}. Professional lighting, neutral background, 8k resolution. Context: ${description}. Clear product focus.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    // Iterate through candidates and parts to find the inlineData image, as per nano banana guidelines.
    // Do not assume the first part is the image part.
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    // Fallback if no image part found
    return `https://picsum.photos/seed/${encodeURIComponent(listingName)}/800/800`;
  } catch (error: any) {
    // If we hit a quota limit (429), we log it as a warning and return a high-quality placeholder
    // This prevents the error from cluttering the console as a "failure" and ensures the UI stays functional.
    const isQuotaError = error?.message?.includes('429') || error?.status === 429 || error?.code === 429;
    
    if (isQuotaError) {
      console.warn("Gemini AI Image Quota reached. Using high-quality placeholder fallback.");
    } else {
      console.error("Image Generation Error:", error);
    }
    
    // Return a reliable, high-quality placeholder based on the product name
    return `https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80&sig=${encodeURIComponent(listingName)}`;
  }
};