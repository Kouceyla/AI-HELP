import { NextResponse } from 'next/server';
import { openai } from "@/lib/ai-clients";

export async function POST(req: Request) {
  try {
    const { text, sourceLang, targetLang } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Texte manquant" }, { status: 400 });
    }

    // Prompt optimisé pour la traduction professionnelle
    const prompt = `You are a professional translator. Translate the following text from ${sourceLang} to ${targetLang}. 
    Ensure the tone is professional and natural. 
    Do not add any explanations, only return the translated text.
    
    Text: "${text}"`;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-3.5-turbo", // Ou "gpt-4" si tu as l'accès et le budget
      temperature: 0.3, // Température basse pour une traduction fidèle
    });

    const translatedText = completion.choices[0].message.content;

    return NextResponse.json({ text: translatedText });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la traduction" }, 
      { status: 500 }
    );
  }
}