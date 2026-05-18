import { ContentType, DetectionResult } from "../types";

export const analyzeContent = async (
  type: ContentType,
  data: string | { base64: string; mimeType: string }
): Promise<DetectionResult> => {
  try {
    const payload = {
      type,
      data
    };

    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server error: ${response.status}`);
    }

    const result = await response.json();
    return result as DetectionResult;
  } catch (error: any) {
    console.error("Forensic Engine API Error:", error);
    throw new Error(`Forensic engine error: ${error?.message || "Unknown network error"}`);
  }
};