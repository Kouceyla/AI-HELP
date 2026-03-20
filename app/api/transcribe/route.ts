import { NextResponse } from 'next/server';
import { openai } from '@/lib/ai-clients';

export async function POST(req: Request) {
  try {
    // 1. Récupération du fichier depuis le FormData
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: "Aucun fichier reçu" }, { status: 400 });
    }

    // 2. Appel à l'API Whisper (OpenAI)
    // Note: OpenAI attend un objet File standard, ce que Next.js nous fournit via formData
    const transcription = await openai.audio.transcriptions.create({
      file: file,
      model: "whisper-1",
      response_format: "json", // Ou "text", "verbose_json", "vtt", "srt"
      temperature: 0,
    });

    return NextResponse.json({ text: transcription.text });

  } catch (error) {
    console.error("Transcription Error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la transcription" }, 
      { status: 500 }
    );
  }
}