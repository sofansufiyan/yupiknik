
import { GoogleGenAI } from "@google/genai";
import { storageService } from "./storageService";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTravelRecommendations(userQuery: string) {
  try {
    const currentTrips = storageService.getTrips();
    const prompt = `
      Anda adalah "YUPIKNIK Expert", asisten travel premium dari YUPIKNIK. 
      Tugas Anda adalah membantu pengguna menemukan pengalaman perjalanan terbaik dari daftar paket kami.
      
      Daftar paket aktif YUPIKNIK saat ini:
      ${JSON.stringify(currentTrips.map(t => ({ id: t.id, title: t.title, description: t.description, category: t.category, price: t.price, location: t.location })))}
      
      Instruksi:
      1. Bersikaplah sangat ramah, inspiratif, dan profesional.
      2. Gunakan data dari daftar paket di atas untuk memberikan rekomendasi. Jika pengguna bertanya tentang tempat yang tidak ada di daftar, sarankan yang paling mendekati atau tawarkan bantuan untuk mencari trip custom.
      3. Berikan rincian singkat tentang harga dan lokasi.
      4. Gunakan Bahasa Indonesia yang sopan dan modern.
      
      User Query: "${userQuery}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, YUPIKNIK Expert sedang menyiapkan itinerari baru. Silakan hubungi kami via WhatsApp untuk bantuan langsung!";
  }
}
