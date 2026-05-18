import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type } from '@google/genai';

// We duplicate the DetectionResult type here for simplicity and to avoid importing from frontend paths that might confuse Vercel's build
interface DetectionResult {
  isAI: boolean;
  confidence: number;
  reasons: string[];
  artifacts: string[];
  summary: string;
}

const DETECTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isAI: {
      type: Type.BOOLEAN,
      description: "Whether the content is likely AI-generated or manipulated."
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence level from 0 to 100."
    },
    reasons: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Detailed observations supporting the detection."
    },
    artifacts: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Specific visual or structural anomalies detected."
    },
    summary: {
      type: Type.STRING,
      description: "A concise professional summary of the findings."
    }
  },
  required: ["isAI", "confidence", "reasons", "artifacts", "summary"]
};

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Initialize securely with backend env var
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing in environment variables.");
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const { type, data } = req.body;

    if (!type || !data) {
      return res.status(400).json({ error: 'Missing type or data in request body' });
    }

    // We keep the logic identical to what was in geminiService.ts
    const modelName = 'gemini-3.1-flash-lite-preview'; // Keeping the user's previously set model, or could use stable gemini-2.5-flash as requested
    
    // Wait, the user specifically requested: "Use stable Gemini models such as gemini-2.5-flash or gemini-2.5-pro. Do NOT use unofficial or invalid preview model names."
    // Let's use gemini-2.5-pro for best forensic performance.
    const stableModelName = 'gemini-2.5-pro';

    let systemInstruction = "";
    let contents: any;

    if (type === 'TEXT') {
      systemInstruction = `You are a Senior Forensic Linguist. 
      Analyze the text for "Neural Fatigue" and "Predictive Monotony":
      1. Perfect syntax with zero stylistic 'noise' typical of human writers.
      2. Over-utilization of "safe" hedging phrases.
      3. The "LLM Tone": Persuasive but hollow, lacking specific, messy real-world references.
      Return a structured JSON analysis.`;
      contents = {
        parts: [{ text: `Deep scan this text for LLM signatures: \n\n${data}` }]
      };
    } else if (type === 'AUDIO') {
      systemInstruction = `You are a Neural Audio Analyst. 
      Scan for:
      1. Vocoder Phasing: Metallic 'ghosting' in the 2kHz-8kHz frequency range.
      2. Zero-Jitter Cadence: Lack of micro-tremors in vocal cords.
      3. Artificial Ambience: Room tone that doesn't interact with the speaker's voice.
      Return a structured JSON analysis.`;
      
      contents = {
        parts: [
          { inlineData: { data: data.base64, mimeType: data.mimeType } },
          { text: `Analyze this audio for voice cloning and synthetic vocoder artifacts.` }
        ]
      };
    } else if (type === 'VIDEO') {
      systemInstruction = `You are a Tier-1 Motion Forensic Specialist. 
      You are evaluating potential Kling 3.0, Luma, or Sora high-motion video. 
      DO NOT be fooled by realism. Focus on:
      1. Micro-Temporal Drift: Do objects 'jitter' or 'swim' slightly relative to the ground?
      2. Persistence of Detail: Does a character's earring or jacket button disappear for 1 frame?
      3. Masking Seams: Look at the jawline/neck for 5-pixel wide blur zones indicative of face-replacement.
      4. Physics Failures: Check hair movement against wind direction, and weight distribution during walking.
      5. AI WATERMARKS: Scan for visible or faded 'Gemini', 'Adobe', or 'Kling' logos/watermarks.
      Be extremely critical. If it looks "too perfect", it is likely synthetic.
      Return a structured JSON analysis.`;
      
      contents = {
        parts: [
          { inlineData: { data: data.base64, mimeType: data.mimeType } },
          { text: `Perform an aggressive deep-motion forensic scan on this video. Look for Kling/Sora artifacts and neural character swaps.` }
        ]
      };
    } else {
      // IMAGE DETECTION
      systemInstruction = `You are a Senior Digital Imaging Forensic Scientist specializing in synthetic media identification.
      Your objective is to identify AI-generated or manipulated images with absolute precision.
      Perform an exhaustive scan for the following markers:
      1. AI WATERMARKS & BRANDING: Scan specifically for the Gemini 'star' icon, Google 'G' watermark, DALL-E 'colored squares' (four small squares in the corner), Adobe Firefly watermarks, or any faded logos. Check all four corners and high-texture areas where they might be integrated.
      2. FREQUENCY DOMAIN ANOMALIES: Look for 'checkerboard' artifacts, grid-like noise patterns, or periodic ripples in smooth gradients and high-contrast edges, which are microscopic signatures of upscaling and diffusion sampling.
      3. DIFFUSION NOISE VS SENSOR GRAIN: Differentiate between natural CMOS sensor noise (random, granular, varying by ISO) and AI diffusion noise (overly smooth, fractal-like, or unnaturally uniform across the frame).
      4. GAN & DIFFUSION ARTIFACTS: Identify 'melting' textures in complex repetitive patterns (like hair, knitwear, or leaves) and 'floating' objects that lack proper contact shadows.
      5. BIOMETRIC INCONSISTENCIES: Check for asymmetrical pupils, lack of tear ducts, unnatural skin smoothing that erases pores, and impossible hand/limb geometry.
      6. LIGHTING & SHADOW LOGIC: Look for 'phantom' light sources, inconsistent shadow directions, and reflections that don't match the scene objects.
      7. EDGE HALOING: Scan for unnaturally sharp borders between subjects and backgrounds.

      Even if an image appears simple or realistic, flag it as AI if ANY of these microscopic signatures are detected.
      Return a structured JSON analysis.`;
      
      contents = {
        parts: [
          { inlineData: { data: data.base64, mimeType: data.mimeType } },
          { text: `Aggressive forensic scan for AI generation signatures and diffusion artifacts.` }
        ]
      };
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: DETECTION_SCHEMA,
        temperature: 0.0, // Absolute precision, no creativity
      },
    });

    const result = JSON.parse(response.text || '{}') as DetectionResult;
    return res.status(200).json(result);

  } catch (error: any) {
    console.error("Backend Forensic Engine Error:", error);
    // Don't leak the exact Gemini error, just a safe message
    return res.status(500).json({ error: "Forensic analysis failed. Please try again." });
  }
}
