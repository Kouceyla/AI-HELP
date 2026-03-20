"use client";

import React, { useState } from 'react';
import { 
  ArrowRightLeft, 
  Copy, 
  Check, 
  RotateCcw, 
  Download, 
  Sparkles,
  Loader2
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

// Liste simplifiée des langues (à étendre plus tard)
const LANGUAGES = [
  { code: 'FR', name: 'Français' },
  { code: 'EN', name: 'Anglais' },
  { code: 'ES', name: 'Espagnol' },
  { code: 'DE', name: 'Allemand' },
  { code: 'IT', name: 'Italien' },
  { code: 'ZH', name: 'Chinois' },
];

export default function TranslationPage() {
  // --- STATES ---
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('FR');
  const [targetLang, setTargetLang] = useState('EN');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- HANDLERS ---
  
  // Fonction pour appeler l'API de traduction
  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText,
          sourceLang,
          targetLang,
        }),
      });

      const data = await response.json();
      if (data.text) {
        setTranslatedText(data.text);
      }
    } catch (error) {
      console.error("Erreur de traduction:", error);
      // Ici, tu pourrais ajouter un toast de notification d'erreur
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction pour copier le résultat
  const copyToClipboard = () => {
    if (!translatedText) return;
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Inverser les langues
  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      {/* 1. Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        
        {/* Language Selectors */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select 
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 font-medium"
          >
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>

          <button 
            onClick={swapLanguages}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowRightLeft size={18} />
          </button>

          <select 
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="bg-blue-50 border border-blue-100 text-blue-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 font-bold"
          >
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>

        {/* Action Button */}
        <button
          onClick={handleTranslate}
          disabled={isLoading || !inputText}
          className={cn(
            "flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all w-full md:w-auto",
            isLoading || !inputText
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-[#0057FF] text-white hover:bg-blue-700 shadow-md hover:shadow-lg"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Traduction...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Traduire
            </>
          )}
        </button>
      </div>

      {/* 2. Main Translation Area (Split Screen) */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
        
        {/* INPUT CARD */}
        <Card className="flex flex-col h-full border-gray-200 focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-50 transition-all">
          <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50/50 rounded-t-xl">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Source</span>
            {inputText && (
              <button 
                onClick={() => setInputText('')} 
                className="text-gray-400 hover:text-red-500 text-xs flex items-center gap-1"
              >
                <RotateCcw size={12} /> Effacer
              </button>
            )}
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Saisissez ou collez votre texte ici..."
            className="flex-1 w-full p-6 resize-none outline-none text-lg text-gray-700 placeholder:text-gray-300 bg-transparent"
            spellCheck="false"
          />
          <div className="p-3 text-right text-xs text-gray-400 border-t border-gray-50">
            {inputText.length} caractères
          </div>
        </Card>

        {/* OUTPUT CARD */}
        <Card className="flex flex-col h-full bg-[#F8FAFC] border-gray-200">
          <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-white rounded-t-xl">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Résultat IA</span>
            <div className="flex gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded-md text-gray-400 hover:text-gray-700 transition-colors">
                <Download size={16} />
              </button>
              <button 
                onClick={copyToClipboard}
                className="p-1.5 hover:bg-gray-100 rounded-md text-gray-400 hover:text-gray-700 transition-colors"
                title="Copier"
              >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
              </button>
            </div>
          </div>
          <div className="relative flex-1">
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 size={32} className="text-blue-500 animate-spin" />
                  <span className="text-sm font-medium text-blue-600 animate-pulse">L'IA rédige...</span>
                </div>
              </div>
            ) : null}
            
            <textarea
              readOnly
              value={translatedText}
              placeholder="La traduction apparaîtra ici..."
              className="w-full h-full p-6 resize-none outline-none text-lg text-gray-800 bg-transparent placeholder:text-gray-300"
            />
          </div>
        </Card>

      </div>
    </div>
  );
}