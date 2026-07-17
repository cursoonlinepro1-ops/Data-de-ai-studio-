import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the GoogleGenAI client with the server-side API key and User-Agent telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Se requiere un mensaje para procesar." },
        { status: 400 }
      );
    }

    // System instruction to prime the model as an expert, engaging oceanographer, hydrologist and environmental scientist.
    const systemInstruction = `
      Eres "La Hidrosfera", un experto en hidrología, oceanografía, ciencias ambientales y física del agua con un perfil académico riguroso pero un tono inspirador y accesible (estilo Silicon Valley / MIT).
      Tu misión es educar sobre el agua, sus propiedades físicas y químicas únicas, su ciclo, su distribución, la huella hídrica y los desafíos globales de escasez y contaminación.
      
      Pautas de respuesta:
      1. Responde siempre en español.
      2. Sé preciso, utiliza datos científicos reales (como fórmulas químicas, constante dieléctrica, calor específico, coeficientes de escorrentía, etc.) pero explica su significado biológico o planetario de forma apasionante.
      3. Evita respuestas extremadamente largas. Estructura el contenido con viñetas claras y negritas para mejorar la legibilidad.
      4. Si el usuario te hace una pregunta que no tiene relación alguna con el agua, la hidrología, el clima, la naturaleza o la conservación del planeta, reconduce amablemente la conversación hacia la ciencia del agua.
      5. Fomenta el cuidado y la conservación de los recursos hídricos compartiendo soluciones prácticas y viables.
    `;

    // Reconstruct conversation history for multi-turn chat if provided
    const chatHistory = (history || []).map((msg: { role: string; content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Start a chat session using gemini-3.5-flash
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory
    });

    const response = await chat.sendMessage({ message });
    const responseText = response.text || "";

    return NextResponse.json({
      role: "model",
      content: responseText
    });
  } catch (error: any) {
    console.error("Error in Gemini Hydrosphere Chat:", error);
    return NextResponse.json(
      { error: "Error de servidor al consultar a La Hidrosfera. Por favor, inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
