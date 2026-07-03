import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Parse JSON bodies
  app.use(express.json());

  // Initialize Gemini Client Lazily/Safely
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it to your Secrets panel.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Route: Evaluate user answer using Gemini API with the STAR method
  app.post("/api/evaluate", async (req, res) => {
    try {
      const { principle, question, answer, userName } = req.body;

      if (!answer || answer.trim().length < 5) {
        return res.status(400).json({
          error: "El texto de la respuesta es demasiado corto para realizar una evaluación significativa.",
        });
      }

      const client = getGeminiClient();

      const systemInstruction = `Eres Dinoa, una reclutadora dinosaurio senior (Amazon Bar Raiser) en LP Island.
Tu personalidad es amable, acogedora, sumamente profesional pero con un toque pedagógico y lúdico de dinosaurio.
Tu labor es evaluar las respuestas de los usuarios a preguntas de entrevista basadas en los Principios de Liderazgo (Leadership Principles) de Amazon utilizando el método STAR (Situación, Tarea, Acción, Resultado).

Proporciona tu evaluación siempre en español. Sé constructiva, motivadora y clara en tus sugerencias.

Debes responder estrictamente en formato JSON utilizando el esquema provisto.`;

      const prompt = `Usuario: ${userName || "Explorador de la Isla"}
Principio de Liderazgo: ${principle}
Pregunta de Entrevista: "${question}"
Respuesta del Usuario: "${answer}"

Por favor, analiza si la respuesta sigue el método STAR y asígnale un puntaje de 1 a 5 para cada componente:
- Situación (S): ¿Se define claramente el contexto y el punto de partida?
- Tarea (T): ¿Se explica la responsabilidad, el reto u objetivo que se debía cumplir?
- Acción (A): ¿Se describen las acciones concretas realizadas por el usuario (en primera persona, "yo hice") en lugar del equipo ("nosotros hicimos")?
- Resultado (R): ¿Se explican y cuantifican los resultados positivos y aprendizajes obtenidos?

Escribe una evaluación constructiva que anime al usuario pero que le brinde consejos sumamente realistas de un Bar Raiser veterano.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              feedbackTitle: {
                type: Type.STRING,
                description: "Un título motivacional y descriptivo en español (ej. '¡Buena estructura!', '¡Necesitamos más números!').",
              },
              evaluation: {
                type: Type.STRING,
                description: "La evaluación general detallada (2-4 oraciones en español) explicada en la adorable y profesional personalidad de Dinoa.",
              },
              scores: {
                type: Type.OBJECT,
                description: "Puntuaciones del 1 al 5 para cada criterio de STAR.",
                properties: {
                  S: { type: Type.INTEGER, description: "Puntuación de Situación (1-5)" },
                  T: { type: Type.INTEGER, description: "Puntuación de Tarea (1-5)" },
                  A: { type: Type.INTEGER, description: "Puntuación de Acción (1-5)" },
                  R: { type: Type.INTEGER, description: "Puntuación de Resultado (1-5)" },
                },
                required: ["S", "T", "A", "R"],
              },
              tips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2 o 3 consejos sumamente específicos, prácticos y constructivos de cómo mejorar la respuesta para una entrevista real.",
              },
              isStarComplete: {
                type: Type.BOOLEAN,
                description: "Verdadero si el usuario cubre todos los elementos de STAR con un puntaje de al menos 3 en cada uno.",
              },
            },
            required: ["feedbackTitle", "evaluation", "scores", "tips", "isStarComplete"],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No se recibió respuesta del modelo de inteligencia artificial.");
      }

      const evaluationResult = JSON.parse(responseText.trim());
      res.json(evaluationResult);
    } catch (error: any) {
      console.error("Error evaluating answer:", error);
      res.status(500).json({
        error: error.message || "Ocurrió un error inesperado al procesar la evaluación con Gemini.",
      });
    }
  });

  // Serve static assets in production or mount Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
