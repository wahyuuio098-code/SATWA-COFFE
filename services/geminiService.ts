import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });


interface FeedbackAnalysis {
  sentiment: 'Positif' | 'Negatif' | 'Netral';
  category: string;
  summary: string;
}

export const analyzeFeedback = async (feedbackText: string): Promise<FeedbackAnalysis> => {
  if (!API_KEY) {
    throw new Error("Kunci API tidak dikonfigurasi.");
  }
  try {
    const systemInstruction = `Anda adalah seorang manajer kedai kopi yang handal. Tugas Anda adalah menganalisis masukan dari pelanggan dengan cermat. Berikan analisis dalam format JSON.
- Tentukan sentimennya: 'Positif', 'Negatif', atau 'Netral'.
- Kategorikan masukan tersebut. Contoh kategori: 'Produk', 'Pelayanan', 'Suasana', 'Harga', 'Lainnya'. Pilih kategori yang paling sesuai.
- Buat ringkasan singkat dari masukan tersebut dalam 1 kalimat.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analisis masukan pelanggan berikut: "${feedbackText}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentiment: {
                type: Type.STRING,
                description: "Sentimen dari masukan (Positif, Negatif, atau Netral)."
              },
              category: {
                type: Type.STRING,
                description: "Kategori masukan (misal: Produk, Pelayanan)."
              },
              summary: {
                type: Type.STRING,
                description: "Ringkasan singkat dari masukan dalam satu kalimat."
              }
            },
            propertyOrdering: ["sentiment", "category", "summary"],
          },
        },
    });
    
    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (!result.sentiment || !result.category || !result.summary) {
        throw new Error("Respons API tidak lengkap atau tidak valid.");
    }

    return result as FeedbackAnalysis;

  } catch (error) {
    console.error("Error analyzing feedback:", error);
    if (error instanceof Error && error.message.includes("JSON")) {
        throw new Error("Gagal memproses respons dari server. Coba lagi.");
    }
    throw new Error("Gagal menganalisis masukan. Silakan coba lagi.");
  }
};
