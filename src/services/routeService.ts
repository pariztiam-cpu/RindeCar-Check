import { GoogleGenAI, Type } from '@google/genai';

// Inicializamos el SDK de Gemini. 
// AI Studio inyecta automáticamente process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface RouteDetails {
  distance: number;
  tagCost: number;
  tollsCost: number;
  routeSummary: string;
}

export async function getRouteDetails(origin: string, destination: string, useTag: boolean, useTolls: boolean): Promise<RouteDetails | null> {
  const avoidTollsText = (!useTag || !useTolls) 
    ? "EL USUARIO HA DECIDIDO EVITAR PEAJES Y TAG. Debes buscar una ruta alternativa por calles locales o caminos gratuitos. La distancia y el tiempo serán mayores, y el costo de TAG/Peajes DEBE SER 0." 
    : "El usuario utilizará autopistas con TAG y Peajes. Calcula la ruta más rápida y eficiente.";

  const prompt = `
  Eres un sistema experto de ruteo y cálculo de peajes/TAG en Chile.
  Debes calcular la distancia de conducción más óptima y el costo EXACTO estimado de pórticos TAG (Autopista Central, Costanera Norte, Vespucio Sur/Norte/Oriente, etc.) y peajes manuales para un viaje en auto.

  Origen: ${origin}
  Destino: ${destination}
  Condición de ruta: ${avoidTollsText}

  Considera las tarifas actuales promedio en horario punta/base de las autopistas de Santiago y rutas interurbanas de Chile.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            distance: { type: Type.NUMBER, description: "Distancia en kilómetros" },
            tagCost: { type: Type.NUMBER, description: "Costo estimado de TAG en CLP (suma de pórticos)" },
            tollsCost: { type: Type.NUMBER, description: "Costo de peajes manuales en CLP (ej: Zapata, Lo Prado)" },
            routeSummary: { type: Type.STRING, description: "Resumen de la ruta y autopistas utilizadas" }
          },
          required: ["distance", "tagCost", "tollsCost", "routeSummary"]
        }
      }
    });
    
    const text = response.text;
    if (text) {
      return JSON.parse(text) as RouteDetails;
    }
    return null;
  } catch (error) {
    console.error("Error calculating route with Gemini:", error);
    return null;
  }
}
