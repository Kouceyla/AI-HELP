import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      
      {/* 1. Zone de Recherche (Gauche) */}
      <div className="relative w-96 hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Rechercher un module, un document..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
          <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium text-gray-400 bg-gray-100 border border-gray-200 rounded">
            ⌘ K
          </kbd>
        </div>
      </div>

      {/* 2. Actions Utilisateur (Droite) */}
      <div className="flex items-center gap-3 md:gap-4 ml-auto">
        
        {/* Bouton d'aide */}
        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors hidden sm:block">
          <HelpCircle size={20} />
        </button>

        {/* Notifications avec badge */}
        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Séparateur Vertical */}
        <div className="h-6 w-[1px] bg-gray-200 mx-1"></div>

        {/* Profil Utilisateur */}
        <button className="flex items-center gap-3 p-1 pl-2 pr-3 hover:bg-gray-50 rounded-full border border-transparent hover:border-gray-200 transition-all">
          <div className="h-8 w-8 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-white">
            JD
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-semibold text-gray-700 leading-none">John Doe</p>
            <p className="text-[10px] font-medium text-gray-500 mt-1 uppercase tracking-wide">Admin</p>
          </div>
        </button>
      </div>

    </header>
  );
}