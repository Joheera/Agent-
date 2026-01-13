
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { fetchWorldTime } from "./timeService";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const getTimeFunctionDeclaration: FunctionDeclaration = {
  name: 'getCurrentTime',
  parameters: {
    type: Type.OBJECT,
    description: 'Get the current local time for a specific city or location.',
    properties: {
      location: {
        type: Type.STRING,
        description: 'The name of the city or location (e.g., Lahore, New York, London).',
      },
    },
    required: ['location'],
  },
};

export const runAgentQuery = async (query: string, onUpdate: (msg: string) => void) => {
  try {
    const model = 'gemini-3-flash-preview';
    
    // Step 1: Send initial query to model
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: 'user', parts: [{ text: query }] }],
      config: {
        tools: [{ functionDeclarations: [getTimeFunctionDeclaration] }],
        systemInstruction: "You are a helpful Time-Telling AI Agent. Use the 'getCurrentTime' tool whenever a user asks for the time in a specific location. If the user asks a general question, answer it normally.",
      },
    });

    const candidate = response.candidates?.[0];
    const functionCalls = candidate?.content?.parts?.filter(p => p.functionCall);

    if (functionCalls && functionCalls.length > 0) {
      // Step 2: Handle function calls (The "Agentic" part)
      const results = [];
      for (const fc of functionCalls) {
        if (fc.functionCall?.name === 'getCurrentTime') {
          const location = fc.functionCall.args.location as string;
          const timeResult = await fetchWorldTime(location);
          
          results.push({
            functionResponse: {
              name: 'getCurrentTime',
              id: fc.functionCall.id,
              response: { result: timeResult }
            }
          });
        }
      }

      // Step 3: Send function results back to model to get final response
      const finalResponse = await ai.models.generateContent({
        model,
        contents: [
          { role: 'user', parts: [{ text: query }] },
          candidate.content,
          { role: 'model', parts: results as any }
        ],
      });

      return finalResponse.text || "I couldn't process the time data.";
    }

    return response.text || "I'm not sure how to help with that.";
  } catch (error) {
    console.error("Agent Error:", error);
    return "Error communicating with the AI Agent. Please check your connection.";
  }
};
