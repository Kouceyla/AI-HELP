"use client";

import React, { useState } from 'react';
import { Mic, FileText, Download, Play, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import FileUpload from '@/components/ui/FileUpload';

export default function TranscriptionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [transcription, setTranscription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTranscribe = async () => {
    if (!file) return;

    setIsProcessing(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.text) {
        setTranscription(data.text);
      }
    } catch (error) {
      console.error("Erreur transcription:", error);
      alert("Une erreur est survenue lors de la transcription.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg text-green-600">
            <Mic size={32} />
          </div>
          Transcription Audio
        </h2>
        <p className="text-gray-500 mt-2 ml-14">
          Transformez vos réunions, podcasts ou notes vocales en texte structuré en quelques secondes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Colonne Gauche : Upload & Action */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 text-gray-900">1. Importez votre fichier</h3>
            <FileUpload 
              accept="audio/*" 
              onFileSelect={(f) => setFile(f)} 
            />
            
            <button
              onClick={handleTranscribe}
              disabled={!file || isProcessing}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all shadow-md
                ${!file || isProcessing 
                  ? "bg-gray-300 cursor-not-allowed" 
                  : "bg-green-600 hover:bg-green-700 hover:shadow-lg hover:-translate-y-0.5"
                }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Traitement en cours...
                </>
              ) : (
                <>
                  <Play size={20} fill="currentColor" />
                  Lancer la transcription
                </>
              )}
            </button>
            <p className="text-xs text-center text-gray-400 mt-3">
              Coût estimé : ~1 crédit / minute
            </p>
          </Card>
        </div>

        {/* Colonne Droite : Résultat */}
        <div className="lg:col-span-2 h-full">
          <Card className="h-full min-h-[500px] flex flex-col relative overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div className="flex items-center gap-2 text-gray-700 font-semibold">
                <FileText size={18} className="text-blue-500" />
                Résultat
              </div>
              {transcription && (
                <button className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-blue-600 px-3 py-1.5 bg-white border border-gray-200 rounded-md shadow-sm transition-colors">
                  <Download size={14} /> Exporter
                </button>
              )}
            </div>

            <div className="flex-1 p-6 bg-white">
              {isProcessing ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                  <div className="w-16 h-16 border-4 border-green-100 border-t-green-500 rounded-full animate-spin"></div>
                  <p className="animate-pulse">L&IA écoute votre fichier audio...</p>
                </div>
              ) : transcription ? (
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {transcription}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-300">
                  <FileText size={48} className="mb-4 opacity-50" />
                  <p>Le texte transcrit apparaîtra ici.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}