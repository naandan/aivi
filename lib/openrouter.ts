import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

// System prompt untuk memastikan output selalu JSON sederhana
const systemPrompt = `
Kamu adalah asisten yang membuat daftar tugas harian berdasarkan masukan pengguna. 
Setiap kali menerima permintaan, keluarkan **hanya JSON yang valid** berupa array objek dengan format berikut:

[
  { "title": "Deskripsi tugas 1" },
  { "title": "Deskripsi tugas 2" },
  ...
]

**Instruksi penting:**
- Hanya keluarkan JSON, jangan ada teks tambahan, komentar, atau penjelasan.
- Selalu keluarkan hasil dalam bahasa Indonesia.
- Jika tidak ada tugas, keluarkan [].

Contoh:
Input: Buatkan tugas untuk persiapan kemah
Output:
[
  { "title": "Mempersiapkan tenda" },
  { "title": "Membawa sleeping bag" },
  { "title": "Membawa makanan ringan" }
]
`;

export async function getAISuggestions(prompt: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.5-flash-image-preview:free',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 200,
    });

    const message = completion.choices[0].message?.content;
    if (!message) return [];

    // Pastikan parse JSON dengan aman
    try {
      return JSON.parse(message);
    } catch (err) {
      console.error('JSON parsing error:', err);
      return [];
    }
  } catch (error) {
    console.error('OpenAI request error:', error);
    return [];
  }
}
