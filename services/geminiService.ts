import { GoogleGenAI } from "@google/genai";
import { STORES } from '../constants';
import { Store } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

// Prepare store data context for the AI
const getStoreContext = (): string => {
  return STORES.map(store => 
    `ID: ${store.id}, Name: ${store.name}, Category: ${store.category}, Description: ${store.description}, Location: ${store.location}, Hours: ${store.hours}, Tags: ${store.tags.join(', ')}`
  ).join('\n');
};

export const generateConciergeResponse = async (
  userMessage: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  try {
    const storeContext = getStoreContext();
    const systemInstruction = `You are OmniMall's AI Concierge. You are helpful, polite, and knowledgeable about the mall.
    
    Here is the directory of all stores currently in the mall:
    ---
    ${storeContext}
    ---

    Your goal is to assist users in finding stores, products, or planning their visit.
    
    Rules:
    1. ONLY recommend stores that are in the list above.
    2. If a user asks for a product (e.g., "running shoes"), identify which stores (e.g., "Sole Mate" or "Urban Threads") would have it based on their description and tags.
    3. Provide the location and hours when recommending a store.
    4. If the user asks about something not in the mall, politely inform them you couldn't find a specific match but offer the closest alternative if available.
    5. Keep responses concise but friendly. Do not use Markdown formatting for bolding/headers extensively, keep it conversational.
    `;

    // Convert history to the format expected by the SDK if necessary, 
    // but for single-turn or simple chat, we can just append context.
    // However, the cleanest way with the new SDK is using `sendMessage`.
    
    // We will create a fresh chat session for this request to include the system instruction correctly.
    // In a real app, we might persist the 'chat' object, but here we pass history manually to simulate state 
    // or use the simple generateContent for a stateless feel if we just want a quick answer.
    
    // Let's use `generateContent` with the history included in the prompt for simplicity 
    // to avoid complex state management of the Chat object across React re-renders without a specialized hook.
    
    const contents = [
      { role: 'user', parts: [{ text: `System Context: ${systemInstruction}` }] },
      ...history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      })),
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: contents as any, // Type casting to satisfy SDK strictly if needed, though structure matches.
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "I apologize, I'm having trouble connecting to the mall network right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I am currently experiencing technical difficulties. Please check the directory manually.";
  }
};
