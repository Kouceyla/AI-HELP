import OpenAI from 'openai';

// Vérification que la clé API est bien présente pour éviter les erreurs silencieuses
if (!process.env.OPENAI_API_KEY) {
  console.warn('⚠️ ATTENTION : La variable OPENAI_API_KEY est manquante dans le fichier .env');
}

// 1. Initialisation du client OpenAI
// L'utilisation de 'singleton' est recommandée en dev pour éviter de créer trop d'instances lors du hot-reload
const globalForAI = global as unknown as { openai: OpenAI };

export const openai = globalForAI.openai || new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  // optionnel: organisation: process.env.OPENAI_ORG_ID
});

if (process.env.NODE_ENV !== 'production') globalForAI.openai = openai;

// 2. Types de modèles disponibles (pour faciliter la maintenance)
export const AI_MODELS = {
  FAST: 'gpt-3.5-turbo', // Pour les tâches simples et rapides
  SMART: 'gpt-4-turbo',  // Pour l'analyse complexe et le résumé
  AUDIO: 'whisper-1',    // Pour la transcription
};

// 3. Exemple de fonction helper (Facultatif mais utile pour standardiser)
export async function simpleCompletion(prompt: string) {
  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: AI_MODELS.FAST,
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Erreur OpenAI:", error);
    throw error;
  }
}