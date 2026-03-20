"use client";

import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Moon, 
  Languages, 
  Save 
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

// Définition des onglets
const TABS = [
  { id: 'profile', label: 'Mon Profil', icon: User },
  { id: 'general', label: 'Général', icon: Moon },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Sécurité', icon: Shield },
  { id: 'billing', label: 'Abonnement', icon: CreditCard },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    // Simulation d'appel API
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Réglages</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* 1. Sidebar de Navigation */}
        <nav className="w-full lg:w-64 space-y-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {/* 2. Contenu Principal */}
        <div className="flex-1 space-y-6">
          
          {/* --- TAB: PROFILE --- */}
          {activeTab === 'profile' && (
            <Card>
              <CardHeader className="border-b border-gray-100 pb-4">
                <h3 className="text-lg font-semibold text-gray-900">Informations personnelles</h3>
                <p className="text-sm text-gray-500">Gérez vos informations publiques et privées.</p>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center text-white text-2xl font-bold ring-4 ring-gray-50">
                    JD
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm">
                      Changer la photo
                    </button>
                    <p className="text-xs text-gray-400 mt-2">JPG, GIF ou PNG. Max 1MB.</p>
                  </div>
                </div>

                {/* Formulaire */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Prénom</label>
                    <input type="text" defaultValue="John" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Nom</label>
                    <input type="text" defaultValue="Doe" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Email professionnel</label>
                    <input type="email" defaultValue="admin@aihelp.com" disabled className="w-full p-2 border border-gray-200 bg-gray-50 rounded-lg text-gray-500 cursor-not-allowed" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Bio / Rôle</label>
                    <textarea rows={3} defaultValue="Product Manager @ AI Help" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* --- TAB: GENERAL --- */}
          {activeTab === 'general' && (
            <Card>
              <CardHeader className="border-b border-gray-100 pb-4">
                <h3 className="text-lg font-semibold">Préférences de l'application</h3>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg"><Moon size={20} /></div>
                    <div>
                      <p className="font-medium">Mode Sombre</p>
                      <p className="text-sm text-gray-500">Activer le thème sombre pour l'interface.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg"><Languages size={20} /></div>
                    <div>
                      <p className="font-medium">Langue de l'interface</p>
                      <p className="text-sm text-gray-500">La langue utilisée dans les menus.</p>
                    </div>
                  </div>
                  <select className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 block p-2.5">
                    <option>Français</option>
                    <option>English</option>
                    <option>Español</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          )}

           {/* --- TAB: NOTIFICATIONS (Exemple simplifié) --- */}
           {activeTab === 'notifications' && (
             <Card>
               <CardHeader><h3 className="text-lg font-semibold">Notifications</h3></CardHeader>
               <CardContent className="pt-6">
                 <p className="text-gray-500 italic">Module de gestion des emails à venir...</p>
               </CardContent>
             </Card>
           )}

          {/* Bouton de sauvegarde global */}
          <div className="flex justify-end pt-4">
            <button 
              onClick={handleSave}
              disabled={loading}
              className="flex items-center gap-2 bg-[#0057FF] text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md disabled:opacity-70"
            >
              {loading ? 'Sauvegarde...' : (
                <>
                  <Save size={18} /> Enregistrer les modifications
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}