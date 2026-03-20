import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white text-gray-900">
      
      {/* 1. Colonne de Gauche : Visuel & Branding */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-[#0057FF] text-white overflow-hidden">
        {/* Background abstrait (cercles) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
           <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
           <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-2xl font-bold">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            AI Help
          </div>
        </div>

        <div className="relative z-10 space-y-6 max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">
            Automatisez vos tâches quotidiennes avec l'IA.
          </h1>
          <p className="text-lg text-blue-100">
            Rejoignez plus de 10,000 entreprises qui utilisent AI Help pour traduire, transcrire et analyser leurs documents en un clin d'œil.
          </p>
        </div>

        <div className="relative z-10 text-sm text-blue-200">
          © 2024 AI Help Inc. Tous droits réservés.
        </div>
      </div>

      {/* 2. Colonne de Droite : Le Formulaire (Login/Signup) */}
      <div className="flex flex-col items-center justify-center p-8 sm:p-24 bg-gray-50 lg:bg-white">
        <div className="w-full max-w-md space-y-8">
          {children}
        </div>
      </div>

    </div>
  );
}